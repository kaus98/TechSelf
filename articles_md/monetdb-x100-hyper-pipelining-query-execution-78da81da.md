---
title: "MonetDB/X100: Hyper-Pipelining Query Execution"
source: "Data Warehousing & Data Engineering Papers"
source_id: "data-warehousing-engineering-papers"
category: "paper"
url: "http://cidrdb.org/cidr2005/papers/P19.pdf"
author: ""
published: "2005"
fetched_at: "2026-12-17T05:13:14+00:00"
tags: []
---

# MonetDB/X100: Hyper-Pipelining Query Execution

_Original: http://cidrdb.org/cidr2005/papers/P19.pdf_

Peter Boncz, Marcin Zukowski, Niels Nes

![Equation 1](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-01.png)

![Equation 2](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-02.png)

![Equation 3](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-03.png)

![Equation 4](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-04.png)

![Equation 5](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-05.png)

![Equation 6](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-06.png)

![Equation 7](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-07.png)

![Figure 1](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-01.png)

10000

10000

10000

10000

![Equation 8](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-08.png)

**int sel\_lt\_int\_col\_int\_val(int n, int\* res, int\* in, int V) {**

![Equation 9](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-09.png)

![Figure 2](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-02.png)

F(A\[0\]),G(A\[0\]), F(A\[1\]),G(A\[1\]),.. F(A\[n\]),G(A\[n\])

F(A\[0\]),F(A\[1\]),F(A\[2\]), G(A\[0\]),G(A\[1\]),G(A\[2\]), F(A\[3\]),..

![Equation 10](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-10.png)

SELECT oid FROM table WHERE col \< X X

![Equation 11](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-11.png)

![Equation 12](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-12.png)

![Table 1](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/table-01.png)

get

nth

pthread

unlock mutex

set

mutex

test

and

![Equation 13](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-13.png)

![Figure 3](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-03.png)

align

frame

plus::val ple arithmetic operation +(double src1, double src2) double in RISC instructions would look like:

func

:

LOAD src1,reg1 LOAD src2,reg2 ADD reg1,reg2,reg3 STOR dst,reg3

The limiting factor in this code are the three

![Equation 14](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-14.png)

![Equation 15](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-15.png)

![Table 3](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/table-02.png)

![Equation 16](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-16.png)

![Equation 17](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-17.png)

+,-,\*,SUM,AVG

\*(double,double)

Item

func

join(BAT\[\] A, BAT\[\] B) : BAT\[\]

![Equation 18](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-18.png)

extprice \* (1 - tax) tmp1 := \[-\](1,tax); tmp2 := \[\*\](extprice,tmp1) \[\*\]() \[-\]()

![Figure 4](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-04.png)

![Equation 19](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-19.png)

![Equation 20](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-20.png)

![Equation 21](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-21.png)

![Equation 22](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-22.png)

![Figure 5](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-05.png)

![Equation 23](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-23.png)

![Equation 24](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-24.png)

Aggr( Project( Select(

Table(lineitem), \< (shipdate, date(’1998-09-03’))), \[ discountprice = \*( -( flt(’1.0’), discount), extendedprice) \]), \[ returnflag \], \[ sum\_disc\_price = sum(discountprice) \])

![Figure 6](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-06.png)

![Equation 25](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-25.png)

![Equation 26](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-26.png)

FetchNJoin

![Equation 27](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-27.png)

Order TopN Select Dataflow

Table(ID) : Table

Scan( Table) : Dataﬂow

![Figure 7](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-07.png)

+(double\*, double\*) +(double, double\*) +(double\*, double) +(double, double)

![Equation 28](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-28.png)

/(square(-(double\*, double\*)), double\*)

![Equation 29](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-29.png)

map\_plus\_double\_col\_double\_col(int n, double\*\_\_restrict\_\_ res, double\*\_\_restrict\_\_ col1, double\*\_\_restrict\_\_ col2, int\*\_\_restrict\_\_ sel) { if (sel) { for(int j=0;j\<n; j++) { int i = sel\[j\]; res\[i\] = col1\[i\] + col2\[i\]; } } else { for(int i=0;i\<n; i++) res\[i\] = col1\[i\] + col2\[i\]; } }

any::1 +(any::1 x,any::1 y) plus = x + y

str +(str x,str y) concat = str

concat(x,y)

select

![Equation 30](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-30.png)

![Equation 31](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-31.png)

delete from TABLE where key=F insert into TABLE values (K,d,m)

shipmod flag #del key

shipmod flag #del key

shipmod

flag #del key a a a b d c f e e c

#0 #1 #2 #3 #4 #5 #6 #7 #8 #9

A #5 B C D E F G H I J

#0 #1 #2 #3 #4 #5 #6 #7 #8 #9

a a a b d c f e e c

#0 #1 #2 #3 #4 #5 #6 #7 #8 #9

m m m s s s s a a a

A B C D E F G H I J

a a a b d c f e e c

m m m s s s s a a a

m m m s s s s a a *blocks* a

A

#5 B C D E F G H I J

*buffer*

![Equation 32](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-32.png)

BAT\[void,T\]

*manager*

#10

K d m

*leave the column storage blocks untouched on updates*

![Table 4](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/table-03.png)

Order( Project( Aggr( Select(

![Figure 9](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-08.png)

*Figure 9: Query 1 in X100 Algebra*

![Equation 33](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-33.png)

![Equation 34](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-34.png)

![Equation 35](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-35.png)

mul

![Table 5](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/table-04.png)

![Figure 10](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/figure-09.png)

*Figure 10: Query 1 performance w.r.t. vector-size*

![Equation 36](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-36.png)

![Equation 37](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-37.png)

![Equation 38](assets/monetdb-x100-hyper-pipelining-query-execution-78da81da/eq-38.png)

`http://www.streambench.org`
