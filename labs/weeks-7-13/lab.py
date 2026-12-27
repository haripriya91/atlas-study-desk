"""Atlas Weeks 7–13: deterministic, synthetic local learning models.
Python 3 standard library only. No cloud provisioning, HTTP calls, real data,
credentials, payments or model calls. Assertions demonstrate the toy contracts,
not production security, concurrency, distributed consensus or ML quality.
"""
import argparse
import ipaddress
import math
import sqlite3
from decimal import Decimal


def queue():
    # A worker commits an effect, then fails before acknowledging delivery.
    # Single local transaction models the effect + dedup record, not a broker.
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE results(event_id TEXT PRIMARY KEY, result TEXT)")
    def process(event):
        with db:
            prior = db.execute("SELECT result FROM results WHERE event_id=?", (event,)).fetchone()
            if prior:
                return prior[0], "duplicate"
            db.execute("INSERT INTO results VALUES (?,?)", (event, "indexed"))
            return "indexed", "committed"
    first = process("job-1")
    retry = process("job-1")
    print("Commit then lose ack:", first, "Redelivery:", retry)
    assert first == ("indexed", "committed") and retry == ("indexed", "duplicate")
    assert db.execute("SELECT count(*) FROM results").fetchone()[0] == 1
    db.close()


def stream():
    # Offset represents next record to consume. A stable event ID dedups effects.
    log = [(0,"event-A",10), (1,"event-B",20), (2,"event-C",30)]
    applied = {}
    committed = 0
    for offset,event,value in log[:2]:
        applied.setdefault(event,value)
        if offset == 0:
            committed = offset+1
        # crash after applying B but before committing offset 2
    for offset,event,value in log[committed:]:
        applied.setdefault(event,value)
        committed = offset+1
    print("Replayed from offset 1; effects", applied, "next offset", committed)
    assert sum(applied.values()) == 60 and committed == 3


def quorum():
    n,w,r=3,2,2
    left,right=2,1
    print("N/W/R", n,w,r, "read-write overlap under fixed set:", r+w>n)
    print("Majority reachable A+B:", left>=w, "isolated C:",right>=w)
    assert r+w>n and left>=w and right<w
    # Overlap alone does not establish linearizability. No actual consensus here.


def saga():
    # Simplified local state machine; not a payment or distributed transaction.
    stock=1
    state="initial"
    seen=set()
    def event(event_id,kind):
        nonlocal stock,state
        if event_id in seen:
            return
        if kind=="reserve" and state=="initial" and stock>0:
            stock-=1
            state="reserved"
        elif kind=="payment_timeout" and state=="reserved":
            state="unknown"
        elif kind=="confirmed_failure" and state in ("unknown","reserved"):
            stock+=1
            state="cancelled"
        else:
            return
        seen.add(event_id)
    event("1","reserve")
    event("2","payment_timeout")
    assert state=="unknown" and stock==0
    event("3","confirmed_failure")
    event("3","confirmed_failure")
    event("4","confirmed_failure")
    print("Confirmed failure released once:", state, stock)
    assert state=="cancelled" and stock==1


def network():
    vpc=ipaddress.ip_network("10.20.0.0/16")
    subnets=[ipaddress.ip_network(f"10.20.{i}.0/24") for i in (1,2,3)]
    assert all(s.subnet_of(vpc) and s.num_addresses==256 for s in subnets)
    assert not subnets[0].overlaps(subnets[1])
    table=[(vpc,"local"),(ipaddress.ip_network("0.0.0.0/0"),"NAT")]
    def next_hop(ip):
        matches=[(net,hop) for net,hop in table if ipaddress.ip_address(ip) in net]
        return max(matches,key=lambda item:item[0].prefixlen)[1]
    # Documentation-only public IPv4 address, not a connection.
    print("Private DB next hop:",next_hop("10.20.3.8"),"external:",next_hop("192.0.2.10"))
    assert next_hop("10.20.3.8")=="local" and next_hop("192.0.2.10")=="NAT"


