var REG_NONE = NewRegistrar("none");

var DNS_DIGITALOCEAN = NewDnsProvider("digitalocean");

DEFAULTS([
  NAMESERVER_TTL("30m"),
  PURGE,
  DefaultTTL("1m"),
]);



D("idn.apac.icpc.global", REG_NONE, DnsProvider(DNS_DIGITALOCEAN));

D_EXTEND("idn.apac.icpc.global", [
  CNAME("www", "@", TTL("4h")),

  A("@", "185.199.108.153", TTL("1h")),
  A("@", "185.199.109.153", TTL("1h")),
  A("@", "185.199.110.153", TTL("1h")),
  A("@", "185.199.111.153", TTL("1h")),
  AAAA("@", "2606:50c0:8000::153", TTL("1h")),
  AAAA("@", "2606:50c0:8001::153", TTL("1h")),
  AAAA("@", "2606:50c0:8002::153", TTL("1h")),
  AAAA("@", "2606:50c0:8003::153", TTL("1h")),
  TXT("_github-pages-challenge-icpc-idn", "7a9ae66551c7af83d7c0ff52e92ccd", TTL("4h")),

  TXT("_gh-icpc-idn-o", "acc060adfe", TTL("4h")),
]);

D_EXTEND("contest.idn.apac.icpc.global", [
  TXT("_github-pages-challenge-icpc-idn", "c22ddf445113161ae1bf3f2a431344", TTL("4h")),
]);
