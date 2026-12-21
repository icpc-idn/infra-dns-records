var TTL_A = TTL("1h");
var TTL_AAAA = TTL("1h");

var TTL_CNAME = TTL("4h");
var TTL_MX = TTL("4h");
var TTL_TXT = TTL("4h");

var REG_NONE = NewRegistrar("none");

var DNS_DIGITALOCEAN = NewDnsProvider("digitalocean");

DEFAULTS([
    NAMESERVER_TTL("30m"),
    PURGE,
    DefaultTTL("1m"),
]);

D("idn.apac.icpc.global", REG_NONE, DnsProvider(DNS_DIGITALOCEAN));