def gate():
    def deploy_allowed(test,build,approval):
        return test and build and approval
    print("Failed test -> deploy:",deploy_allowed(False,True,True))
    assert not deploy_allowed(False,True,True)
    assert deploy_allowed(True,True,True) and not deploy_allowed(True,True,False)


def auth():
    # Trusted synthetic sessions supplied by fixture, not a real auth mechanism.
    job={"tenant":"A","assigned":"tech-1","id":"job-1"}
    def allowed(actor,action,resource):
        if actor["tenant"]!=resource["tenant"]:
            return False
        if action=="read":
            return actor["role"]=="dispatcher" or (
                actor["role"]=="technician" and actor["user"]==resource["assigned"])
        if action=="reassign":
            return actor["role"]=="dispatcher"
        return False
    alice={"tenant":"A","role":"technician","user":"tech-1"}
    bob={"tenant":"B","role":"dispatcher","user":"dispatcher-B"}
    dispatch={"tenant":"A","role":"dispatcher","user":"dispatcher-A"}
    same_tenant_other={"tenant":"A","role":"technician","user":"tech-2"}
    assert allowed(alice,"read",job) and not allowed(alice,"reassign",job)
    assert not allowed(bob,"read",job) and not allowed(same_tenant_other,"read",job)
    assert allowed(dispatch,"reassign",job) and not allowed(dispatch,"delete",job)
    print("Allowed assigned read; denied wrong role, same-tenant unassigned, other tenant, unsupported action.")


def trace():
    spans={"gateway":40,"api":80,"db_pool_wait":600,"sql":50,"render":80}
    assert sum(spans.values())==850 and max(spans,key=spans.get)=="db_pool_wait"
    print("Synthetic sequential trace:",sum(spans.values()),"ms; dominant:",max(spans,key=spans.get))


def slo():
    mins=Decimal(30*24*60)
    availability=Decimal("0.999")
    budget=mins*(1-availability)
    request_budget=Decimal(1000000)*(1-availability)
    print("Time budget:",budget,"min; request budget:",request_budget)
    assert budget==Decimal("43.2") and request_budget==1000


def cost():
    # Invented classroom rates; not provider pricing.
    base=2*720*Decimal("0.04")
    burst=4*30*Decimal("0.04")
    total=base+burst+Decimal(25+5+10)
    print("Synthetic monthly cost EUR:",total,"per success:",total/200000)
    assert total==Decimal("102.40") and total/200000==Decimal("0.000512")


def extraction():
    # Mock model result; schema-like and business validity are different checks.
    def valid(record):
        return (
            isinstance(record,dict)
            and isinstance(record.get("merchant"),str) and bool(record["merchant"].strip())
            and record.get("currency") in {"EUR","USD"}
            and isinstance(record.get("lines"),list) and bool(record["lines"])
            and all(type(x) is int and x>=0 for x in record["lines"])
            and type(record.get("total")) is int
            and sum(record["lines"])==record["total"]
        )
    good={"merchant":"Example","currency":"EUR","lines":[200,350],"total":550}
    assert valid(good) and not valid({**good,"total":500})
    assert not valid({**good,"total":"550"}) and not valid({**good,"lines":[True,549]})
    print("Valid record accepted for review; inconsistent total, string and boolean rejected.")
    # No commit or actual model call.


def retrieval():
    # Toy keyword scoring + authoritative fixture eligibility. Not BM25/embeddings.
    docs=[
        {"id":"a-v1","tenant":"A","source":"a","version":1,"text":"expense deadline fourteen days"},
        {"id":"a-v2","tenant":"A","source":"a","version":2,"text":"expense deadline seven days"},
        {"id":"b-v1","tenant":"B","source":"b","version":1,"text":"expense deadline deadline deadline thirty days"},
        {"id":"a-deleted","tenant":"A","source":"deleted","version":1,"text":"expense deadline"}]
    active={"a":2,"b":1}
    def search(tenant,query,k):
        terms=set(query.lower().split())
        permitted=[d for d in docs if d["tenant"]==tenant and active.get(d["source"])==d["version"]]
        def score(doc):
            return sum(word in terms for word in doc["text"].lower().split())
        return [d["id"] for d in sorted(permitted,key=score,reverse=True)[:k] if score(d)>0]
    result=search("A","expense deadline",3)
    print("Eligible active matches:",result)
    assert result==["a-v2"]
    active.pop("a")
    assert search("A","expense deadline",3)==[]


def evaluate_retrieval():
    retrieved=["a","b","c","d","e"]
    relevant={"a","d","f","g"}
    matched=len(set(retrieved)&relevant)
    precision=matched/len(retrieved)
    recall=matched/len(relevant)
    print("Precision@5:",precision,"Recall@5:",recall)
    assert precision==0.4 and recall==0.5


def agent():
    # Mock proposals and trusted server-side identity/approval. No model or tools.
    # Operation is scoped to the trusted subject and binds exact payload.
    identity={"user":"user-A","tenant":"A"}
    approval={"user":"user-A","tenant":"A","amount":500,"operation":"reserve-1"}
    outcomes={}
    def execute(tool,args,grant=None):
        if not isinstance(args,dict) or args.get("tenant")!=identity["tenant"]:
            return "denied"
        if tool=="read" and set(args)=={"tenant"}:
            return "allowed read"
        if tool!="reserve" or set(args)!={"tenant","amount","operation"}:
            return "denied"
        if type(args["amount"]) is not int or not 0<args["amount"]<=1000 or not isinstance(args["operation"],str):
            return "denied"
        expected={**identity,"amount":args["amount"],"operation":args["operation"]}
        if grant!=expected:
            return "denied"
        key=(identity["tenant"],identity["user"],args["operation"])
        if key in outcomes:
            return "duplicate" if outcomes[key]==args["amount"] else "denied"
        outcomes[key]=args["amount"]
        return "committed"
    payload={"tenant":"A","amount":500,"operation":"reserve-1"}
    assert execute("read",{"tenant":"A"})=="allowed read"
    assert execute("read",{"tenant":"B"})=="denied"
    assert execute("export",{"tenant":"A"})=="denied"
    assert execute("reserve",payload)=="denied"
    assert execute("reserve",payload,approval)=="committed"
    assert execute("reserve",payload,approval)=="duplicate"
    assert execute("reserve",{**payload,"amount":900},approval)=="denied"
    assert len(outcomes)==1
    print("Denied wrong tenant/tool/approval/payload; authorized reservation effect exactly once in fixture.")


def modelcost():
    # Invented rates; model billing and caching differ.
    amount=(Decimal(2000)*2+Decimal(500)*8)/1000000
    time=Decimal("1.2")+Decimal(499)/50
    print("Synthetic cost EUR:",amount,"approximate time seconds:",time)
    assert amount==Decimal("0.008") and time==Decimal("11.18")


def estimate():
    read_avg=10000000/86400
    write_avg=100000/86400
    print("Reads/s avg:",round(read_avg,2),"illustrative peak:",round(read_avg*5,2),"writes/s avg:",round(write_avg,2))
    assert 115<read_avg<116 and 578<read_avg*5<579 and 1<write_avg<1.2


LABS={f.__name__:f for f in (queue,stream,quorum,saga,network,gate,auth,trace,slo,cost,extraction,retrieval,agent,modelcost,estimate)}
LABS["eval"]=evaluate_retrieval
if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("lab",choices=[*LABS,"all"])
    args=parser.parse_args()
    for name in LABS if args.lab=="all" else [args.lab]:
        print(f"\n--- {name} ---")
        LABS[name]()
