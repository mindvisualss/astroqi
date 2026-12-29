// AstroQi: semua hitungan dan tampilan. Dimuat terpisah (defer) supaya halaman tampil lebih dulu di HP.
    const LUNAR_PACK='14.0.251 u.8.4ia 1d.0.1g2 11.0.2w5 r.5.4ei 19.0.18r y.0.23f n.4.47q 16.0.12i v.0.28p l.2.4lu 13.0.1g2 s.6.5d1 1b.0.279 10.0.217 o.5.42z 17.0.j1 w.0.12j m.2.295 14.0.2p5 u.7.5ua 1d.0.2vm 12.0.2lh q.5.571 19.0.21i y.0.ja n.4.4ad 16.0.1ck v.0.2w9 l.2.61e 14.0.2vm s.6.2li 1a.0.10r z.0.21j p.5.3p2 18.0.28q x.0.1ck m.3.2x5 15.0.1ft u.7.4gj 1c.0.237 11.0.10r q.6.21n 19.0.23x y.0.12i n.4.5ed 17.0.2as w.0.289 k.2.58z 13.0.239 s.7.46l 1b.0.112 z.0.23x p.5.4a2 18.0.14i x.0.2p1 m.3.5sa 15.0.2mi u.8.239 1c.0.23b 11.0.11y q.6.245 19.0.251 z.0.1ci n.4.2w5 16.0.2w5 w.0.18q k.3.2hj 13.0.23f s.7.47u 1b.0.12i 10.0.295 q.5.4lu 18.0.28i x.0.279 m.4.4ej 15.0.217 t.8.42z 1c.0.j1 11.0.12l r.6.295 19.0.2p5 z.0.2oi o.4.5r9 17.0.2lh v.a.571 1e.0.21i 13.0.ja s.6.14l 1a.0.1cl 10.0.2w9 q.5.61e 19.0.2vm x.0.2li m.3.21i 14.0.21j u.8.446 1d.0.nu 11.0.1cl r.5.4i1 1a.0.1ft z.0.1ar n.4.46j 16.0.10r v.0.21n l.2.47u 13.0.12i s.7.5ed 1c.0.2as 11.0.289 p.5.58z 18.0.239 x.0.10t m.4.23x 14.0.245 u.9.4a2 1d.0.15e 12.0.2p1 r.6.5sa 1a.0.2mi z.0.2hh o.4.46m 16.0.11y v.0.245 l.2.4aa 14.0.1ci s.6.2w5 1b.0.1et 10.0.18r p.5.2hj 18.0.2i3 x.0.122 m.3.252 15.0.295 v.b.4lu 1d.0.28i 12.0.279 r.6.56z 1a.0.217 y.0.x7 n.5.123 16.0.14d w.0.296 l.2.5ea 14.0.2oi t.7.5r9 1c.0.2lh 10.0.21h p.5.431 18.0.xi x.0.14l m.3.2p6';
    const JIE_BASE=[7324,49791,92662,136191,180420,225292,270540,315772,360600,404759,448120,490856];
    const JIE_PACK='000100021j2z3m3b250e0000000000041p373v3h290i05080a0908081p323k341w0800070e0e0b091n313n3a240h070d0i0i0f0d1s363t3h2b0m0a0e0j0l0k0j1y3a3s3d260h060b0g0k0l0n233g3y3j2b0n0e0k0q0r0o0n213c3u3f290n0f0m0r0q0m0j1w393u3h2a0m0c0i0m0n0k0j203f413n2g0p0e0k0q0s0r0o1z383p39220e050d0l0n0l0i1s323l38250k0b0g0i0i0e0c1q323o3c290n0e0i0k0i0d0b1p2z3h321w0b040b0g0f0b081l2x3g321x0d080i0p0n0f071g2p392x1u0b070h0o0n0f071e2m362v1t09020a0g0i0e0a1l2u3d311y0e080g0m0o0l0g1o2t362p1l03010c0k0l0g0b1j2q362r1p07050f0m0k0e091k2v3g33200f0a0j0q0p0j0e1o2x3f2z1u08020b0k0m0j0e1o2x3g34210h0c0m0s0r0k0d1k2s3c32230m0i0r0w0t0k0c1k2s3b32240n0j0r0u0r0j0c1n2x3i38290t0r1116130u0j1o2u3a2w1w0i0k0z18160v0i1k2o352u1w0j0k0x16140u0j1m2s3b33250q0p101818100q1u2x3a2v1u0e0d0q10110w0n1s2v392u1t0f0h0w14120s0h1m2q362t1t0g0i0w14110q0e1i2n332r1q0a090l0u0t0k0a1h2o372x1w0g0e0q0y0z0q0f1h2j2y2m1m08090n0v0v0l08192b2r2h1l0a0b0m0r0m0b00152b2u2n1t0h0j0u100v0i061b2f2u2h1j080b0q0y0v0j05162a2q2g1j090f0x16110m0413262o2h1o0g0m131d1a0v0d19292p2g1m0c0g0v15140t0f1f2g2w2n1t0k0p151e1e130p1n2l2w2i1m0f0n171i1g140n1k2i2u2i1m0e0m141d1a0w0h1i2l322t1y0o0t1a1k1i160r1r2r352r1s0g0k121d1e140p1m2m302p1s0j0o151e1b0y0h1f2f2w2p1x0q0w1c1j1e0z0h1f2f2u2l1s0k0q151b160r0b1b2d2u2l1s0m0u1b1l1g0z0f1b292n2d1k0f0q1c1n1j120f16222f261f0a0k131e1a0t0812202h2b1m0h0q181h1e0z0h1b272i261c060g101c1b0y0f19242e2219050i131e190r06101x2c241e0b0n191j1e0v0913212f251c060f0z1a180s0812212g281g0b0k141g1e0z0d15202d251f0c0o1a1l1i120f161z2b231f0e0p181g1a0s07111z2f2a1n0o101k1s1k120g1a272k291i0h0v1j1v1q170j19232f261f0f0v1l1y1t170g141y2e291o0p141t25211h0q1e272j2b1m0m0y1k1w1t1d0q1g282j2b1m0m111o1z1w1e0q1f272g261h0j101r25211h0r1e252e241f0f0u1i1u1o140e141z2e271j0j0x1k1w1r180j19222f251e0d0q1e1s1p160h141u251w18090o1b1n1g0v030q1j1x1u1c0i0z1m1v1m0z070u1n201t180c0s1g1p1h0v030q1j1v1p13080s1i1v1o10050p1f1q1k10070t1o251z1b0e0u1h1q1k10060q1h1v1q14090s1h1t1o160d0x1n201v1b0k151t211r150a0v1o23201g0o191v211q12080u1o231w190e0y1o201u1b0i141x2c251h0n171z2b241g0j111s27221h0o191z2a231h0l121t28231i0n151t241z1h0o19212f291l0p171u231y1g0o181y29201b0f0z1p211y1i0s1e242e241d0i121r221v1c0l18232i2b1k0l111m1v1o150e131z2e261d0a0n181k1i150i17212h291i0h0v1g1q1l150f121v2a241g0j0y1h1n1g0y080y1t28221c0d0q191f190s060z1x2e271g0g0t1c1j1b0t040u1q261y17070m171h1c0v050u1p261z1a0b0r1c1l1f0x060v1r28241g0h0u1d1j1c0v060w1r251x15040h111c1b100f17212d231a090o1b1m1j140i19242i291g0f0t1f1n1i130g19272n2f1k0f0o161f1d110i1d2f2x2q1w0q0x1d1l1i160l1e2b2s2k1s0o0x1e1l1i160m1f2c2s2l1t0s141l1q1j150l1g2g2y2r200x171n1q1h110g1c2c2t2j1o0i0r191h1d110j1e2e2v2l1q0k0u1e1n1k150i1b292r2k1r0n0x1e1l1f110e16252m2f1m0g0m1016140u0d1a2a2q2h1m0g0m1118150v0e1a282m2a1e080g0x14110r0b18272m2b1e070f0v110x0m0514282t2l1o0g0k0x120x0l0313262q2h1j080a0m0t0s0l0716282q2h1l0d0i0w13110r0b18292r2j1q0k0r1418110p09172a2t2l1p0h0k0w100v0m0a1c2h312r1u0k0p1218150w0g1f2h2z2q1t0k0p141a180y0h1f2g2y2p1t0k0p1319160x0h1g2j332w200s0v171c19100m1m2o342s1t0h0k0v12120y0o1p2s362s1r0f0j0y1616100o1q2u3a2z1z0n0q1318150w0j1m2s3c32200j0g0o0s0r0m0d1k2s3f36240o0l0s0x0x0t0j1m2r3a31220o0n0v0x0u0o0e1h2m352v1x0m0l0t0t0o0g061c2l362y200o0o0v0w0q0g051b2k352u1t0e0c0l0o0m0f051a2h312q1p0a0a0m0s0r0k08192f2z2r1t0g0h0r0v0t0l081a2f2z2p1p0a060d0f0f0d061d2k332r1p09070g0l0n0m0g1m2r372t1p0a090j0o0o0l0e1l2s3a2x1s0b080f0j0i0e091j2v3i37230k0e0k0n0m0j0d1n2y3l3a250k0c0g0i0j0k0g1p2z3k39260n0h0n0q0p0n0i1r303l3c2b0w0s0y0y0u0p0i1r323p3f2c0s0l0o0n0j0g0d1p323q3f2a0q0j0p0r0r0p0j1s323p3e2a0s0m0t0w0v0r0k1q2z3k3a280q0j0m0n0l0i0c1l2w3i39270p0i0l0m0m0l0h1r303j36200f080c0e0f0g0f1q2z3j331w0a040a0e0f0f0c1o2z3k36200f090e0h0h0f0b1n313o3c240e0100000103041i2x3l3a220d00000205090a1m2y3k39230h08090a0a0b0b1o303l38230h0706030000001h2x3l3a240h0708070606061n33';
    const STROKE_PACK=`1227222=333334>44A4;555455=B8<6666678D8<12:34444B578A:1234<55C@111222333>=34:555?666<789:1112933;@4444:566666666<=78888889999:;;;<===1234878233A3<445445668778882344666;7:78899999@:<A==DE22333?44444=>4444444;4484:5555555555555555555555?5:5666666666?6666666666666666666666666666666<A>==66<;=969=::<66>7677777777777777777777777777777777777777G777777777777777=7=777888888888888888888888888888888888888888888888888888888898898>;;>?@8?@99999999999999999999999999999999999999999999999999999999@9F:E:9?::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::=;::=:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;=;;;;;;;;;;;;;;=;;>A<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<?F<@BE====================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>?>>???????????????????????????@@@@@@@@@@@@@@@AAAAAAAAAAAA@ABBBBBBCCCDEEEEFFGH834445666666777777788889999D:;;;<<=>@E23468984644G66C?7888<:?:C==@F24444485555667899::;244?59=7899:::::::;>@2555<66?86977777:8888<999<:>::<:::::=;=<<<<<=>????@@A<333>555666=7@8<;<<>>265555A689K2223344445555:6666>66666?9:<7777777777777777:9888888888889888?8?<8@9999999999999;?:::::::::::::::::::::?;<;;;;;;;;<<<<;=========>>>>>???????????@@@@@ACEEGG23D@55;?66666;77777777A9<78888888888=99999999999@::::::;;;;;;;;><<<<=========>>>>>>?????@AAACD234444444455555678889:;;<<=?245;;255556666777;999::;;>=>>>?@ACD24;B89;;;:333444455656>868888<?99;<E244555@7?888;23?455566779788889999;:==?44I@55?6A>977B7888<99B999::::;;<C<<=<?>==>>?=>??ACN244455566@8;;;;<IH2344B4455<678888G;9999::F@B3555555555555>55555?=5>555?566P6<666666666666666A676=7777777777777777@777F77;7777777777777777777777777777777777?F7>C::97==88888888888888888888888888888888888888888888888888<888888888C8A8?9999996999@999999999999999D99999999999999999999D999;@?>@9C9@99A@9<:::::::::::::::::::::::::::::::::::::::=:::::::::::::::::::>:=::?;=:<:::;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<;;;;;;;;;;;;;>;;;<=EE>F;;;?;;;?;<<<<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<?<<<<<>D============================================E=======@==>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>??>>>D>>>?????????H???????????????????????????????>?>????????B?@@@@@@@@@@@@@@@@@@@@@@?@@@@@@@@AAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBEBCCCCCCCCCCCCDDDDDDDDDAEEEEEEEEEEFFFFFFFGEFGGHHHIIL35554566666>6777777777=777777<;8888888;>99:::::=;;;;;<<<;<=====>>>>?@@FJ3445=555566666666666666666B<77777777777777777777C7777777=77;@CH=??88888888888888888888888888888888888CCC88889999999B9999999999999999999@99;9>9;9?9@=9<9::::::::::::::::::::::::9:::::::::=A<:;;;;;;;;;;;;;;<;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;>;;;?<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<=<<I<<=========================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>A>>??????????????????????????????@@@@@@@@@@@@@@@@@@@AAAAAAAAAAABBCCCCCCCCCDDDEGGHI34577A77<99<;=<<<=>>??@34;67<99378<::>BCBF355566688:;;<>>>>?3344444555555@666=7>667777>98888888:@8899999989?::::;;;;;<<<<<====>>>>?@@BFH35556666666666666667;=77779777777777777777777777777777?>?8888888888888888888888888888888888888888888899999999999999999999:99999999999969999999999;;??F:::::::::::::::::::::::::::::::::::;:::::<:?;;;;;;;;:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;?A?B<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<<<=<<?<<===============================<==@=A>>>>>>>>>>>>>>>>>>>>>>>>>>>>@>?????????????????????????????@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAAA@AAABCBBBBCCDDDDDDDEEEFFFGHH333345666:777778888888@899F:::;;;<;==>>>@@AACDDF3>555666667777777778888888888D>8C?99999:99@::::::::::::::::::?>;;;;;;;;;;;<<<<<<<<<<<<=======>>>>>>>>>>>>?<????@@AACCCDE3>6<?77>899:::;;;;<<<>?34455>566>8899><==>33466<77777899<<==A?AA94455>7777?:88888;899999:::::::::;;;;;E<<>>>??A?ABBCEH34634555556666666A6=:6777777777977777777>;:7<:7888888888888G888A888888888888888;8D888@@8999999999999999999999999999:9??;F9::::::::::::::::::::::::::?;@:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;>;;;<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<<<<<<<A<?<<>=========================>>>>>>>>>>>>>>>>>>>>>>>>???????????????????????@@@@@@@@@@@@@@@@@AAAACAAAABBBCCFDDDDDDDEFEEFFFFFGFGGG323667:;;?3555?6799:==33347899999:<344?555966:777777<;8888888C888?999999999;<::::::A::A;;;;;;;;;>><<<<<@<<<<<><======?>>>>>>>>>?>??????????@@@@AAABBBCD3566888=3459<?5555=6?777877777C?7:A8887?8888C?9999999:::::::::;;;;;;;;;;;;><<<<<<<>=====<==>>>>>>>>>>>>????????????@@@@@@BCCDDDEFI367788999:34<5;<77899:?345666==3444556666777;8888A8888:9999F::::;;;;;?;<<<<====>>>????@@ABFG33B=8@9;<==@@BBJJ377799:F;;;;<=>>?F36677777?88888888:999999999::::::9;;;;;<;;;;;;;;;<<<<<<<<=====>?>>??????@@AACDDE445A66667777E77777777777778888888888?8888888888888888888888>8D>?@?<>999999999999999999999@999999999999999999999999999999AB99A:::::::::::G:::::::::::::::::::::::::::::::::::::::A::<:?B>===;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;>D?;@<<<<<<<<<<<<<<<<<<<<<<<<<<G<<<<<<<<<<<<<<<<<<<<<<<<<<<<F?C<@=?@?================================================>===@=@>>>>>>>>>>>>>>>>>>>>>>>>C>>>>>>>>>>>>>>>>>F??????????????????????=????@???????????????????????????@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@AAAAAAABAAAAAAAAAAAAAAAAAAAAABDAABBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCDDDDEEEFFFFGGGHHILL4558666A6777888>@:;;;;<<======<>>>>>>???@?ABAF44457778888999::::;<<444576@666667777777787777777;7C<<=888C88888889888888888888888888888888888888888@9888??<>8E<9999999999999999999999999999999A9999999999999999999999999B99D=9AEB@A::::::::::::::::::::::::<:::::::::::::::::::::::?G<AA;@A@<B=@:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;@>;A=>;<<<<<<<<<A<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=A?<<C@<?<?<=======?=======================================================I>@EB?==H>>>>>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>@>>>>>>>>F>>>>>>>>>FCC>B>G???????????@?????????????????????????????????????????????E@@?@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@C@CC@FAAAAAAAAAAA@AAAAAAAAAAAAAAAAAAAAAAACBBBBBBCBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDEGEEEEEEEEFFFGGGGGGGHGGHHHHIIJ469<@446677777888999999::::::?;;;;;;;;;;;;;;A<<<<<<<<<<<<<D<==<==?>>>????????@@@@AAABCDD478:A;;;;<<=ECEG:7::;;<==>>@A45888;99;B<<==>?@AABI48889999::::::;;;:;;;;;<<====>>@@ABCCCD<59;=45B66666666777777:C=88888888888888888888888888888888@999999999999999999999999999?999999;DG9::::::::::::::::::G@@==;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<?<=============<========>>>>>>>>>>>>>A>???????????????@@@@@@@@@@@@@@@@@@@@@@AAAAAAAAAABBABBCCCCCCDDDDDDEGGGHHI45667789:;:;;;<<<<<=>>@E468888999;::::;;;;;;<<<<=?>@@BBD4455555;5666666666@66666;6BF7777777777777777777777777777>;777877=>888888<8888888888888888=88>8888888888888888888888888?888?<8D8;<8>=8;9999999999999999999999999999999999999999999999B999B9999999999999999999999999999A99;999999?<CD<D9CE9@::::<::::::::::::::::::::::::::::::::?::::::G:::::::::::::::::::::::::::::::::<@=A>@@A??@;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;>;;;;;;;;;;;;;;;;;;;;;B;<?A;L<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<?<<<<<<<<<<<<<<<<<<<<<<<<<<<?<C?<?<G<<<<<<@<@?=============================================================================?=======I>=DCE>==>>>>>>>=>>>=>>>>?>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>AB>>>BD>???????>????????????????????????????????????????????????????????????????@???>A?E@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@C@@@@@@@@@@@C@@?@@@@C@@CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDCDCDDDDDDDDDFEEEEEEEEEEEEEEFFFFFFEFFGGGGHHHIIIIIIJJLL46F8B88?999:::::::;;;;;;;<<<<<<<=========>>>>>??????@@@@@@@AAABBCF4567888899::<<====>??@B456E8888899999?:::<;;;;;;>A<<<<<<@==>>>>B?????@@@@@AAABCCE4?99:;;;;<<====A>>??@@CG44567788=4;999BA477889A:::::::::;;;;<<<<<<?<=======>????@@@@CAAABCFJ45568:5666778889999;::::::<;;<<<<<=>>4455554666666666666=6?77777777777777777777777777=88888888888888888878:8888888888@88888888888888888888888888>888F?D<>=@?99999999999999999999999999999999999999999999999:999B99999999999<99999999999ADD9CC@A;::@:::::::::::;::::G:::;:::::::::::::::::::::::::::::::::::::>::::::;:<?@=>A=:ABC?=?A@B;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;=;;;;;;;;;;;;<;B;@<?@=>=?;@@?B<<<<<<<<<<<<<<<<<<<<<<A<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=<<<<<<<<<?C<?A<<?<C?==<==============>==========================================================================<=========J>=B=@=C??=====>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>=?>>>>>>>>>>@>>?>>>?PF?C>CBK>BGA????????????????????????????????@???????>?????????????????????????????????????????@????????DD???E?B@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@D@@@@@@@@@@@B@@@@@@@@@@@@@@@@@@@@@@@@A@CE@AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA@DDABBABBBBBBBBBBBBBBBBBBBBBBBBBBBBDBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEEEFFFFFFFFFFFFKIFGGGGGGGGHHHHIIIIIJJKKKLLPQ44>6@66667HE77777777A=88888868D888888888888@88888=>899999999999999999999999999A99=@999CE;:::::::::::::::::::::::A:::=::::::=@@A:@B?:;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<=@;B<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<==========================>==================<=====>====>=>>>>>>>>>>>>>>>>>>>>B>>>>>>>>>>????????????>???????????????@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBBCCCCCCCDCCCDDDDDDCDDDEEEFFFFFGGHIIILMQ4488999=<>?B4=8:=49;>489:=>?A4899<<C=====>>???C4<44666777778?88888899999999;::::D;;;;;<;<<<<<<<<C<======>>>>>>????@@@@ACCCCCCDDFHK44566777778C==88888888888888;99999999999999999999BB:::::::::::::A;>A<?>;;;;;;;;;;;;;;;;A<<<<<<<<<<C<<<<<<E<<<<<<<<<<<G========@@?=D===========>>>>>>>=>>?>>>>>>@??????????@@@@@@@@@@@@@@@AAAAAAAADBBBBBBBCCCCDDDEEFFGHHH59:;;56466777A8888888C>?999999999999999999>B<?::::::::C:::::::::::::::::::::=E;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;B;><<<<=<<<<<<<<<<<<<<<<<;<<<<A@?<<<==========>=============================D>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>???????????????????????BC@@@@@@@@@@@@@@@@@@@@AFAAAA@AAAAAAAAAAAAAABAABBBBBBBBBBBBBBBBCCCCCCCCCCCCCCDDDDDDDDDEEEEEEHFFFFGGGHI58::;=@CFH57889999B@999:::;;;<<<<=====>>>>>???@@@@@AAAABBBCE589;;==59:;;<<<>5567799<55555=67777<788888888>99999999999999:::::::::::::;;;;;;;;;<<<<<<;><<C======>>>??@@@AABCCDFF58:<<>>5777DA8888888>B>9999999999E@?>::::=:::::9:::::::::::::G<;;;;;;;;D;;;=<<<<<<<<<<<<<<<<<A<>A========C================A@>>>>>>>>>>>>>>>>?@??????>???????>??CH@@@@@@@@@@@@@@@@@@FFAAAAAAAAAA@AAAABBBBBBBBBBBBBBBECCCDFDDDEEEEHFFFGGHHJLN58999<<566777789999:::::;;;?<<<<<===?????@@@AAAABBBCDDEG58:?><<=>>>>?@ABD5778999999::::::=H>;;;;@<?<<;<===>>>>?@@@AAABBD5788888899999999999999999999999@::::::::::::::::::::::::::::::E;;;;;;;;;;;;;;;;;;:<=<<<<<<<<<<<<<<=B===============>============>>>>>>>>>>>>>>>>>>>>>>>>A???????????@?@@@@@@@@@@@@@@@@AAAAAJAAAAAAAAAAAAAABBBBBBBBBBBCCCCCCCCDDDDDEEEEGHJHIIJ59:<<=I5788999:;A<<=AACD577A8888888DD>?99999999999999999999@<99<9>:::::::::::::::::::::::::::::DE::D:B<;;;;;;;;;;;;;;;;;;;><A;?A;<<<<<<<<<<<<<<<<<<?<<<<<<@<<======>==============C=============@@>>>>>>>>>>>>>>>>>>>=H>>>>>>>>???????>????????????????????????@@?@@@@@@@?@@@@@@@@@@AAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCDDDDDDDDDDDEEEEEEEEFGGHI55B788888?9999999999>:::::::::::::::::::C;;;<;;;;;;;;><<<<<<<C>============A=>>>>>>>>>>>>>>>>>>>??????????@@@AAAAABBBBCCDFFGHH599C<=57777788<888899>9999999999:::::::::::::::::::::::@>;;;;;;;;;;;;BB<<<<<<<D<<<<<<<<====================@==>>>>>>>>>>>>>C????????????????@@@@@A>@@@@@@B@AAAAAAAAAAADBBBBBCCCCCCCCDDDDFGHF567?88889999999F:::::::::B@;;?;;;;<<<<<<B>=======@D=>>>>>@???????@@@@@@@@@AAAAAABBCDEEF57788999999?9::::::D;;;<<<<<<====>>@>>@AAABDDF6889999999@<::::::<::::::::<=;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;>;F;I<<<<<<<<<<<<<<<<<<@<<<<<<<<A@C>===========================D==@=G@B>>>>>>>>>>>>>>>>>>F>>>>>>>>>>>>>>>>>>A?FIBB????????????????????=????????@???????B?A@@@@@@@@@@@@@@@@@@@@@@@@@@DFAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA@AAA@HABBBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCFCDDDDDDDDDDDDDEEEEEDDFFFFFFFFFFFGGGGGGGIHIIIIJJNP6F889999C8999999:::::::::::::::;;;;;;;;;;IE<<<<<;=<<<<<A<<<B=======>>>>>>>?>>=A?????B???????@@@@@@@@@@AAAAAAAAAABBBBBACCCCCDDDFEFFGIK667788889999999999:::::::::::::::::::::::::::::>;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<<<<<A====================================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>?>>??????????????????????????????????????@???????????@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAACAABBBBBBBBBBBBBBBBBBBBBBBBCBCCCCCCCCCBCCCCCCCCCDDDDDDDDDEEEEEEEEEEEEEFFGGGGHIIIIKKM68999G99:9E99?:::::>::A>::::;:::?;;;?;;;B;@;;;;C=;=<<<B<<C<<<<<<<===B===D=A>>?E>>>A>C>>>A>>>>>>>>>>????K???@B?>????@??A???@@@@A@@EA@@DAAAGAAAEBBBCDCCCI689::;:;<<<>D@AAABBBCCDEFFH>66999D::?;;;;;;;@<===>>>>>>>>???>?D@@@@AAAABBBBICDDDDGII67899999:::;::::;;;;;=<=<========>?????@@BBBCCCCDEE699:::::::;;;;;;;;;;;;<<<<<BC?===>>>>>>>?????????@@@@AAAAABBBBBACCDD646:::;;;<<699999689:::::;;;;;;<=B>>>?A@@@AABBDEFF67899A:::::::::B;;;;;;;;FBD<<<<<<A====>>>>>>><>>>?????BA?@@BAAAAABBBBCDDDDFF64::====>>67888889999999999999999?:::A:::::::::>:::::A:::::::::>?><;;;;C;;;;;;;;;;;;;;;;;;;;;<;;;;;;;;;;D>;F=;<<<<<<<<<A<<<<<<<<<<<<<<<<<<<<<<C<GD?<CI=====?===========================?=C>>>>>>>>>>>>>>>>>E>?>>>>>>>>>>>A>>??????????????????H?????????????B@@D@@@@@@@@@@@@@@@@@@DAAAAAAAAAAAAAAAAAA?BBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCDDDDDDDEEFEEFFFIGHHIII688<>AA67::<<<?@69<<<<=>@6889::;<<=A>?@BC6888:;<>>>??@BC6<=>6899C9:::::::::::D@;;;;;;;;;F<<<<==========>>>>???????@@@@@AAAABBBCCCCCDDDDEFGH67AA6L;>CH66E8888888=99999799999999999999C::::B:::::::::F::::::::::::::::::::::::;:A:::::?F::=>@;F;;;;;;;;;;;;;;;;;;;;;;;D;;;;;;;;;;;;;;;;;F;;;;;;;;;;;;;;;;;;;;=F;A<;==<<<<<<<=<<<<<=<<<C<<<<<<<<<<<<<<<<<<<<<<:<<<<<<<<<<<<<<<<<C<<><<<<<C=BA?BCDB<>?>>>BD@AB??E=====================@=======================================?===>A@?=CBB?E=A=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>F>>I>>>>>>@A@BD???=??????????????????????????????????????????>?????????????????????????A??????????????@??????B?B?AA??A@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@>@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@D@CI@@C@BEAAAAAAAAAAAAAAAAAAAAAAAAAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAGFAFBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBCBFBFBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDCCCDEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDGEEEEEEEEEEEEEEEEEEEEEEEEEEFEEEEEFEFFFFFFFFFFFFFFFFFFFFFFFFFFFFGFFGDGGGGGGGGGGGFGDGGGGGGGGGGGGIHHHHHHIIIIIIIIIIJJJJKKKKMOO68<9?:::;;;;;<<<<==>>??@@@AABJB88B88?89999999999A?C?C@B::::<::::::::::::H:::::::D:::::::::::::;=;;;;;;;;;;;;;;;;;;;;;;;;;;;;;G;;;EC<<<<<<=<<<<<<<<<<<<<<<<<<<<<<<I<A=B@D==================================?>>>>>>>>>E>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>=CAB>>??C??????????????????????????????????????????@??A?D?A@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@A@AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAABBBBBBBBBBBBBB?BBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCBCCCCCCCCCCCCBCDDDDDDDDDDEEEEEEEEEEEFFFFFFFFGGGGGGGEHHHHHHIJKKL699::I<<<<EH699:;;;;><<<<=????@@@@H66=999999F:;:::::::::::::::::::::C=?:;;;;;;;;;;;;;;;;;;;;E;;;;;;;;;;;;;;;;F;B;<<<<<<<<<<<<<<<<<<<<=C<?<========================AC@B?>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>??????????????????????A??@@@@@@@@@@@@@@@@@@@@@ADAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBAGCCCCCCCCCCCCCDDDDDDEEEEEEFFFFGGHHHIIIIIG6669;<<=BCCGI79::;;;;;;<<<<9<==>>>>>????@@@@@AAAAABBBBCCCCCDDDEEFFI7I:;;<<EDA>F?@ABC799;;;;;<<=<B=======D=>>>>???C@@AABCCDDDEFFGGI779999999:::::::::::::::::?;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<G<========================================EA>>>>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>>????????????????????????????????????????????@@@@@@@@@@@@@@?@@@@@@@@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCDCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDEEEEEEEEEEEFFFFFFFFGGGGGGGGGGGHHHHHHIIIJJKKKM7999>C:::H::::D:::A@B<;;;;?;;@;;;C<<<<C<<<<<A<<<<D<===========>=====?===@=E>>>>>>>>>>>>?@?@F????@????????F?@@@A@@A@@@@@H@@@@A@@BKAAAA@AABBBFBCCCHCCKEDH7:;;;=>?AAABCFG7::;==???ABDIKL78:;;;;;;<<<<=====>>>>@@@DAAAAABBDC7:::;;<<<<<<=======>>>??@@@@AAABBBCIK7999::::;;;;;;;;;;<<<<<<<<<<<<<<<<<<<=============>>>>>>>>>>????????????????????@@@@@@@@@AAAAAAAABBBBBBBBCCCCCCCDDDEEEEEFFFFGGHI7999::;?;?;?;;;<A<;<?<<<<<<<<<<=B==<==E==E>>?>?@EF??E????@@BAAABFCCCDDH7;;<==@>@@@A77999>>::;;;;;;;<<<<<<<<<<<A=========>>>>>>??????????@@@ACCCCCDEEJJ79:::D;;;=;;;;;;EA<<<<<<<<<<<<<<<<<B<<<<<<<F======================?DCBG=E>>>>>>>>>>>>>>>>E>>???????????????????????????B@F??F@@@@@@@@@@?@@@@@@@@@@@AAAAAAAAAAAIBABBBBBBBBBBBBBBBBBBBBCCCCCCBCFCCCCCCCCCCCCCCIBDDDDDDDDDEEEEEKFFFFFFFGGGGGJHHHHIIIIIJJLKK7:;;B<==>>>???????@@ABBCCCCDEHK7899::::::::;;;;;;;;;;;;;;<<<<<<<<<=<<<<<<<<<<<<<<<<===============>>>>>>>>>???????????????????????@@@@@@@@@@@@@@@AAAAAAAAAABBBBBBBCCCCCCCCDDDDDDEEEEEFFFGGK789:::B;?;E<<G<<<<<F<>===C====>>?????????@@@A@FAAABCC7<<CE=>>>?@@@@E@DBCDE7:=?C7789F999C@::C:::::@D:;;;;;;@;;;;;;;D>;?A@>C<<<<<<<<<E<<;<<<<<<>==============B======CA>>>>>>>A>>>>>>>>>>>>>>>>>>>J>???????????????????J@@@@@@@@@@@@@@@@@@@@@@@@@@@CAAAAAAAAAAAAAABBBBBBBBBBBBCBCCCCCCCCCDDDDDDDDDCEEDFFFGHJJ79C:::::::::F;;;;;;;;;;;;;;A<?<<<<<<<<<<ADC===================>DC>@>>>>>>>>>>>>>>>>>>JA????????????????C@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAABBBBBBBBBBBBBBCCCCCCCCCCCCCDDDDDEEFFFFFGGHJHIIIJJ799:::::::;;;;;;;;;;A;<<<<<<<C==========B>>>>>>>>>>>KJH?????????????@@@@@@@@@A@AAAAAAAAAAAAABBBBBBBBCCCCCDDDDDDDEEEGHHHHIIJJK7<;<DD=9;<B8899::::::::::::::;;;;;;;;;;;;;;;;;;;;;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<=======================================================================F>>>>>>>@>>>>>>>>>>>>>>>>>>=>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>K>>>?????????????????????????????????????????????????????????????????????@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@A@@@@@@@@@@@@@@@@@@@@@C@@@@@@@@A@AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBCBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDEDDDDCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGGGFHHHHHIIIIIIIJJJJJJJKKKKKLLLMM899:::::;;;;<;;@;A;<<<<=<<A<?@<<I<<B=<<<<<<=@=========K=====E==G=========E>>>>?@>???D>E>?>>BA>>?>>D>C>>>>@>>>C>D>>>FD??@?CC?B???A??D?????DD?????@@AA@A@@@@@@@@K@@@G@@@@@@A@@@A@ACAAAAAABAAAAACBDACBBBJLEBBBBBBBFBCCCCCCCCCCCDLDDGDIDJCDFEEEEEFGGII88;<=@DF8899:::;;;;;<<<<<<<<<<<<<=========>>>>>>>>>>??????????@@A@@@@@@@@@@@AAAAAAAAAAAAABBBBBBBBBCCCCCDDDDEEEEEF89:;;;;B<A<<<<<<=?>>E>?B>>>?K??A@@@B@@@@DAADAABBBBDE88:A;;;;;<<<<<<<<<<<<<<A@?A==============C@H@?>>>>>>>>>>>?????@???????????FABE@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAAAAAAEFBBBBBBBBBCCCCCCCCDDDDEEEEEEFFFFFFFGHIA@A8:::=C;;<<<<<<><======B>>>?@@ABBBBBBBBBGCCCEHHL8;;;<<<<<<<H==========C>>F???????G?@@@@@@@@@@@@@AAAAAAAAABBBBBCCCCCCCHDDDDDDDEEEEEEEFFFFFGHHHHHHHIJKKKKMW88?B==>>@?@@B8<?C99>G@EG9;<<<<<<<========>>>>>>>>>>>>>??????????FE@@@@@@@AAAAAAAABBBBBBBBBBBBBJBCCCCCCCDDDDEEEEFFFFGGHHHJN9<>>???@AAABBBBBDCCCCDEEFHH9<>ABCC9=?@AC9=C>>@BBCCDDDG9;;;<<<<<==========>>>>>>>?????????@@???????@@@@@@@@@@@@@@@@@BAAAAAAAAAAAABBBBBBBBBBBCCCCCCCCCDDDDDEEEEEFFFGGGGHIIKK9;;<<<<==E======I>>@?@@????@@@@@@@ABBBBBBKDCCEEFGHK9<<==>>>>>??@@AABBBCCCCCCDDDDEEEEEEFKK9B>>>ABCCCDEE9EK999;;;;<<<F==========>>>>>>>?>>>>>?????????????G??@@@@@@@@@@AAA@AAAAAAAAAAAABBBBBBBBBBBBCBCCCCCCCCCCCDDDDDDDEEEEEEEEEEFFFFFFGGGIJJLLO9;;<B=C=====A>>>>>?E??????@@@@@@AAAABECCJCDCCDDDEEO9;A9=>>>@@@AAABBCCDEGK:<<=======>>>>>>>>>>>>>>>>>>?????????????????????????@@@@@@@@@@@@@@@@@@BAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEFFFFFFFFFFFFFFGGGGGGGHHHJJJJKKKKLLMN:<===E>>J?????D????G?F@@FF@@@NMAGAAABBBBBFECDCDCEDDDEEEFHKKK:<=====>>>??????@@@@@AABBBCCCEDDDDDIHEEEFGGGGHIJ::>?BFG:<==>>>>>>>>??????????@@@@@@@AAAAAAABBBB@BCCCCCCCDDDHEEEEEFFFFEGGGHHIK:>?@BDFHHK:KM:@ABECDEEF:=>>>>>????HABBBBBBBDEEEEFFHHH;====>>>>???????????????????????@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@AAAAAAAAAA@AAAAAAAAAAAAAAAAABBBBBABBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDDDDDCDBDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEEEDEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGGGGHHHHHHHHHHHHIHHHIIIIIJJJJJJKKMNQ;=>?????@@@@K@@@@@H@@AAAAAADAHIAAACGBNFFBEFBBBBBBCCCCCCCCCCCCFCCHDDIDEDDKDDDDFDDFEEEEEEFFFGFFFFFGGGGIHHHI;<==========>>>>>>???????????????????@????@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCDCDDDDDDDDDDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEFEEEEFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGGGGGGGGGHGGGHHHHHHHHHHHHHHIIIIIIIIJJKKKLLLMMNN;=B>>>F?E??@CK@@@@@@@H@GFAAAAAANABBNBBBBGBBCDCCCCCCCCGDDDEDEDDEEEEEEEEFLFFGGGGGHHHIIML;?@CDEEHHE;===??@@@@AAABBBBBCCCCCCCDDDDEEFGHILOQ;;>????@@@AABBCCDFM?C?;>>?BCDH<<@@AAIBBI<?AF<<?@@@@@?AAAAABBJCCDDDDDKGEEEEEFFGGGIJKL<@AC==ABBBCCEGGIIJABI=???@==BBCEEEEGHHI==AAABBBBBBBBCDDDEFFFFGGGFL>@@AACCFGGHHIKT>ABCEG>G?@ABCCCDDDDDDDDDDDEEEEEEFFFGGGGGHHHHHHIIIILLS?ABCDDDDDEFFHH@BCCDEFFFPQ\`@FF@EL@AEFIJJ?@:C9<@EK=45B@2447568CA?=>H=B<:B9877=B=9;?E7??B?79<=@HGKD<ER>?BGHOKMAA:==@@9>F@BBDFFBBB=<=`;
    const TRAD_PACK='万萬与與丑醜专專业業丛叢东東丝絲丢丟两兩严嚴丧喪个個丰豐临臨为爲丽麗举舉么麼义義乌烏乐樂乔喬习習乡鄉书書买買乱亂争爭亏虧云雲亘亙亚亞产產亩畝亲親亵褻亸嚲亿億仅僅仆僕从從仑侖仓倉仪儀们們价價众衆优優伙夥会會伛傴伞傘伟偉传傳伡俥伣俔伤傷伥倀伦倫伧傖伪僞伫佇体體佣傭佥僉侠俠侣侶侥僥侦偵侧側侨僑侩儈侪儕侬儂侭儘俣俁俦儔俨儼俩倆俪儷俫倈俭儉债債倾傾偬傯偻僂偾僨偿償傤儎傥儻傧儐储儲傩儺儿兒兑兌兖兗党黨兰蘭关關兴興兹茲养養兽獸冁囅内內冈岡册冊写寫军軍农農冯馮冲衝决決况況冻凍净淨凄悽准準凉涼减減凑湊凛凜几幾凤鳳凫鳧凭憑凯凱凶兇击擊凿鑿刍芻划劃刘劉则則刚剛创創删刪别別刬剗刭剄刹剎刽劊刿劌剀剴剂劑剐剮剑劍剥剝剧劇劝勸办辦务務劢勱动動励勵劲勁劳勞势勢勋勳勚勩匀勻匦匭匮匱区區医醫华華协協单單卖賣卢盧卤滷卧臥卫衛却卻卺巹厂廠厅廳历歷厉厲压壓厌厭厍厙厐龎厕廁厘釐厢廂厣厴厦廈厨廚厩廄厮廝县縣叁叄参參叆靉叇靆双雙发發变變叙敘叠疊台臺叶葉号號叹嘆叽嘰吁籲吃喫吓嚇吕呂吗嗎吨噸听聽启啓吴吳呐吶呒嘸呓囈呕嘔呖嚦呗唄员員呙咼呛嗆呜嗚咏詠咙嚨咛嚀咝噝咤吒咨諮咸鹹响響哑啞哒噠哓嘵哔嗶哕噦哗譁哙噲哜嚌哝噥哟喲唇脣唛嘜唝嗊唠嘮唡啢唢嗩唤喚啧嘖啬嗇啭囀啮齧啯嘓啰囉啴嘽啸嘯喷噴喽嘍喾嚳嗫囁嗳噯嘘噓嘤嚶嘱囑噜嚕嚣囂团團园園囱囪围圍囵圇国國图圖圆圓圣聖圹壙场場坏壞块塊坚堅坛壇坜壢坝壩坞塢坟墳坠墜垄壟垅壠垆壚垒壘垦墾垩堊垫墊垭埡垯墶垱壋垲塏垴堖埘塒埙壎埚堝堑塹堕墮塆壪墙牆壮壯声聲壳殼壶壺壸壼处處备備复復够夠头頭夸誇夹夾夺奪奁奩奂奐奋奮奖獎奥奧妆妝妇婦妈媽妩嫵妪嫗妫嬀姗姍姹奼娄婁娅婭娆嬈娇嬌娈孌娱娛娲媧娴嫺婳嫿婴嬰婵嬋婶嬸媪媼媭嬃嫒嬡嫔嬪嫱嬙嬷嬤孙孫学學孪孿宁寧宝寶实實宠寵审審宪憲宫宮宽寬宾賓寝寢对對寻尋导導寿壽将將尔爾尘塵尝嘗尧堯尴尷尸屍尽盡层層屃屓屉屜届屆属屬屡屢屦屨屿嶼岁歲岂豈岖嶇岗崗岘峴岚嵐岛島岩巖岭嶺岽崬岿巋峃嶨峄嶧峡峽峣嶢峤嶠峥崢峦巒峰峯崂嶗崃崍崄嶮崭嶄嵘嶸嵚嶔嵝嶁巅巔巩鞏巯巰币幣帅帥师師帏幃帐帳帘簾帜幟带帶帧幀帮幫帱幬帻幘帼幗幂冪并並广廣庄莊庆慶床牀庐廬庑廡库庫应應庙廟庞龐废廢庼廎廪廩开開异異弃棄弑弒张張弥彌弪弳弯彎弹彈强強归歸当當录錄彟彠彦彥彨彲彻徹径徑徕徠忆憶忏懺忧憂忾愾怀懷态態怂慫怃憮怄慪怅悵怆愴怜憐总總怼懟怿懌恋戀恒恆恳懇恶惡恸慟恹懨恺愷恻惻恼惱恽惲悦悅悫愨悬懸悭慳悮悞悯憫惊驚惧懼惨慘惩懲惫憊惬愜惭慚惮憚惯慣愠慍愤憤愦憒愿願慑懾慭憖懑懣懒懶懔懍戆戇戋戔戏戲戗戧战戰戬戩戯戱户戶扑撲执執扩擴扪捫扫掃扬揚扰擾抚撫抛拋抟摶抠摳抡掄抢搶护護报報担擔拟擬拢攏拣揀拥擁拦攔拧擰拨撥择擇挂掛挚摯挛攣挜掗挝撾挞撻挟挾挠撓挡擋挢撟挣掙挤擠挥揮挦撏捝挩捞撈损損捡撿换換捣搗据據掳擄掴摑掷擲掸撣掺摻掼摜揽攬揾搵揿撳搀攙搁擱搂摟搄揯搅攪携攜摄攝摅攄摆擺摇搖摈擯摊攤撄攖撑撐撵攆撷擷撸擼撺攛擞擻攒攢敌敵敚敓敛斂敩斆数數斋齋斓斕斗鬥斩斬断斷无無旧舊时時旷曠旸暘昙曇昵暱昼晝昽曨显顯晋晉晒曬晓曉晔曄晕暈晖暉暂暫暧曖术術机機杀殺杂雜权權杠槓条條来來杨楊杩榪杰傑极極构構枞樅枢樞枣棗枥櫪枧梘枨棖枪槍枫楓枭梟柜櫃柠檸柽檉栀梔栅柵标標栈棧栉櫛栊櫳栋棟栌櫨栎櫟栏欄树樹栖棲样樣栾欒桠椏桡橈桢楨档檔桤榿桥橋桦樺桧檜桨槳桩樁桪樳梦夢梼檮梾棶梿槤检檢棁梲棂欞椁槨椝槼椟櫝椠槧椢槶椤欏椫樿椭橢椮槮楼樓榄欖榅榲榇櫬榈櫚榉櫸榝樧槚檟槛檻槟檳槠櫧横橫樯檣樱櫻橥櫫橱櫥橹櫓橼櫞檩檁欢歡欤歟欧歐歼殲殁歿殇殤残殘殒殞殓殮殚殫殡殯殴毆毁毀毂轂毕畢毙斃毡氈毵毿氇氌气氣氢氫氩氬氲氳汇匯汉漢汤湯汹洶沄澐沟溝没沒沣灃沤漚沥瀝沦淪沧滄沨渢沩潙沪滬泞濘泪淚泶澩泷瀧泸瀘泺濼泻瀉泼潑泽澤泾涇洁潔洒灑洼窪浃浹浅淺浆漿浇澆浈湞浉溮浊濁测測浍澮济濟浏瀏浐滻浑渾浒滸浓濃浔潯浕濜涌湧涚涗涛濤涝澇涞淶涟漣涠潿涡渦涢溳涣渙涤滌润潤涧澗涨漲涩澀淀澱渊淵渌淥渍漬渎瀆渐漸渑澠渔漁渖瀋渗滲温溫湾灣湿溼溁濚溃潰溅濺溆漵溇漊滗潷滚滾滞滯滟灩滠灄满滿滢瀅滤濾滥濫滦灤滨濱滩灘滪澦潆瀠潇瀟潋瀲潍濰潜潛潴瀦澛瀂澜瀾濑瀨濒瀕灏灝灭滅灯燈灵靈灶竈灾災灿燦炀煬炉爐炖燉炜煒炝熗点點炼煉炽熾烁爍烂爛烃烴烛燭烟煙烦煩烧燒烨燁烩燴烫燙烬燼热熱焕煥焖燜焘燾煴熅熏燻爱愛爷爺牍牘牦犛牵牽牺犧犊犢状狀犷獷犸獁犹猶狈狽狝獮狞獰独獨狭狹狮獅狯獪狰猙狱獄狲猻猃獫猎獵猕獼猡玀猪豬猫貓猬蝟献獻獭獺玑璣玙璵玚瑒玛瑪玮瑋环環现現玱瑲玺璽珐琺珑瓏珰璫珲琿琎璡琏璉琐瑣琼瓊瑶瑤瑷璦瑸璸璎瓔瓒瓚瓮甕瓯甌电電画畫畅暢畴疇疖癤疗療疟瘧疠癘疡瘍疬癧疭瘲疮瘡疯瘋疱皰疴痾痈癰痉痙痒癢痖瘂痨癆痪瘓痫癇痴癡瘅癉瘆瘮瘗瘞瘘瘻瘪癟瘫癱瘾癮瘿癭癞癩癣癬癫癲皂皁皑皚皱皺皲皸盏盞盐鹽监監盖蓋盗盜盘盤眍瞘眦眥眬矓睁睜睐睞睑瞼瞆瞶瞒瞞瞩矚矫矯矶磯矾礬矿礦砀碭码碼砖磚砗硨砚硯砜碸砺礪砻礱砾礫础礎硁硜硕碩硖硤硗磽硙磑硚礄确確硵磠碍礙碛磧碜磣碱鹼礼禮祃禡祎禕祢禰祯禎祷禱祸禍禀稟禄祿禅禪离離秃禿秆稈种種秘祕积積称稱秽穢秾穠稆穭税稅稣穌稳穩穑穡穞穭穷窮窃竊窍竅窎窵窑窯窜竄窝窩窥窺窦竇窭窶竖豎竞競笃篤笋筍笔筆笕筧笺箋笼籠笾籩筑築筚篳筛篩筜簹筝箏筹籌筼篔签籤筿篠简簡箓籙箦簀箧篋箨籜箩籮箪簞箫簫篑簣篓簍篮籃篯籛篱籬簖籪籁籟籴糴类類籼秈粜糶粝糲粤粵粪糞粮糧粽糉糁糝糇餱糍餈紧緊絷縶緼縕縆緪纟糹纠糾纡紆红紅纣紂纤纖纥紇约約级級纨紈纩纊纪紀纫紉纬緯纭紜纮紘纯純纰紕纱紗纲綱纳納纴紝纵縱纶綸纷紛纸紙纹紋纺紡纻紵纼紖纽紐纾紓线線绀紺绁紲绂紱练練组組绅紳细細织織终終绉縐绊絆绋紼绌絀绍紹绎繹经經绐紿绑綁绒絨结結绔絝绕繞绖絰绗絎绘繪给給绚絢绛絳络絡绝絕绞絞统統绠綆绡綃绢絹绣繡绤綌绥綏绦絛继繼绨綈绩績绪緒绫綾绬緓续續绮綺绯緋绰綽绱鞝绲緄绳繩维維绵綿绶綬绷繃绸綢绹綯绺綹绻綣综綜绽綻绾綰绿綠缀綴缁緇缂緙缃緗缄緘缅緬缆纜缇緹缈緲缉緝缊縕缋繢缌緦缍綞缎緞缏緶缐線缑緱缒縋缓緩缔締缕縷编編缗緡缘緣缙縉缚縛缛縟缜縝缝縫缞縗缟縞缠纏缡縭缢縊缣縑缤繽缥縹缦縵缧縲缨纓缩縮缪繆缫繅缬纈缭繚缮繕缯繒缰繮缱繾缲繰缳繯缴繳缵纘罂罌网網罗羅罚罰罢罷罴羆羁羈羟羥羡羨群羣翘翹翙翽翚翬耢耮耧耬耸聳耻恥聂聶聋聾职職聍聹联聯聩聵聪聰肃肅肠腸肤膚肮骯肴餚肾腎肿腫胀脹胁脅胆膽胜勝胧朧胨腖胪臚胫脛胶膠脉脈脍膾脏髒脐臍脑腦脓膿脔臠脚腳脱脫脶腡脸臉腊臘腌醃腘膕腭齶腻膩腼靦腽膃腾騰膑臏膻羶臜臢舆輿舣艤舰艦舱艙舻艫艰艱艳豔艺藝节節芈羋芗薌芜蕪芦蘆苁蓯苇葦苈藶苋莧苌萇苍蒼苎苧苏蘇苧薴苹蘋茎莖茏蘢茑蔦茔塋茕煢茧繭荆荊荐薦荙薘荚莢荛蕘荜蓽荝萴荞蕎荟薈荠薺荡蕩荣榮荤葷荥滎荦犖荧熒荨蕁荩藎荪蓀荫蔭荬蕒荭葒荮葤药藥莅蒞莱萊莲蓮莳蒔莴萵莶薟获獲莸蕕莹瑩莺鶯莼蓴萚蘀萝蘿萤螢营營萦縈萧蕭萨薩葱蔥蒀蒕蒇蕆蒉蕢蒋蔣蒌蔞蒏醟蓝藍蓟薊蓠蘺蓣蕷蓥鎣蓦驀蔂虆蔷薔蔹蘞蔺藺蔼藹蕰薀蕲蘄蕴蘊薮藪藓蘚藴蘊蘖櫱虏虜虑慮虚虛虫蟲虬虯虮蟣虱蝨虽雖虾蝦虿蠆蚀蝕蚁蟻蚂螞蚃蠁蚕蠶蚝蠔蚬蜆蛊蠱蛎蠣蛏蟶蛮蠻蛰蟄蛱蛺蛲蟯蛳螄蛴蠐蜕蛻蜗蝸蜡蠟蝇蠅蝈蟈蝉蟬蝎蠍蝼螻蝾蠑螀螿螨蟎蟏蠨衅釁衔銜补補衬襯衮袞袄襖袅嫋袆褘袜襪袭襲袯襏装裝裆襠裈褌裢褳裣襝裤褲裥襉褛褸褴襤襕襴见見观觀觃覎规規觅覓视視觇覘览覽觉覺觊覬觋覡觌覿觍覥觎覦觏覯觐覲觑覷觞觴触觸觯觶訚誾詟讋誉譽誊謄讠訁计計订訂讣訃认認讥譏讦訐讧訌讨討让讓讪訕讫訖讬託训訓议議讯訊记記讱訒讲講讳諱讴謳讵詎讶訝讷訥许許讹訛论論讻訩讼訟讽諷设設访訪诀訣证證诂詁诃訶评評诅詛识識诇詗诈詐诉訴诊診诋詆诌謅词詞诎詘诏詔诐詖译譯诒詒诓誆诔誄试試诖詿诗詩诘詰诙詼诚誠诛誅诜詵话話诞誕诟詬诠詮诡詭询詢诣詣诤諍该該详詳诧詫诨諢诩詡诪譸诫誡诬誣语語诮誚误誤诰誥诱誘诲誨诳誑说說诵誦诶誒请請诸諸诹諏诺諾读讀诼諑诽誹课課诿諉谀諛谁誰谂諗调調谄諂谅諒谆諄谇誶谈談谉讅谊誼谋謀谌諶谍諜谎謊谏諫谐諧谑謔谒謁谓謂谔諤谕諭谖諼谗讒谘諮谙諳谚諺谛諦谜謎谝諞谞諝谟謨谠讜谡謖谢謝谣謠谤謗谥諡谦謙谧謐谨謹谩謾谪謫谫譾谬謬谭譚谮譖谯譙谰讕谱譜谲譎谳讞谴譴谵譫谶讖豮豶贝貝贞貞负負贠貟贡貢财財责責贤賢败敗账賬货貨质質贩販贪貪贫貧贬貶购購贮貯贯貫贰貳贱賤贲賁贳貰贴貼贵貴贶貺贷貸贸貿费費贺賀贻貽贼賊贽贄贾賈贿賄赀貲赁賃赂賂赃贓资資赅賅赆贐赇賕赈賑赉賚赊賒赋賦赌賭赍齎赎贖赏賞赐賜赑贔赒賙赓賡赔賠赕賧赖賴赗賵赘贅赙賻赚賺赛賽赜賾赝贗赞贊赟贇赠贈赡贍赢贏赣贛赪赬赵趙赶趕趋趨趱趲趸躉跃躍跄蹌跖蹠跞躒践踐跶躂跷蹺跸蹕跹躚跻躋踌躊踪蹤踬躓踯躑蹑躡蹒蹣蹰躕蹿躥躏躪躜躦躯軀輼轀车車轧軋轨軌轩軒轪軑轫軔转轉轭軛轮輪软軟轰轟轱軲轲軻轳轤轴軸轵軹轶軼轷軤轸軫轹轢轺軺轻輕轼軾载載轾輊轿轎辀輈辁輇辂輅较較辄輒辅輔辆輛辇輦辈輩辉輝辊輥辋輞辌輬辍輟辎輜辏輳辐輻辑輯辒轀输輸辔轡辕轅辖轄辗輾辘轆辙轍辚轔辞辭辟闢辩辯辫辮边邊辽遼达達迁遷过過迈邁运運还還这這进進远遠违違连連迟遲迩邇迳逕迹跡适適选選逊遜递遞逦邐逻邏遗遺遥遙邓鄧邝鄺邬鄔邮郵邹鄒邺鄴邻鄰郏郟郐鄶郑鄭郓鄆郦酈郧鄖郸鄲酂酇酝醞酦醱酱醬酽釅酾釃酿釀醖醞采採释釋里裏鉴鑑銮鑾錾鏨钅釒钆釓钇釔针針钉釘钊釗钋釙钌釕钍釷钎釺钏釧钐釤钑鈒钒釩钓釣钔鍆钕釹钖鍚钗釵钘鈃钙鈣钚鈈钛鈦钜鉅钝鈍钞鈔钟鍾钠鈉钡鋇钢鋼钣鈑钤鈐钥鑰钦欽钧鈞钨鎢钩鉤钪鈧钫鈁钬鈥钭鈄钮鈕钯鈀钰鈺钱錢钲鉦钳鉗钴鈷钵鉢钶鈳钷鉕钸鈽钹鈸钺鉞钻鑽钼鉬钽鉭钾鉀钿鈿铀鈾铁鐵铂鉑铃鈴铄鑠铅鉛铆鉚铇鉋铈鈰铉鉉铊鉈铋鉍铌鈮铍鈹铎鐸铏鉶铐銬铑銠铒鉺铓鋩铔錏铕銪铖鋮铗鋏铘鋣铙鐃铚銍铛鐺铜銅铝鋁铞銱铟銦铠鎧铡鍘铢銖铣銑铤鋌铥銩铦銛铧鏵铨銓铩鎩铪鉿铫銚铬鉻铭銘铮錚铯銫铰鉸铱銥铲鏟铳銃铴鐋铵銨银銀铷銣铸鑄铹鐒铺鋪铻鋙铼錸铽鋱链鏈铿鏗销銷锁鎖锂鋰锃鋥锄鋤锅鍋锆鋯锇鋨锈鏽锉銼锊鋝锋鋒锌鋅锍鋶锎鐦锏鐧锐銳锑銻锒鋃锓鋟锔鋦锕錒锖錆锗鍺锘鍩错錯锚錨锛錛锜錡锝鍀锞錁锟錕锠錩锡錫锢錮锣鑼锤錘锥錐锦錦锧鑕锨鍁锩錈锪鍃锫錇锬錟锭錠键鍵锯鋸锰錳锱錙锲鍥锳鍈锴鍇锵鏘锶鍶锷鍔锸鍤锹鍬锺鍾锻鍛锼鎪锽鍠锾鍰锿鎄镀鍍镁鎂镂鏤镃鎡镄鐨镅鎇镆鏌镇鎮镈鎛镉鎘镊鑷镋钂镌鐫镍鎳镎鎿镏鎦镐鎬镑鎊镒鎰镓鎵镔鑌镕鎔镖鏢镗鏜镘鏝镙鏍镚鏰镛鏞镜鏡镝鏑镞鏃镟鏇镠鏐镡鐔镢钁镣鐐镤鏷镥鑥镦鐓镧鑭镨鐠镩鑹镪鏹镫鐙镬鑊镭鐳镮鐶镯鐲镰鐮镱鐿镲鑔镳鑣镴鑞镵鑱镶鑲长長门門闩閂闪閃闫閆闬閈闭閉问問闯闖闰閏闱闈闲閒闳閎间間闵閔闶閌闷悶闸閘闹鬧闺閨闻聞闼闥闽閩闾閭闿闓阀閥阁閣阂閡阃閫阄鬮阅閱阆閬阇闍阈閾阉閹阊閶阋鬩阌閿阍閽阎閻阏閼阐闡阑闌阒闃阓闠阔闊阕闋阖闔阗闐阘闒阙闕阚闞阛闤队隊阳陽阴陰阵陣阶階际際陆陸陇隴陈陳陉陘陕陝陦隯陧隉陨隕险險随隨隐隱隶隸隽雋难難雇僱雏雛雠讎雳靂雾霧霁霽霉黴霡霢霭靄靓靚靔靝静靜靥靨鞑韃鞒鞽鞯韉鞲韝韦韋韧韌韨韍韩韓韪韙韫韞韬韜韵韻页頁顶頂顷頃顸頇项項顺順须須顼頊顽頑顾顧顿頓颀頎颁頒颂頌颃頏预預颅顱领領颇頗颈頸颉頡颊頰颋頲颌頜颍潁颎熲颏頦颐頤频頻颒頮颓頹颔頷颕頴颖穎颗顆题題颙顒颚顎颛顓颜顏额額颞顳颟顢颠顛颡顙颢顥颣纇颤顫颥顬颦顰颧顴风風飏颺飐颭飑颮飒颯飓颶飔颸飕颼飖颻飗飀飘飄飙飆飚飈飞飛飨饗餍饜饣飠饤飣饥飢饦飥饧餳饨飩饩餼饪飪饫飫饬飭饭飯饮飲饯餞饰飾饱飽饲飼饳飿饴飴饵餌饶饒饷餉饸餄饹餎饺餃饻餏饼餅饽餑饾餖饿餓馀餘馁餒馂餕馃餜馄餛馅餡馆館馇餷馈饋馉餶馊餿馋饞馌饁馍饃馎餺馏餾馐饈馑饉馒饅馓饊馔饌馕饢马馬驭馭驮馱驯馴驰馳驱驅驲馹驳駁驴驢驵駔驶駛驷駟驸駙驹駒驺騶驻駐驼駝驽駑驾駕驿驛骀駘骁驍骂罵骃駰骄驕骅驊骆駱骇駭骈駢骉驫骊驪骋騁验驗骍騂骎駸骏駿骐騏骑騎骒騍骓騅骔騌骕驌骖驂骗騙骘騭骙騤骚騷骛騖骜驁骝騮骞騫骟騸骠驃骡騾骢驄骣驏骤驟骥驥骦驦骧驤髅髏髋髖髌髕鬓鬢鬶鬹魇魘魉魎鱼魚鱽魛鱾魢鱿魷鲀魨鲁魯鲂魴鲄魺鲅鮁鲆鮃鲇鮎鲈鱸鲉鮋鲊鮓鲋鮒鲌鮊鲍鮑鲎鱟鲏鮍鲐鮐鲑鮭鲒鮚鲓鮳鲔鮪鲕鮞鲖鮦鲗鰂鲘鮜鲙鱠鲚鱭鲛鮫鲜鮮鲝鮺鲞鯗鲟鱘鲠鯁鲡鱺鲢鰱鲣鰹鲤鯉鲥鰣鲦鰷鲧鯀鲨鯊鲩鯇鲪鮶鲫鯽鲬鯒鲭鯖鲮鯪鲯鯕鲰鯫鲱鯡鲲鯤鲳鯧鲴鯝鲵鯢鲶鯰鲷鯛鲸鯨鲹鰺鲺鯴鲻鯔鲼鱝鲽鰈鲾鰏鲿鱨鳀鯷鳁鰮鳂鰃鳃鰓鳄鱷鳅鰍鳆鰒鳇鰉鳈鰁鳉鱂鳊鯿鳋鰠鳌鰲鳍鰭鳎鰨鳏鰥鳐鰩鳑鰟鳒鰜鳓鰳鳔鰾鳕鱈鳖鱉鳗鰻鳘鰵鳙鱅鳛鰼鳜鱖鳝鱔鳞鱗鳟鱒鳠鱯鳡鱤鳢鱧鳣鱣鸟鳥鸠鳩鸡雞鸢鳶鸣鳴鸤鳲鸥鷗鸦鴉鸧鶬鸨鴇鸩鴆鸪鴣鸫鶇鸬鸕鸭鴨鸮鴞鸯鴦鸰鴒鸱鴟鸲鴝鸳鴛鸴鷽鸵鴕鸶鷥鸷鷙鸸鴯鸹鴰鸺鵂鸻鴴鸼鵃鸽鴿鸾鸞鸿鴻鹀鵐鹁鵓鹂鸝鹃鵑鹄鵠鹅鵝鹆鵒鹇鷳鹈鵜鹉鵡鹊鵲鹋鶓鹌鵪鹍鵾鹎鵯鹏鵬鹐鵮鹑鶉鹒鶊鹓鵷鹔鷫鹕鶘鹖鶡鹗鶚鹘鶻鹙鶖鹚鷀鹛鶥鹜鶩鹝鷊鹞鷂鹟鶲鹠鶹鹡鶺鹢鷁鹣鶼鹤鶴鹥鷖鹦鸚鹧鷓鹨鷚鹩鷯鹪鷦鹫鷲鹬鷸鹭鷺鹯鸇鹰鷹鹱鸌鹲鸏鹳鸛鹴鸘鹾鹺麦麥麸麩麹麴麺麪麽麼黄黃黉黌黡黶黩黷黪黲黾黽鼋黿鼌鼂鼍鼉鼹鼴齐齊齑齏齿齒龀齔龁齕龂齗龃齟龄齡龅齙龆齠龇齜龈齦龉齬龊齪龋齲龌齷龙龍龚龔龛龕龟龜鿒鿓鿔鎶';
    // ===== Mesin kalender: 24 musim (menit), kalender lunar 1899–2050, zona waktu historis =====
    const LUNAR_YEARS = LUNAR_PACK.split(' ').map((s, i) => {
      const [o, l, b] = s.split('.').map(v => parseInt(v, 36));
      return { start: o + Math.round(i * 365.2422), leap: l, bits: b };
    });
    const mod = (n, k) => ((n % k) + k) % k;

    function solarToLunar(y, m, d) {
      const n = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(1899, 0, 1)) / 86400000);
      let i = y - 1899;
      if (n < LUNAR_YEARS[i].start) i--;
      const ly = LUNAR_YEARS[i];
      let rest = n - ly.start, idx = 0;
      for (;;) {
        const len = (ly.bits >> idx) & 1 ? 30 : 29;
        if (rest < len) break;
        rest -= len; idx++;
      }
      let month = idx + 1, isLeap = false;
      if (ly.leap && idx >= ly.leap) { month = idx; isLeap = idx === ly.leap; }
      return { year: 1899 + i, month, day: rest + 1, isLeap };
    }

    // Saat tepat pergantian bulan Bazi (jie), dalam ms UTC. j: 0 = Xiao Han (Januari) … 11 = Da Xue (Desember)
    function jieUtc(year, j) {
      const i = year - 1900;
      const delta = parseInt(JIE_PACK.substr((i * 12 + j) * 2, 2), 36);
      const minutes = JIE_BASE[j] + Math.round(i * 525948.7666) + delta;
      return Date.UTC(1900, 0, 1) + minutes * 60000 - 8 * 3600000;
    }

    function zoneOffsetMin(zone, utcMs, fallback) {
      try {
        const p = {};
        new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' })
          .formatToParts(new Date(utcMs)).forEach(x => { p[x.type] = +x.value; });
        const off = Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - utcMs) / 60000);
        return Number.isFinite(off) ? off : fallback;
      } catch (_) { return fallback; }
    }

    // Mengubah jam dinding menjadi waktu matahari sejati di kota lahir
    function resolveBirthMoment(y, m, d, jam, city) {
      const hasHour = /^\d{1,2}:\d{2}$/.test(jam || '');
      const [hh, mm] = hasHour ? jam.split(':').map(Number) : [12, 0];
      const std = (+((city.tz.match(/UTC\+(\d+)/) || [])[1] || 7)) * 60;
      const wall = Date.UTC(y, m - 1, d, hh, mm);
      let off = zoneOffsetMin(city.zone, wall - std * 60000, std);
      off = zoneOffsetMin(city.zone, wall - off * 60000, off);
      const utc = wall - off * 60000;
      const doy = (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / 86400000;
      const b = 2 * Math.PI * (doy - 80) / 365.2422;
      const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
      const solar = new Date(utc + (city.lon * 4 + eot) * 60000);
      const sMin = solar.getUTCHours() * 60 + solar.getUTCMinutes();
      const hourIdx = Math.floor(((sMin + 60) % 1440) / 120);
      const toEdge = Math.min((sMin + 60) % 120, 120 - ((sMin + 60) % 120));
      // Hari Tionghoa berganti pukul 23.00 (jam Zi)
      const dayDate = hasHour ? new Date(solar.getTime() + (sMin >= 1380 ? 3600000 : 0)) : new Date(Date.UTC(y, m - 1, d));
      return {
        hasHour, utc, off, hourIdx: hasHour ? hourIdx : null, nearEdge: hasHour && toEdge <= 10,
        solarLabel: `${String(solar.getUTCHours()).padStart(2, '0')}.${String(solar.getUTCMinutes()).padStart(2, '0')}`,
        dy: dayDate.getUTCFullYear(), dm: dayDate.getUTCMonth() + 1, dd: dayDate.getUTCDate()
      };
    }

    function getYearPillar(year) {
      return { stem: STEMS[mod(year - 4, 10)], branch: BRANCHES[mod(year - 4, 12)] };
    }

    function getSolarPillars(utc, y) {
      const baziYear = utc >= jieUtc(y, 1) ? y : y - 1;
      let j = 11, jy = y - 1;
      for (let k = 11; k >= 0; k--) if (utc >= jieUtc(y, k)) { j = k; jy = y; break; }
      const branchId = (j + 1) % 12;
      const yearPillar = getYearPillar(baziYear);
      const start = ((yearPillar.stem.id % 5) * 2 + 2) % 10;
      return { yearPillar, monthPillar: { stem: STEMS[(start + mod(branchId - 2, 12)) % 10], branch: BRANCHES[branchId] } };
    }

    function getDayPillar(y, m, d) {
      const diff = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2000, 0, 1)) / 86400000);
      return { stem: STEMS[mod(4 + diff, 10)], branch: BRANCHES[mod(6 + diff, 12)] };
    }

    function getHourPillar(dayStemId, hourIdx) {
      return { stem: STEMS[((dayStemId % 5) * 2 + hourIdx) % 10], branch: BRANCHES[hourIdx] };
    }

    // ===== Zi Wei Dou Shu: penempatan 14 bintang utama + 4 bintang pendamping =====
    const NAYIN_JU = [4, 6, 3, 5, 4, 6, 2, 5, 4, 3, 2, 5, 6, 3, 2, 4, 6, 3, 5, 4, 6, 2, 5, 4, 3, 2, 5, 6, 3, 2];
    const JU_NAME = { 2: 'Air 2 (水二局)', 3: 'Kayu 3 (木三局)', 4: 'Logam 4 (金四局)', 5: 'Tanah 5 (土五局)', 6: 'Api 6 (火六局)' };

    function computeZiWei(lunar, hourIdx) {
      const yearStem = mod(lunar.year - 4, 10);
      let month = lunar.month;
      if (lunar.isLeap && lunar.day > 15) month += 1;
      const ming = mod(2 + month - 1 - hourIdx, 12);
      const shen = mod(2 + month - 1 + hourIdx, 12);
      const stemAt = b => (((yearStem % 5) * 2 + 2) + mod(b - 2, 12)) % 10;
      let cyc = 0;
      while (cyc % 10 !== stemAt(ming) || cyc % 12 !== ming) cyc++;
      const ju = NAYIN_JU[Math.floor(cyc / 2)];
      const q = Math.ceil(lunar.day / ju), r = q * ju - lunar.day;
      const zw = mod(2 + q - 1 + (r % 2 ? -r : r), 12);
      const tf = mod(4 - zw, 12);
      const at = Array.from({ length: 12 }, () => []);
      const minor = Array.from({ length: 12 }, () => []);
      [['紫微', 0], ['天机', -1], ['太阳', -3], ['武曲', -4], ['天同', -5], ['廉贞', -8]].forEach(([s, o]) => at[mod(zw + o, 12)].push(s));
      [['天府', 0], ['太阴', 1], ['贪狼', 2], ['巨门', 3], ['天相', 4], ['天梁', 5], ['七杀', 6], ['破军', 10]].forEach(([s, o]) => at[mod(tf + o, 12)].push(s));
      minor[mod(10 - hourIdx, 12)].push('文昌');
      minor[mod(4 + hourIdx, 12)].push('文曲');
      minor[mod(4 + month - 1, 12)].push('左辅');
      minor[mod(10 - (month - 1), 12)].push('右弼');
      const sh = SI_HUA_YEAR[yearStem];
      const hanziOf = s => s.match(/\((.+)\)/)[1];
      const hua = {};
      ['lu', 'quan', 'ke', 'ji'].forEach(k => { hua[hanziOf(sh[k])] = k; });
      const palaces = TWELVE_PALACES.map((p, i) => {
        const b = mod(ming - i, 12);
        const opp = mod(b + 6, 12);
        return { ...p, idx: i, branch: BRANCHES[b], stem: STEMS[stemAt(b)], stars: at[b], minor: minor[b], borrowed: at[b].length ? null : at[opp], isBody: b === shen,
          hua: [...at[b], ...minor[b]].filter(s => hua[s]).map(s => ({ star: s, kind: hua[s] })) };
      });
      return { ju, juName: JU_NAME[ju], palaces, huaPalace: k => palaces.find(p => p.hua.some(h => h.kind === k)) };
    }

    // ===== Kekuatan Day Master & elemen penyeimbang =====
    const parentOf = el => Object.keys(SHENG_MAP).find(k => SHENG_MAP[k] === el);

    function analyseBazi(pillars, monthBranch, dayMaster) {
      const w = { Kayu: 0, Api: 0, Tanah: 0, Logam: 0, Air: 0 };
      pillars.forEach(p => {
        w[p.stem.element] += 1;
        const hs = p.branch.hidden, share = hs.length === 1 ? [1] : hs.length === 2 ? [0.7, 0.3] : [0.6, 0.25, 0.15];
        // Cabang bulan (月令) adalah penentu utama, maka diberi bobot ganda
        const k = p.branch === monthBranch && p.isMonth ? 2.2 : 1;
        hs.forEach((h, i) => { w[h] += share[i] * k; });
      });
      const total = Object.values(w).reduce((a, b) => a + b, 0);
      const pct = {};
      Object.keys(w).forEach(k => { pct[k] = w[k] / total; });
      const me = dayMaster.element, res = parentOf(me);
      const support = pct[me] + pct[res];
      const strength = support >= 0.55 ? 'kuat' : support <= 0.42 ? 'lembut' : 'seimbang';
      // Pilihan pertama kitab; bila elemennya sudah berlimpah, ambil pilihan berikutnya
      const picks = [...TIAOHOU[dayMaster.char].split(' ')[mod(monthBranch.id - 2, 12)]];
      const yongStem = picks.find(c => pct[stemOf(c).element] < 0.35) || picks[0];
      const yong = stemOf(yongStem).element, reason = yongStem === picks[0] ? 'utama' : 'lanjutan';
      const dominant = Object.entries(pct).sort((a, b) => b[1] - a[1])[0][0];
      return { weights: w, pct, support, strength, yong, yongStem, reason, dominant };
    }

    // ===== Guratan Kangxi (Unihan): radikal bentuk penuh + sisa guratan =====
    function getStrokeInfo(ch) {
      const v = STROKE_PACK.charCodeAt(ch.charCodeAt(0) - 0x4e00) - 48;
      let trad = ch;
      for (let i = 0; i < TRAD_PACK.length; i += 2) if (TRAD_PACK[i] === ch) { trad = TRAD_PACK[i + 1]; break; }
      return { char: ch, stroke: v > 0 ? v : 0, exact: v > 0, rule: trad !== ch ? `Dihitung dari ${trad}` : 'Guratan Kangxi' };
    }

    // ===== Tai Sui: semua hubungan cabang, berlaku untuk tahun mana pun =====
    const pairHit = (list, a, b) => list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    function taiSuiRelations(birth, cur) {
      const r = [];
      if (birth === cur) r.push('zhi');
      if (mod(birth + 6, 12) === cur) r.push('chong');
      if ((birth === cur && [4, 6, 9, 11].includes(cur)) || pairHit([[0, 3], [2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7]], birth, cur)) r.push('xing');
      if (pairHit([[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]], birth, cur)) r.push('hai');
      if (pairHit([[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]], birth, cur)) r.push('po');
      if (pairHit([[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]], birth, cur)) r.push('liuhe');
      if (birth !== cur && birth % 4 === cur % 4) r.push('sanhe');
      return r;
    }

    // Tahun berjalan mengikuti Imlek, bukan 1 Januari
    const BASE_YEAR = (() => { const t = new Date(); return solarToLunar(t.getFullYear(), t.getMonth() + 1, t.getDate()).year; })();
    const NEXT_YEAR = BASE_YEAR + 1;

    const STEMS = [
      { id: 0, char: '甲', pinyin: 'Jia', element: 'Kayu', polarity: 'Yang' },
      { id: 1, char: '乙', pinyin: 'Yi', element: 'Kayu', polarity: 'Yin' },
      { id: 2, char: '丙', pinyin: 'Bing', element: 'Api', polarity: 'Yang' },
      { id: 3, char: '丁', pinyin: 'Ding', element: 'Api', polarity: 'Yin' },
      { id: 4, char: '戊', pinyin: 'Wu', element: 'Tanah', polarity: 'Yang' },
      { id: 5, char: '己', pinyin: 'Ji', element: 'Tanah', polarity: 'Yin' },
      { id: 6, char: '庚', pinyin: 'Geng', element: 'Logam', polarity: 'Yang' },
      { id: 7, char: '辛', pinyin: 'Xin', element: 'Logam', polarity: 'Yin' },
      { id: 8, char: '壬', pinyin: 'Ren', element: 'Air', polarity: 'Yang' },
      { id: 9, char: '癸', pinyin: 'Gui', element: 'Air', polarity: 'Yin' }
    ];

    const BRANCHES = [
      { id: 0, char: '子', pinyin: 'Zi', animal: 'Tikus', element: 'Air', hidden: ['Air'] },
      { id: 1, char: '丑', pinyin: 'Chou', animal: 'Kerbau', element: 'Tanah', hidden: ['Tanah', 'Air', 'Logam'] },
      { id: 2, char: '寅', pinyin: 'Yin', animal: 'Macan', element: 'Kayu', hidden: ['Kayu', 'Api', 'Tanah'] },
      { id: 3, char: '卯', pinyin: 'Mao', animal: 'Kelinci', element: 'Kayu', hidden: ['Kayu'] },
      { id: 4, char: '辰', pinyin: 'Chen', animal: 'Naga', element: 'Tanah', hidden: ['Tanah', 'Kayu', 'Air'] },
      { id: 5, char: '巳', pinyin: 'Si', animal: 'Ular', element: 'Api', hidden: ['Api', 'Tanah', 'Logam'] },
      { id: 6, char: '午', pinyin: 'Wu', animal: 'Kuda', element: 'Api', hidden: ['Api', 'Tanah'] },
      { id: 7, char: '未', pinyin: 'Wei', animal: 'Kambing', element: 'Tanah', hidden: ['Tanah', 'Api', 'Kayu'] },
      { id: 8, char: '申', pinyin: 'Shen', animal: 'Monyet', element: 'Logam', hidden: ['Logam', 'Air', 'Tanah'] },
      { id: 9, char: '酉', pinyin: 'You', animal: 'Ayam', element: 'Logam', hidden: ['Logam'] },
      { id: 10, char: '戌', pinyin: 'Xu', animal: 'Anjing', element: 'Tanah', hidden: ['Tanah', 'Logam', 'Api'] },
      { id: 11, char: '亥', pinyin: 'Hai', animal: 'Babi', element: 'Air', hidden: ['Air', 'Kayu'] }
    ];

    const SHIO_PROFILES = {
      Tikus: { archetype: 'Strategis & Cepat Tanggap', coreNeed: 'Rasa aman atas sumber daya, ruang berpikir tenang, dan kepastian.', shadow: 'Cenderung menimbun kekhawatiran atau terlalu menghitung risiko saat terancam.', reparenting: 'Aku aman meski tidak semua hal bisa kuprediksi hari ini.' },
      Kerbau: { archetype: 'Penjaga yang Kokoh & Setia', coreNeed: 'Stabilitas, pengakuan atas kerja keras diam-diam, dan ritme yang konsisten.', shadow: 'Menjadi keras kepala atau memendam kelelahan demi terlihat kuat.', reparenting: 'Aku boleh beristirahat; nilaku tidak hanya berasal dari ketahananku.' },
      Macan: { archetype: 'Pelopor yang Berani & Otentik', coreNeed: 'Kebebasan berekspresi, ruang keberanian, dan rasa dihormati.', shadow: 'Reaktif atau mengambil beban terlalu besar saat merasa dikendalikan.', reparenting: 'Keberanianku juga tampak saat aku memilih tenang dan meminta bantuan.' },
      Kelinci: { archetype: 'Diplomat yang Lembut & Peka', coreNeed: 'Kedamaian emosional, lingkungan aman, dan hubungan yang harmonis.', shadow: 'Menghindari konflik penting demi menjaga suasana tetap tenang.', reparenting: 'Menyampaikan batas yang jujur tetap menjaga cinta dan ketenanganku.' },
      Naga: { archetype: 'Visioner yang Bermakna', coreNeed: 'Makna hidup besar, otonomi, dan kepercayaan pada potensinya.', shadow: 'Menuntut kesempurnaan berlebihan atau merasa kesepian di puncak ekspektasi.', reparenting: 'Aku cukup berharga bahkan di hari-hari yang sederhana.' },
      Ular: { archetype: 'Pengamat Dalam & Bijaksana', coreNeed: 'Privasi emosional, kedalaman makna, dan rasa percaya yang teruji.', shadow: 'Menarik diri terlalu jauh atau curiga sebelum mengonfirmasi fakta.', reparenting: 'Aku dapat membuka diri perlahan kepada orang yang konsisten.' },
      Kuda: { archetype: 'Penjelajah Berjiwa Merdeka', coreNeed: 'Kebebasan bergerak, antusiasme, dan ruang untuk bertumbuh.', shadow: 'Gelisah atau cepat meninggalkan komitmen saat merasa terkekang.', reparenting: 'Komitmen yang sehat bukan sangkar, melainkan landasan untuk terbang.' },
      Kambing: { archetype: 'Kreator yang Empatik', coreNeed: 'Kehangatan emosional, apresiasi tulus, dan keindahan di sekitar.', shadow: 'Terlalu menyerap emosi orang lain hingga lupa kebutuhannya sendiri.', reparenting: 'Menjaga hatiku sendiri membuat kebaikanku lebih lestari.' },
      Monyet: { archetype: 'Pemecah Masalah yang Cerdas', coreNeed: 'Stimulasi mental, keluwesan, dan ruang untuk berkreasi.', shadow: 'Menghindari rasa sedih dengan humor atau sibuk mengalihkan perhatian.', reparenting: 'Aku boleh hadir tenang bersama perasaanku tanpa harus segera memperbaikinya.' },
      Ayam: { archetype: 'Penata Detail & Jujur', coreNeed: 'Kejelasan aturan, apresiasi atas ketelitian, dan keteraturan.', shadow: 'Terlalu kritis pada diri sendiri maupun orang lain saat merasa cemas.', reparenting: 'Ketidaksempurnaan kecil tidak mengurangi kualitas niat dan usahaku.' },
      Anjing: { archetype: 'Pelindung yang Tulus & Adil', coreNeed: 'Kepercayaan, loyalitas timbal balik, dan rasa keadilan.', shadow: 'Cemas berlebihan memikirkan keselamatan orang yang disayangi.', reparenting: 'Aku tidak harus menanggung seluruh dunia di pundakku.' },
      Babi: { archetype: 'Pemberi yang Hangat & Murah Hati', coreNeed: 'Keharmonisan, kenyamanan fisik-batin, dan penerimaan tanpa syarat.', shadow: 'Sulit berkata tidak atau mencari pelarian kenyamanan saat kewalahan.', reparenting: 'Berkata tidak dengan lembut adalah bentuk rasa hormat pada diriku.' }
    };

    const ELEMENT_META = { Kayu: { color: 'bg-jade' }, Api: { color: 'bg-cinnabar' }, Tanah: { color: 'bg-gold' }, Logam: { color: 'bar-logam' }, Air: { color: 'bar-air' } };

    const TWELVE_PALACES = [
      { hanzi: '命宫', name: 'Ming Gong', theme: 'Diri & Karakter Inti' },
      { hanzi: '兄弟', name: 'Xiong Di', theme: 'Saudara & Rekan Dekat' },
      { hanzi: '夫妻', name: 'Fu Qi', theme: 'Pasangan & Kemitraan' },
      { hanzi: '子女', name: 'Zi Nv', theme: 'Anak & Kreativitas' },
      { hanzi: '财帛', name: 'Cai Bo', theme: 'Keuangan & Nilai Diri' },
      { hanzi: '疾厄', name: 'Ji E', theme: 'Kesehatan & Bawah Sadar' },
      { hanzi: '迁移', name: 'Qian Yi', theme: 'Citra Publik & Perjalanan' },
      { hanzi: '仆役', name: 'Pu Yi', theme: 'Pertemanan & Jaringan' },
      { hanzi: '官禄', name: 'Guan Lu', theme: 'Karier & Karya Hidup' },
      { hanzi: '田宅', name: 'Tian Zhai', theme: 'Rumah & Akar Rasa Aman' },
      { hanzi: '福德', name: 'Fu De', theme: 'Kebahagiaan Batin & Spiritualitas' },
      { hanzi: '父母', name: 'Fu Mu', theme: 'Orang Tua & Otoritas' }
    ];

    // 514 kabupaten/kota (Kepmendagri 300.2.2-2138 Tahun 2025; koordinat ibu kota dari cahyadsn/wilayah, lisensi MIT)
    // Format: nama|bujur|zona|ibu kota. Zona: B WIB, T WITA, I WIT, L Bali, P Kalimantan Barat & Tengah
    const KAB_KOTA = 'Aceh Selatan|97.17|B|Tapak Tuan;Aceh Tenggara|97.82|B|Kutacane;Aceh Timur|97.78|B|Idi Rayeuk;Aceh Tengah|96.85|B|Takengon;Aceh Barat|96.13|B|Meulaboh;Aceh Besar|95.61|B|Kota Jantho;Pidie|95.96|B|Sigli;Aceh Utara|97.3|B|Lhoksukon;Simeulue|96.38|B|Sinabang;Aceh Singkil|97.82|B;Bireuen|96.73|B;Aceh Barat Daya|96.85|B|Blangpidie;Gayo Lues|97.32|B|Blang Kejeren;Aceh Jaya|95.62|B|Calang;Nagan Raya|96.32|B|Suka Makmue;Aceh Tamiang|98.05|B|Karang Baru;Bener Meriah|96.86|B|Simpang Tiga Redelong;Pidie Jaya|96.24|B|Meureudu;Banda Aceh|95.32|B;Sabang|95.32|B;Lhokseumawe|97.15|B;Langsa|97.97|B;Subulussalam|97.99|B;Tapanuli Tengah|98.83|B|Pandan;Tapanuli Utara|98.96|B|Tarutung;Tapanuli Selatan|99.3|B|Sipirok;Nias|97.65|B|Gido;Langkat|98.45|B|Stabat;Karo|98.5|B|Kabanjahe;Deli Serdang|98.87|B|Lubuk Pakam;Simalungun|98.86|B|Raya;Asahan|99.61|B|Kisaran;Labuhanbatu|99.86|B|Rantau Prapat;Dairi|98.31|B|Sidikalang;Toba|99.05|B|Balige;Mandailing Natal|99.58|B|Panyabungan;Nias Selatan|97.78|B|Teluk Dalam;Pakpak Bharat|98.32|B|Salak;Humbang Hasundutan|98.79|B|Dolok Sanggul;Samosir|98.72|B|Pangururan;Serdang Bedagai|99.13|B|Sei Rampah;Batu Bara|99.42|B|Limapuluh;Padang Lawas Utara|99.62|B|Gunung Tua;Padang Lawas|99.78|B|Sibuhuan;Labuhanbatu Selatan|100.04|B|Pinang;Labuhanbatu Utara|99.66|B|Aek Kanopan;Nias Utara|97.38|B|Lotu;Nias Barat|97.5|B|Lahomi;Medan|98.67|B;Pematangsiantar|99.06|B;Sibolga|98.78|B;Tanjungbalai|99.77|B;Binjai|98.48|B;Tebing Tinggi|99.17|B;Padangsidimpuan|99.27|B;Gunungsitoli|97.61|B;Pesisir Selatan|100.58|B|Painan;Kabupaten Solok|100.62|B|Arosuka;Sijunjung|100.94|B|Muaro Sijunjung;Tanah Datar|100.62|B|Batusangkar;Padang Pariaman|100.31|B|Parit Malintang;Agam|100.03|B|Lubuk Basung;Lima Puluh Kota|100.66|B|Sarilamak;Pasaman|100.17|B|Lubuk Sikaping;Kepulauan Mentawai|99.58|B|Tuapejat;Dharmasraya|101.49|B|Pulau Punjung;Solok Selatan|101.24|B|Padang Aro;Pasaman Barat|99.83|B|Simpang Ampek;Padang|100.39|B;Solok|100.65|B;Sawahlunto|100.77|B;Padang Panjang|100.39|B|Padangpanjang;Bukittinggi|100.37|B;Payakumbuh|100.63|B;Pariaman|100.14|B;Kampar|101.02|B|Bangkinang;Indragiri Hulu|102.44|B|Rengat;Bengkalis|102.11|B;Indragiri Hilir|103.16|B|Tembilahan;Pelalawan|101.84|B|Pangkalan Kerinci;Rokan Hulu|100.31|B|Pasir Pengaraian;Rokan Hilir|100.82|B|Bagansiapiapi;Siak|102.02|B|Siak Sri Indrapura;Kuantan Singingi|101.54|B|Taluk Kuantan;Kepulauan Meranti|102.73|B|Selatpanjang;Pekanbaru|101.45|B;Dumai|101.39|B;Kerinci|101.39|B|Siulak;Merangin|102.27|B|Bangko;Sarolangun|102.75|B;Batanghari|103.27|B|Muara Bulian;Muaro Jambi|103.52|B|Sengeti;Tanjung Jabung Barat|103.46|B|Kuala Tungkal;Tanjung Jabung Timur|103.79|B|Muara Sabak;Bungo|102.12|B|Muara Bungo;Tebo|102.36|B|Muara Tebo;Jambi|103.61|B;Sungai Penuh|101.4|B|Sungaipenuh;Ogan Komering Ulu|104.2|B|Baturaja;Ogan Komering Ilir|104.82|B|Kayu Agung;Muara Enim|103.78|B;Lahat|103.55|B;Musi Rawas|103.01|B|Muara Beliti Baru;Musi Banyuasin|103.84|B|Sekayu;Banyuasin|104.41|B|Pangkalan Balai;Ogan Komering Ulu Timur|104.36|B;Ogan Komering Ulu Selatan|104.1|B|Muaradua;Ogan Ilir|104.65|B|Indralaya;Empat Lawang|103.1|B;Penukal Abab Lematang Ilir|103.88|B|Talang Ubi;Musi Rawas Utara|102.9|B|Rupit;Palembang|104.76|B;Pagar Alam|103.2|B;Lubuk Linggau|102.83|B|Lubuklinggau;Prabumulih|104.31|B|Kota Prabumulih;Bengkulu Selatan|102.9|B|Manna;Rejang Lebong|102.53|B|Curup;Bengkulu Utara|102.2|B|Arga Makmur;Kaur|103.35|B|Bintuhan;Seluma|102.56|B|Tais;Mukomuko|101.1|B;Lebong|102.18|B|Muara Aman;Kepahiang|102.56|B;Bengkulu Tengah|102.39|B|Karang Tinggi;Bengkulu|102.26|B;Lampung Selatan|105.59|B|Kalianda;Lampung Tengah|105.21|B|Gunung Sugih;Lampung Utara|104.89|B|Kotabumi;Lampung Barat|104.06|B|Liwa;Tulang Bawang|105.22|B|Menggala;Tanggamus|104.68|B|Kota Agung;Lampung Timur|105.53|B;Way Kanan|104.51|B|Blambangan Umpu;Pesawaran|105.07|B|Gedong Tataan;Pringsewu|105.01|B;Mesuji|105.43|B;Tulang Bawang Barat|105.12|B|Tulang Bawang Tengah;Pesisir Barat|103.93|B|Krui;Bandar Lampung|105.26|B;Metro|105.31|B;Bangka|106.1|B|Sungai Liat;Belitung|107.65|B|Tanjung Pandan;Bangka Selatan|106.51|B|Toboali;Bangka Tengah|106.42|B|Koba;Bangka Barat|105.2|B|Muntok;Belitung Timur|108.24|B|Manggar;Pangkal Pinang|106.12|B|Pangkalpinang;Bintan|104.5|B|Bandar Seri Bentan;Karimun|103.38|B|Tanjung Balai Karimun;Natuna|108.34|B|Ranai;Lingga|104.6|B|Daik;Kepulauan Anambas|106.25|B|Tarempa;Batam|104.06|B;Tanjung Pinang|104.44|B|Tanjungpinang;Kepulauan Seribu|106.61|B|Pulau Pramuka;Jakarta Pusat|106.82|B|Menteng;Jakarta Utara|106.89|B|Koja;Jakarta Barat|106.74|B|Kembangan;Jakarta Selatan|106.81|B|Kebayoran Baru;Jakarta Timur|106.94|B|Cakung;Kabupaten Bogor|106.82|B|Cibinong;Kabupaten Sukabumi|106.55|B|Palabuhanratu;Cianjur|107.14|B;Kabupaten Bandung|107.53|B|Soreang;Garut|107.89|B|Tarogong Kidul;Kabupaten Tasikmalaya|108.11|B|Singaparna;Ciamis|108.35|B;Kuningan|108.48|B;Kabupaten Cirebon|108.48|B|Sumber;Majalengka|108.23|B;Sumedang|107.92|B|Sumedang Utara;Indramayu|108.32|B;Subang|107.76|B;Purwakarta|107.44|B;Karawang|107.3|B|Karawang Barat;Kabupaten Bekasi|107.15|B|Cikarang Pusat;Bandung Barat|107.49|B|Ngamprah;Pangandaran|108.5|B;Bogor|106.79|B;Sukabumi|106.93|B;Bandung|107.61|B;Cirebon|108.56|B;Bekasi|106.99|B;Depok|106.82|B;Cimahi|107.56|B;Tasikmalaya|108.2|B;Banjar|108.56|B;Cilacap|109.01|B;Banyumas|109.23|B|Purwokerto;Purbalingga|109.36|B;Banjarnegara|109.7|B;Kebumen|109.65|B;Purworejo|110.01|B;Wonosobo|109.91|B;Kabupaten Magelang|110.22|B|Mungkid;Boyolali|110.61|B;Klaten|110.59|B;Sukoharjo|110.84|B;Wonogiri|110.93|B;Karanganyar|110.94|B;Sragen|111.02|B;Grobogan|110.92|B|Purwodadi;Blora|111.41|B;Rembang|111.34|B;Pati|111.04|B;Kudus|110.84|B;Jepara|110.67|B;Demak|110.64|B;Kabupaten Semarang|110.4|B|Ungaran;Temanggung|110.18|B;Kendal|110.2|B;Batang|109.73|B;Kabupaten Pekalongan|109.59|B|Kajen;Pemalang|109.38|B;Kabupaten Tegal|109.13|B|Slawi;Brebes|109.04|B;Magelang|110.22|B;Surakarta|110.83|B;Salatiga|110.5|B;Semarang|110.41|B;Pekalongan|109.66|B;Tegal|109.14|B;Kulon Progo|110.16|B|Wates;Bantul|110.33|B;Gunungkidul|110.6|B|Wonosari;Sleman|110.36|B;Yogyakarta|110.39|B;Pacitan|111.1|B;Ponorogo|111.46|B;Trenggalek|111.71|B;Tulungagung|111.9|B;Kabupaten Blitar|112.21|B|Kanigoro;Kabupaten Kediri|112.04|B|Ngasem;Kabupaten Malang|112.57|B|Kepanjen;Lumajang|113.22|B;Jember|113.7|B;Banyuwangi|114.37|B;Bondowoso|113.82|B;Situbondo|114|B;Kabupaten Probolinggo|113.42|B|Kraksaan;Kabupaten Pasuruan|112.91|B|Bangil;Sidoarjo|112.72|B;Kabupaten Mojokerto|112.43|B|Mojosari;Jombang|112.23|B;Nganjuk|111.9|B;Kabupaten Madiun|111.65|B|Caruban;Magetan|111.33|B;Ngawi|111.45|B;Bojonegoro|111.88|B;Tuban|112.07|B;Lamongan|112.42|B;Gresik|112.6|B;Bangkalan|112.74|B;Sampang|113.24|B;Pamekasan|113.47|B;Sumenep|113.86|B;Kediri|112.01|B;Blitar|112.16|B;Malang|112.63|B;Probolinggo|113.21|B;Pasuruan|112.91|B;Mojokerto|112.43|B;Madiun|111.52|B;Surabaya|112.75|B;Batu|112.51|B;Pandeglang|106.11|B;Lebak|106.25|B|Rangkasbitung;Kabupaten Tangerang|106.48|B|Tigaraksa;Kabupaten Serang|106.15|B|Ciruas;Tangerang|106.64|B;Cilegon|106.04|B;Serang|106.17|B;Tangerang Selatan|106.71|B;Jembrana|114.64|L|Negara;Tabanan|115.13|L;Badung|115.18|L|Mangupura;Gianyar|115.32|L;Klungkung|115.4|L|Semarapura;Bangli|115.35|L;Karangasem|115.61|L|Amlapura;Buleleng|115.09|L|Singaraja;Denpasar|115.22|L;Lombok Barat|116.14|T|Gerung;Lombok Tengah|116.27|T|Praya;Lombok Timur|116.53|T|Selong;Sumbawa|117.42|T|Sumbawa Besar;Dompu|118.46|T;Kabupaten Bima|118.67|T|Woha;Sumbawa Barat|116.85|T|Taliwang;Lombok Utara|116.16|T;Mataram|116.11|T;Bima|118.75|T;Kabupaten Kupang|123.86|T|Oelamasi;Timor Tengah Selatan|124.27|T|Soe;Timor Tengah Utara|124.48|T|Kefamenanu;Belu|124.87|T|Atambua;Alor|124.57|T|Kalabahi;Flores Timur|123|T|Larantuka;Sikka|122.21|T|Maumere;Ende|121.66|T;Ngada|120.97|T|Bajawa;Manggarai|120.46|T|Ruteng;Sumba Timur|120.26|T|Waingapu;Sumba Barat|119.39|T|Waikabubak;Lembata|123.46|T|Lewoleba;Rote Ndao|123.06|T|Baa;Manggarai Barat|119.89|T|Labuan Bajo;Nagekeo|121.28|T|Mbay;Sumba Tengah|119.6|T|Waibakul;Sumba Barat Daya|119.18|T|Tambolaka;Manggarai Timur|120.61|T|Borong;Sabu Raijua|121.88|T|Seba;Malaka|124.92|T|Betun;Kupang|123.62|T;Sambas|109.33|P;Mempawah|108.96|P;Sanggau|110.6|P;Ketapang|109.98|P;Sintang|111.5|P;Kapuas Hulu|112.93|P|Putussibau;Bengkayang|109.5|P;Landak|109.94|P|Ngabang;Sekadau|110.95|P;Melawi|111.76|P|Nanga Pinoh;Kayong Utara|109.95|P;Kubu Raya|109.4|P|Sungai Raya;Pontianak|109.34|P;Singkawang|108.98|P;Kotawaringin Barat|111.63|P|Pangkalan Bun;Kotawaringin Timur|112.94|P|Sampit;Kapuas|114.42|P|Kuala Kapuas;Barito Selatan|114.85|P|Buntok;Barito Utara|114.9|P|Muara Teweh;Katingan|113.4|P|Kasongan;Seruyan|112.54|P|Kuala Pembuang;Sukamara|111.18|P;Lamandau|111.43|P|Nanga Bulik;Gunung Mas|113.84|P|Kuala Kurun;Pulang Pisau|114.3|P;Murung Raya|114.57|P|Puruk Cahu;Barito Timur|115.17|P|Tamiang Layang;Palangkaraya|113.88|P|Palangka Raya;Tanah Laut|114.78|T|Pelaihari;Kotabaru|116.23|T;Kabupaten Banjar|114.85|T;Barito Kuala|114.77|T|Marabahan;Tapin|115.16|T|Rantau;Hulu Sungai Selatan|115.27|T|Kandangan;Hulu Sungai Tengah|115.38|T|Barabai;Hulu Sungai Utara|115.25|T|Amuntai;Tabalong|115.38|T;Tanah Bumbu|115.95|T|Batulicin;Balangan|115.47|T|Paringin;Banjarmasin|114.59|T;Banjarbaru|114.83|T;Paser|116.19|T|Tana Paser;Kutai Kartanegara|117|T|Tenggarong;Berau|117.51|T|Tanjung Redeb;Kutai Barat|115.7|T|Sendawar;Kutai Timur|117.61|T|Sangatta;Penajam Paser Utara|116.73|T;Mahakam Ulu|115.27|T|Ujoh Bilang;Balikpapan|116.83|T;Samarinda|117.15|T;Bontang|117.44|T;Bulungan|117.4|T|Tanjung Selor;Malinau|116.62|T;Nunukan|117.72|T;Tana Tidung|116.9|T|Tideng Pale;Tarakan|117.6|T;Bolaang Mongondow|124.02|T|Lolak;Minahasa|124.91|T|Tondano;Kepulauan Sangihe|125.5|T|Tahuna;Kepulauan Talaud|126.68|T|Melonguane;Minahasa Selatan|124.6|T|Amurang;Minahasa Utara|124.97|T|Airmadidi;Minahasa Tenggara|124.8|T|Ratahan;Bolaang Mongondow Utara|123.26|T|Boroko;Kepulauan Siau Tagulandang Biaro|125.36|T|Ondong Siau;Bolaang Mongondow Timur|124.61|T|Tutuyan;Bolaang Mongondow Selatan|124.05|T|Molibagu;Manado|124.85|T;Bitung|125.18|T;Tomohon|124.83|T;Kotamobagu|124.31|T;Banggai|122.79|T|Luwuk;Poso|120.75|T;Donggala|119.75|T|Banawa;Toli-Toli|120.8|T|Tolitoli;Buol|121.41|T;Morowali|121.93|T|Bungku;Banggai Kepulauan|123.3|T|Salakan;Parigi Moutong|120.16|T;Tojo Una Una|121.59|T|Ampana;Sigi|119.95|T|Sigi Biromaru;Banggai Laut|123.5|T;Morowali Utara|121.34|T|Kolonodale;Palu|119.89|T;Kepulauan Selayar|120.47|T|Benteng;Bulukumba|120.19|T;Bantaeng|119.97|T;Jeneponto|119.75|T|Bontosunggu;Takalar|119.44|T|Pattallassang;Gowa|119.45|T|Sungguminasa;Sinjai|120.24|T|Balangnipa;Bone|120.31|T|Watampone;Maros|119.57|T|Turikale;Pangkajene dan Kepulauan|119.56|T;Barru|119.62|T;Soppeng|119.9|T|Watansoppeng;Wajo|120.03|T|Sengkang;Sidenreng Rappang|119.77|T|Pangkajene Sidenreng;Pinrang|119.65|T;Enrekang|119.77|T;Luwu|120.37|T|Belopa;Tana Toraja|119.86|T|Makale;Luwu Utara|120.35|T|Masamba;Luwu Timur|121.12|T|Malili;Toraja Utara|119.89|T|Rantepao;Makassar|119.41|T;Parepare|119.63|T;Palopo|120.2|T;Kolaka|121.62|T;Konawe|122.04|T|Unaaha;Muna|122.72|T|Raha;Buton|122.84|T|Pasarwajo;Konawe Selatan|122.28|T|Andolo;Bombana|122.01|T|Rumbia;Wakatobi|123.54|T|Wangi-Wangi;Kolaka Utara|120.89|T|Lasusua;Konawe Utara|122.11|T|Wanggudu;Buton Utara|122.98|T|Buranga;Kolaka Timur|121.86|T|Tirawuta;Konawe Kepulauan|122.99|T|Langara;Muna Barat|122.49|T|Sawerigadi;Buton Tengah|122.53|T|Labungkari;Buton Selatan|122.6|T|Batauga;Kendari|122.51|T;Bau Bau|122.58|T|Bau-Bau;Kabupaten Gorontalo|122.98|T|Limboto;Boalemo|122.35|T|Tilamuta;Bone Bolango|123.14|T|Suwawa;Pohuwato|121.72|T|Marisa;Gorontalo Utara|122.87|T|Kwandang;Gorontalo|123.06|T;Pasangkayu|119.38|T;Mamuju|118.88|T;Mamasa|119.36|T;Polewali Mandar|119.31|T;Majene|118.96|T|Banggae;Mamuju Tengah|119.3|T|Tobadak;Maluku Tengah|128.95|I|Masohi;Maluku Tenggara|132.72|I|Langgur;Kepulauan Tanimbar|131.31|I;Buru|127.1|I|Namlea;Seram Bagian Timur|130.49|I|Bula;Seram Bagian Barat|128.23|I|Piru;Kepulauan Aru|134.21|I|Dobo;Maluku Barat Daya|127.8|I|Tiakur;Buru Selatan|126.73|I|Namrole;Ambon|128.18|I;Tual|132.75|I;Halmahera Barat|127.48|I|Jailolo;Halmahera Tengah|127.87|I|Weda;Halmahera Utara|127.99|I|Tobelo;Halmahera Selatan|127.5|I|Labuha;Kepulauan Sula|125.96|I|Sanana;Halmahera Timur|128.28|I|Maba;Pulau Morotai|128.28|I|Daruba;Pulau Taliabu|124.39|I|Bobong;Ternate|127.39|I;Tidore Kepulauan|127.45|I;Kabupaten Jayapura|140.48|I|Sentani;Kepulauan Yapen|136.24|I|Serui;Biak Numfor|136.09|I;Sarmi|138.74|I;Keerom|140.77|I|Waris;Waropen|136.38|I|Botawa;Supiori|135.73|I|Sorendiweri;Mamberamo Raya|138.05|I|Burmeso;Jayapura|140.69|I;Manokwari|134.04|I;Fak Fak|132.29|I|Fakfak;Teluk Bintuni|133.73|I;Teluk Wondama|134.54|I|Rasiei;Kaimana|133.74|I;Manokwari Selatan|134.17|I|Ransiki;Pegunungan Arfak|133.92|I|Anggi;Merauke|140.41|I;Boven Digoel|140.32|I|Tanah Merah;Mappi|139.32|I|Kepi;Asmat|138.14|I|Agats;Nabire|135.5|I;Puncak Jaya|137.99|I|Mulia;Paniai|136.42|I|Enarotali;Mimika|136.85|I|Timika;Puncak|137.64|I|Ilaga;Dogiyai|136.04|I|Kigamani;Intan Jaya|137.04|I|Sugapa;Deiyai|136.3|I|Tigi;Jayawijaya|138.94|I|Wamena;Pegunungan Bintang|140.64|I|Oksibil;Yahukimo|139.52|I|Sumohai;Tolikara|138.47|I|Karubaga;Mamberamo Tengah|139.06|I|Kobakma;Yalimo|139.38|I|Elelim;Lanny Jaya|138.45|I|Tiom;Nduga|138.24|I|Kenyam;Kabupaten Sorong|131.37|I|Aimas;Sorong Selatan|132.09|I|Teminabuan;Raja Ampat|130.83|I|Waisai;Tambrauw|132.09|I|Fef;Maybrat|132.5|I|Kumurkek;Sorong|131.29|I';
    // Provinsi sesuai urutan KAB_KOTA: nama|jumlah kabupaten/kota
    const PROV_URUT = 'Aceh|23;Sumatera Utara|33;Sumatera Barat|19;Riau|12;Jambi|11;Sumatera Selatan|17;Bengkulu|10;Lampung|15;Kepulauan Bangka Belitung|7;Kepulauan Riau|7;DKI Jakarta|6;Jawa Barat|27;Jawa Tengah|35;DI Yogyakarta|5;Jawa Timur|38;Banten|8;Bali|9;Nusa Tenggara Barat|10;Nusa Tenggara Timur|22;Kalimantan Barat|14;Kalimantan Tengah|14;Kalimantan Selatan|13;Kalimantan Timur|10;Kalimantan Utara|5;Sulawesi Utara|15;Sulawesi Tengah|13;Sulawesi Selatan|24;Sulawesi Tenggara|17;Gorontalo|6;Sulawesi Barat|6;Maluku|11;Maluku Utara|10;Papua|9;Papua Barat|7;Papua Selatan|4;Papua Tengah|8;Papua Pegunungan|8;Papua Barat Daya|6'.split(';').flatMap(x => { const [n, j] = x.split('|'); return Array(+j).fill(n); });
    const LUAR_NEGERI = 'Singapura|103.82|Asia/Singapore|UTC+8;Kuala Lumpur|101.69|Asia/Kuala_Lumpur|UTC+8;Penang|100.33|Asia/Kuala_Lumpur|UTC+8;Johor Bahru|103.74|Asia/Kuala_Lumpur|UTC+8;Bangkok|100.5|Asia/Bangkok|UTC+7;Dili|125.57|Asia/Dili|UTC+9;Taipei|121.56|Asia/Taipei|UTC+8;Hong Kong|114.17|Asia/Hong_Kong|UTC+8;Beijing|116.4|Asia/Shanghai|UTC+8;Shanghai|121.47|Asia/Shanghai|UTC+8;Guangzhou|113.26|Asia/Shanghai|UTC+8;Tokyo|139.69|Asia/Tokyo|UTC+9;Seoul|126.98|Asia/Seoul|UTC+9;Sydney|151.21|Australia/Sydney|UTC+10;Melbourne|144.96|Australia/Melbourne|UTC+10;Perth|115.86|Australia/Perth|UTC+8;Amsterdam|4.9|Europe/Amsterdam|UTC+1;London|-0.13|Europe/London|UTC+0';
    const ZONA = { B: ['WIB (UTC+7)', 'Asia/Jakarta'], T: ['WITA (UTC+8)', 'Asia/Makassar'], I: ['WIT (UTC+9)', 'Asia/Jayapura'], L: ['WITA (UTC+8)', 'Asia/Makassar'], P: ['WIB (UTC+7)', 'Asia/Pontianak'] };
    const cityKey = t => (t || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/^\s*(kab\.?|kabupaten)\s+/, 'kabupaten ').replace(/^\s*kota\s+(adm(inistrasi|\.)?\s+)?/, '').replace(/^d\.?k\.?i\.?\s+/, '').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
    const CITY_LOOKUP = {}, CITY_NAMES = [];
    KAB_KOTA.split(';').forEach((r, i) => {
      const [label, lon, z, ibu] = r.split('|'), c = { label, tz: ZONA[z][0], lon: +lon, z, prov: PROV_URUT[i] };
      CITY_LOOKUP[cityKey(label)] = c; CITY_NAMES.push(label);
      if (ibu) { CITY_NAMES.push(`${ibu} (${label})`); c.ibu = ibu; }
    });
    // Nama ibu kota kabupaten dan sebutan sehari-hari ikut dikenali
    KAB_KOTA.split(';').forEach(r => { const [label, , , ibu] = r.split('|'); if (ibu && !CITY_LOOKUP[cityKey(ibu)]) CITY_LOOKUP[cityKey(ibu)] = { ...CITY_LOOKUP[cityKey(label)], label: ibu }; });
    LUAR_NEGERI.split(';').forEach(r => { const [label, lon, zone, tz] = r.split('|'); CITY_LOOKUP[cityKey(label)] = { label, tz, lon: +lon, zone, prov: 'Luar negeri' }; CITY_NAMES.push(label); });
    Object.entries({ jakarta: 'jakarta pusat', solo: 'surakarta', jogja: 'yogyakarta', yogya: 'yogyakarta', 'ujung pandang': 'makassar', singapore: 'singapura', tangsel: 'tangerang selatan', siantar: 'pematang siantar', jaksel: 'jakarta selatan', jakbar: 'jakarta barat', jakut: 'jakarta utara', jaktim: 'jakarta timur', jakpus: 'jakarta pusat' }).forEach(([a, b]) => { const c = CITY_LOOKUP[b] || CITY_LOOKUP[b.replace(' ', '')]; if (c && !CITY_LOOKUP[a]) CITY_LOOKUP[a] = c; });
    const CITY_TIGHT = {};
    Object.keys(CITY_LOOKUP).forEach(k => { CITY_TIGHT[k.replace(/ /g, '')] = CITY_LOOKUP[k]; });
    const PROVINSI = [['T', 115.2, /bali/], ['T', 118, /ntb|ntt|nusa tenggara|lombok|sumbawa|flores|sumba/], ['P', 111, /kal(imantan )?(bar|teng)/], ['T', 116, /kalimantan|kal(sel|tim|tara)/], ['T', 121, /sulawesi|sul(ut|teng|sel|tra|bar)|gorontalo/], ['I', 128, /maluku|ambon|ternate/], ['I', 137, /papua|irian/], ['B', 101, /aceh|sumatera|sumatra|sum(ut|bar|sel)|riau|jambi|bengkulu|lampung|bangka|belitung/]];

    const SHULI_TABLE = {
      1: ['Sangat Baik', 'Awal baru, kemandirian, dan daya pelopor yang kuat.'],
      2: ['Perlu Penyeimbang', 'Cenderung terbelah fokus; butuh pegangan dan dukungan stabil.'],
      3: ['Sangat Baik', 'Harmoni, optimisme, dan kemudahan membangun dukungan.'],
      4: ['Perlu Penyeimbang', 'Ujian keteguhan; penting menjaga kejelasan tujuan.'],
      5: ['Sangat Baik', 'Keseimbangan batin, kesejahteraan, dan ketahanan.'],
      6: ['Sangat Baik', 'Kedamaian, stabilitas keluarga, dan rezeki bertahap.'],
      7: ['Baik', 'Tegas, berprinsip, dan fokus mencapai tujuan.'],
      8: ['Baik', 'Ketekunan yang berbuah pada kematangan karier.'],
      9: ['Perlu Penyeimbang', 'Ambisi tinggi; hindari keputusan emosional dan tergesa.'],
      10: ['Perlu Penyeimbang', 'Saat tepat menata ulang ekspektasi dan menyederhanakan langkah.'],
      11: ['Sangat Baik', 'Pemulihan bertahap, ketulusan, dan akar yang kokoh.'],
      12: ['Perlu Penyeimbang', 'Rentan lelah batin; utamakan ketenangan dan batasan sehat.'],
      13: ['Sangat Baik', 'Kecerdasan kreatif dan karisma komunikasi.'],
      14: ['Perlu Penyeimbang', 'Dinamika relasi cukup tinggi; butuh komunikasi yang jujur.'],
      15: ['Sangat Baik', 'Keberuntungan sosial dan kepemimpinan yang tenang.'],
      16: ['Sangat Baik', 'Daya tarik wibawa dan dukungan dari mentor/lingkungan.'],
      17: ['Baik', 'Determinasi kuat; perlu kelembutan dalam relasi.'],
      18: ['Baik', 'Keteguhan hati dan kemampuan menyelesaikan proyek besar.'],
      19: ['Perlu Penyeimbang', 'Cerdas namun rentan hambatan tak terduga; siapkan rencana cadangan.'],
      20: ['Perlu Penyeimbang', 'Fluktuasi energi; fokus pada penyelesaian satu hal dahulu.'],
      21: ['Sangat Baik', 'Kepemimpinan mandiri dan visi yang jelas.'],
      22: ['Perlu Penyeimbang', 'Kepekaan tinggi; butuh lingkungan suportif untuk berkembang.'],
      23: ['Sangat Baik', 'Energi ekspansi tinggi; jaga kerendahan hati.'],
      24: ['Sangat Baik', 'Kemakmuran bertahap dari ketekunan dan kejujuran.'],
      25: ['Baik', 'Ketajaman analisis; baik di bidang keahlian spesifik.'],
      26: ['Netral', 'Dinamika besar dan heroik; penting menjaga keseimbangan risiko.'],
      27: ['Netral', 'Pendirian kuat; perlu melatih kompromi dalam kerja tim.'],
      28: ['Perlu Penyeimbang', 'Perubahan mendadak; jaga fleksibilitas dan komunikasi keluarga.'],
      29: ['Baik', 'Ambisi besar dan wibawa; seimbangkan dengan istirahat.'],
      30: ['Netral', 'Potensi naik-turun; konsistensi adalah kunci stabilitas.'],
      31: ['Sangat Baik', 'Harmoni antara akal, emosi, dan kepemimpinan.'],
      32: ['Sangat Baik', 'Peluang baik sering hadir melalui jaringan sosial.'],
      33: ['Baik', 'Daya cipta dan pengaruh publik yang menonjol.'],
      34: ['Perlu Penyeimbang', 'Ujian kesabaran; hindari konflik yang tidak perlu.'],
      35: ['Sangat Baik', 'Ketenangan elegan, cocok untuk karya kreatif & edukasi.'],
      36: ['Netral', 'Energi pelindung dan kepedulian sosial tinggi; jaga diri sendiri.'],
      37: ['Baik', 'Kepercayaan diri yang terukur dan dihormati.'],
      38: ['Baik', 'Keahlian teknis, seni, dan ketekunan mendalam.'],
      39: ['Baik', 'Potensi pertumbuhan besar bila dibarengi kesabaran.'],
      40: ['Netral', 'Cerdas dan strategis; hindari keraguan berlebihan.'],
      41: ['Sangat Baik', 'Reputasi baik, kebijaksanaan, dan pencapaian jangka panjang.'],
      42: ['Netral', 'Serba bisa; fokus pada satu prioritas agar tidak tersebar.'],
      43: ['Netral', 'Tampak kuat di luar namun butuh ketenangan batin di dalam.'],
      44: ['Perlu Penyeimbang', 'Beban pikiran berat; utamakan pola istirahat teratur.'],
      45: ['Sangat Baik', 'Kelancaran setelah ketekunan dan visi jangka panjang.'],
      46: ['Perlu Penyeimbang', 'Fluktuasi situasi; penting membangun fondasi keuangan aman.'],
      47: ['Sangat Baik', 'Berkah usaha, dukungan tulus, dan hasil yang mekar bertahap.'],
      48: ['Sangat Baik', 'Kebijaksanaan penasihat dan ketenangan dalam memimpin.'],
      49: ['Netral', 'Transformasi siklus; adaptasi cepat membawa kebaikan.'],
      50: ['Netral', 'Keberhasilan dan ujian berjalan seiring; tetap rendah hati.'],
      51: ['Netral', 'Awal kuat lalu perlu pemeliharaan konsistensi.'],
      52: ['Sangat Baik', 'Pandangan jauh ke depan dan kemampuan membaca peluang.'],
      53: ['Netral', 'Keseimbangan antara usaha keras dan penerimaan hasil.'],
      54: ['Perlu Penyeimbang', 'Hindari memikul beban orang lain secara berlebihan.'],
      55: ['Netral', 'Kontras antara luar dan dalam; jaga kejujuran diri.'],
      56: ['Perlu Penyeimbang', 'Perlu disiplin dan ketelitian agar rencana tidak bocor.'],
      57: ['Baik', 'Ketahanan bangkit kembali setelah menghadapi tantangan.'],
      58: ['Baik', 'Ketenangan matang dan hasil baik di paruh waktu berikutnya.'],
      59: ['Perlu Penyeimbang', 'Perlu kejelasan arah dan dukungan mentor terpercaya.'],
      60: ['Perlu Penyeimbang', 'Hindari keputusan finansial terburu-buru; utamakan kehati-hatian.'],
      61: ['Sangat Baik', 'Reputasi dan kemakmuran; tetap jaga kesederhanaan.'],
      62: ['Perlu Penyeimbang', 'Rentan goyah saat tertekan; perkuat kebiasaan dasar.'],
      63: ['Sangat Baik', 'Stabilitas hangat, ketenangan batin, dan keharmonisan.'],
      64: ['Perlu Penyeimbang', 'Evaluasi ulang komitmen lama yang menguras energi.'],
      65: ['Sangat Baik', 'Kesejahteraan jangka panjang dan kearifan yang meneduhkan.'],
      66: ['Perlu Penyeimbang', 'Perlu kesabaran ekstra dan kejelasan batas relasi.'],
      67: ['Sangat Baik', 'Jalan yang terbuka lebar berkat ketulusan dan kerja sama.'],
      68: ['Sangat Baik', 'Perencanaan matang yang membawa hasil kokoh.'],
      69: ['Perlu Penyeimbang', 'Waspadai kegelisahan; fokus pada satu langkah nyata.'],
      70: ['Perlu Penyeimbang', 'Perlu dukungan komunitas agar tidak merasa berjalan sendiri.'],
      71: ['Netral', 'Kelebihan tekad; seimbangkan ambisi dengan rasa syukur.'],
      72: ['Netral', 'Keteguhan sederhana; hindari rasa cemas berlebihan.'],
      73: ['Baik', 'Ketenangan alami dan kemampuan menjaga keharmonisan.'],
      74: ['Perlu Penyeimbang', 'Fokus membenahi fondasi sebelum memulai hal besar.'],
      75: ['Netral', 'Stabil bila menjaga ritme dan tidak memaksakan ekspansi.'],
      76: ['Perlu Penyeimbang', 'Rawan kelelahan; beri ruang pemulihan rutin.'],
      77: ['Netral', 'Tantangan awal yang melatih kedewasaan dan ketangguhan.'],
      78: ['Netral', 'Keseimbangan antara memberi dan menjaga batas diri.'],
      79: ['Perlu Penyeimbang', 'Jaga kesederhanaan dan hindari ekspektasi tidak realistis.'],
      80: ['Netral', 'Akhir siklus dan awal baru; bagus untuk refleksi dan pelepasan.'],
      81: ['Sangat Baik', 'Kembali ke kesatuan awal; potensi pembaruan yang sangat kuat.']
    };

    const SI_HUA_YEAR = {
      0: { lu: 'Lian Zhen (廉贞)', quan: 'Po Jun (破军)', ke: 'Wu Qu (武曲)', ji: 'Tai Yang (太阳)' },
      1: { lu: 'Tian Ji (天机)', quan: 'Tian Liang (天梁)', ke: 'Zi Wei (紫微)', ji: 'Tai Yin (太阴)' },
      2: { lu: 'Tian Tong (天同)', quan: 'Tian Ji (天机)', ke: 'Wen Chang (文昌)', ji: 'Lian Zhen (廉贞)' },
      3: { lu: 'Tai Yin (太阴)', quan: 'Tian Tong (天同)', ke: 'Tian Ji (天机)', ji: 'Ju Men (巨门)' },
      4: { lu: 'Tan Lang (贪狼)', quan: 'Tai Yin (太阴)', ke: 'You Bi (右弼)', ji: 'Tian Ji (天机)' },
      5: { lu: 'Wu Qu (武曲)', quan: 'Tan Lang (贪狼)', ke: 'Tian Liang (天梁)', ji: 'Wen Qu (文曲)' },
      6: { lu: 'Tai Yang (太阳)', quan: 'Wu Qu (武曲)', ke: 'Tai Yin (太阴)', ji: 'Tian Tong (天同)' },
      7: { lu: 'Ju Men (巨门)', quan: 'Tai Yang (太阳)', ke: 'Wen Qu (文曲)', ji: 'Wen Chang (文昌)' },
      8: { lu: 'Tian Liang (天梁)', quan: 'Zi Wei (紫微)', ke: 'Zuo Fu (左辅)', ji: 'Wu Qu (武曲)' },
      9: { lu: 'Po Jun (破军)', quan: 'Ju Men (巨门)', ke: 'Tai Yin (太阴)', ji: 'Tan Lang (贪狼)' }
    };

    const COMPOUND_SURNAMES = ['歐陽', '欧阳', '司馬', '司马', '上官', '皇甫', '諸葛', '诸葛', '東方', '东方', '夏侯', '尉遲', '尉迟'];
    const SHENG_MAP = { Kayu: 'Api', Api: 'Tanah', Tanah: 'Logam', Logam: 'Air', Air: 'Kayu' };
    const KE_MAP = { Kayu: 'Tanah', Tanah: 'Air', Air: 'Api', Api: 'Logam', Logam: 'Kayu' };

    // ===== Tafsir: 10 Day Master (citra dari Di Tian Sui, dibaca ulang secara reflektif) =====
    const DAY_MASTER = {
      '甲': { nama: 'Pohon Besar', inti: 'Kamu tumbuh lurus ke atas. Saat orang lain goyah, kamu sering jadi tempat mereka bersandar, bahkan ketika tidak ada yang memintanya.', sembunyi: 'Yang jarang kamu ceritakan: berdiri tegak itu melelahkan. Kamu lebih mudah berkata "aku bisa" daripada "tolong temani aku".', butuh: 'ruang untuk bertumbuh tanpa terus dibanding-bandingkan', kekuatan: 'keteguhan dan niat yang lurus', kalimat: 'Aku tetap pohon yang kokoh, juga saat aku bersandar sebentar.', tanya: 'Siapa yang boleh melihatmu lelah, tanpa kamu harus merasa bersalah?' },
      '乙': { nama: 'Tanaman Merambat', inti: 'Kamu lentur, bukan lemah. Kamu menemukan celah cahaya di tempat yang orang lain anggap buntu.', sembunyi: 'Yang jarang kamu ceritakan: karena pandai menyesuaikan diri, kadang kamu lupa bentuk aslimu sendiri. Orang mengira kamu baik-baik saja karena kamu selalu bisa menyesuaikan.', butuh: 'penopang yang tidak menuntutmu berubah bentuk', kekuatan: 'kelenturan dan kepekaan membaca suasana', kalimat: 'Aku boleh lembut dan tetap punya arah.', tanya: 'Bagian mana dari dirimu yang terlalu sering kamu sesuaikan demi orang lain?' },
      '丙': { nama: 'Matahari', inti: 'Kehadiranmu terasa. Kamu menghangatkan ruangan, memberi semangat, dan sulit pura-pura tidak peduli.', sembunyi: 'Yang jarang kamu ceritakan: orang terbiasa dengan terangmu, jadi saat kamu redup, tidak semua orang sadar. Kamu sering memberi hangat yang diam-diam juga kamu butuhkan.', butuh: 'orang yang tetap tinggal ketika kamu tidak sedang bersinar', kekuatan: 'kehangatan dan ketulusan yang terbuka', kalimat: 'Matahari pun terbenam, dan itu bukan kegagalan.', tanya: 'Siapa yang menanyakan kabarmu, bukan hanya menikmati hangatmu?' },
      '丁': { nama: 'Nyala Lilin', inti: 'Kamu tidak perlu ramai untuk berarti. Perhatianmu kecil, tepat, dan sering datang saat orang paling membutuhkannya.', sembunyi: 'Yang jarang kamu ceritakan: kamu merasakan perubahan nada bicara sekecil apa pun, lalu memikirkannya sendirian sampai malam.', butuh: 'ketenangan dan orang yang ucapannya sejalan dengan sikapnya', kekuatan: 'kepekaan dan kesetiaan yang tenang', kalimat: 'Aku tidak harus membakar habis diriku untuk menerangi orang lain.', tanya: 'Kekhawatiran mana yang selama ini hanya kamu simpan sendiri?' },
      '戊': { nama: 'Gunung', inti: 'Kamu menenangkan karena bisa diandalkan. Janjimu berat, dan karena itu orang percaya.', sembunyi: 'Yang jarang kamu ceritakan: di balik diam itu ada banyak yang bergerak. Kamu menahan karena takut ceritamu menjadi beban bagi orang lain.', butuh: 'waktu, kepercayaan, dan ajakan bicara yang tidak memaksa', kekuatan: 'kestabilan dan kesabaran', kalimat: 'Aku tidak harus menampung semuanya untuk tetap berharga.', tanya: 'Beban siapa yang sedang kamu pikul, padahal bukan milikmu?' },
      '己': { nama: 'Tanah Kebun', inti: 'Kamu merawat. Banyak hal tumbuh karena kamu mengingat detail kecil yang dilupakan orang lain.', sembunyi: 'Yang jarang kamu ceritakan: kadang kamu bertanya-tanya, apakah mereka akan tetap mencari kalau kamu berhenti memberi.', butuh: 'diakui, dan dirawat balik tanpa harus meminta', kekuatan: 'ketelatenan dan kemampuan menumbuhkan', kalimat: 'Kebun yang subur pun perlu masa jeda.', tanya: 'Kapan terakhir kali kamu menerima bantuan tanpa buru-buru membalasnya?' },
      '庚': { nama: 'Logam Tempa', inti: 'Kamu tegas dan setia pada yang benar. Tekanan tidak menghancurkanmu; ia membuatmu semakin tajam.', sembunyi: 'Yang jarang kamu ceritakan: kamu juga bisa terluka. Hanya saja lukamu lebih sering keluar sebagai sikap keras atau diam yang panjang.', butuh: 'kejujuran, rasa hormat, dan tantangan yang layak', kekuatan: 'keberanian mengambil keputusan', kalimat: 'Aku bisa melunak tanpa kehilangan kekuatanku.', tanya: 'Kata lembut apa yang ingin kamu ucapkan, tetapi terasa canggung?' },
      '辛': { nama: 'Permata', inti: 'Kamu punya rasa akan kualitas. Kamu melihat yang kurang rapi, kurang jujur, atau kurang tulus sebelum orang lain menyadarinya.', sembunyi: 'Yang jarang kamu ceritakan: standar yang kamu pakai untuk dirimu jauh lebih kejam daripada yang kamu pakai untuk orang lain. Satu komentar kecil bisa tinggal lama.', butuh: 'dihargai dengan halus dan diberi ruang untuk tidak sempurna', kekuatan: 'kejernihan dan ketelitian', kalimat: 'Aku berharga sebelum aku sempurna.', tanya: 'Kalau sahabatmu membuat kesalahan yang sama, apa yang akan kamu katakan kepadanya?' },
      '壬': { nama: 'Samudra', inti: 'Pikiranmu luas dan selalu bergerak. Kamu melihat kemungkinan yang belum terpikir oleh orang lain.', sembunyi: 'Yang jarang kamu ceritakan: di permukaan kamu tampak santai, tetapi arus di dalam bisa sangat deras. Kadang kamu pergi lebih dulu supaya tidak sempat ditinggalkan.', butuh: 'kebebasan, sekaligus satu tempat untuk pulang', kekuatan: 'keluasan pandangan dan daya bangkit', kalimat: 'Aku boleh berlabuh tanpa kehilangan kebebasanku.', tanya: 'Di mana, atau bersama siapa, kamu benar-benar merasa pulang?' },
      '癸': { nama: 'Hujan Lembut', inti: 'Kamu meresap pelan dan dalam. Kamu memahami orang lewat hal-hal yang tidak mereka ucapkan.', sembunyi: 'Yang jarang kamu ceritakan: kamu sering menyerap perasaan orang lain, lalu bingung mana yang milikmu dan mana yang bukan.', butuh: 'waktu hening dan batas yang dihormati', kekuatan: 'empati dan intuisi yang halus', kalimat: 'Tidak semua yang kurasakan harus kutanggung.', tanya: 'Perasaan mana yang hari ini sebenarnya bukan milikmu?' }
    };

    const STRENGTH_TEXT = {
      kuat: { label: 'Energi diri kuat', teks: 'Tenaga batinmu besar. Kamu cenderung bergerak dengan keyakinanmu sendiri. Yang menolongmu bukan dorongan tambahan, melainkan tempat menyalurkannya: berkarya, berbagi, atau melepas sedikit kendali.' },
      seimbang: { label: 'Energi diri seimbang', teks: 'Dorongan dan tuntutan di sekitarmu kurang lebih setara. Kamu bisa menyesuaikan diri dengan banyak keadaan, asal ritmemu tidak terus-menerus diganggu.' },
      lembut: { label: 'Energi diri lembut', teks: 'Dalam bagan ini, tuntutan dari luar lebih besar daripada dukungan untukmu. Itu bukan berarti kamu lemah. Artinya kamu lebih cepat terkuras, dan istirahat serta orang yang mendukung adalah kebutuhan, bukan kemanjaan.' }
    };

    const LANGKAH_KECIL = {
      Kayu: 'Pilih satu hal yang ingin kamu tumbuhkan, lalu kerjakan sepuluh menit saja hari ini.',
      Api: 'Hubungi satu orang yang membuatmu merasa hangat. Tidak perlu alasan.',
      Tanah: 'Rapikan satu sudut kecil dan makanlah dengan tenang. Mulai dari yang bisa kamu pijak.',
      Logam: 'Katakan satu "tidak" yang jujur, atau lepaskan satu hal yang sudah selesai masanya.',
      Air: 'Beri dirimu lima belas menit hening tanpa layar, lalu tulis apa yang muncul.'
    };

    // ===== 14 bintang utama Zi Wei =====
    const STAR_TEXT = {
      '紫微': { id: 'Zi Wei', arti: 'Kaisar', ming: 'Ada martabat yang kamu jaga. Kamu ingin hidupmu berarti, dan orang sering menunggumu memimpin.', diam: 'kesepian ketika semua orang mengira kamu selalu tahu jawabannya', gaya: 'rasa tanggung jawab dan keinginan untuk dihormati' },
      '天机': { id: 'Tian Ji', arti: 'Perancang', ming: 'Pikiranmu cepat dan jarang benar-benar berhenti. Kamu melihat pola, menyusun rencana, lalu menyusun cadangannya.', diam: 'lelah karena terus memikirkan segala kemungkinan', gaya: 'kelincahan berpikir dan kebutuhan akan perubahan' },
      '太阳': { id: 'Tai Yang', arti: 'Matahari', ming: 'Kamu memberi dengan terang-terangan. Membantu orang membuatmu merasa hidup.', diam: 'kecewa karena yang kamu beri tidak selalu kembali', gaya: 'kemurahan hati dan keterbukaan' },
      '武曲': { id: 'Wu Qu', arti: 'Panglima Keuangan', ming: 'Kamu membuktikan lewat tindakan. Kata-kata manis tidak terlalu kamu percaya, termasuk dari dirimu sendiri.', diam: 'rasa sayang yang sulit kamu ucapkan', gaya: 'ketegasan, kerja keras, dan sikap praktis' },
      '天同': { id: 'Tian Tong', arti: 'Kedamaian', ming: 'Kamu mencari hidup yang tenteram. Kelembutanmu membuat orang merasa aman menjadi diri sendiri.', diam: 'kebiasaan memendam demi menjaga suasana', gaya: 'kelembutan dan keinginan untuk damai' },
      '廉贞': { id: 'Lian Zhen', arti: 'Gairah & Prinsip', ming: 'Perasaanmu kuat dan prinsipmu jelas. Kamu bisa sangat setia, dan sangat sulit melupakan ketidakadilan.', diam: 'pergulatan antara keinginan dan aturan yang kamu buat sendiri', gaya: 'intensitas dan kesetiaan pada prinsip' },
      '天府': { id: 'Tian Fu', arti: 'Lumbung', ming: 'Kamu menjaga dan menyimpan. Orang merasa aman di dekatmu karena kamu memikirkan hari esok.', diam: 'cemas kehilangan rasa aman yang sudah susah payah dibangun', gaya: 'kehati-hatian dan kemampuan merawat yang ada' },
      '太阴': { id: 'Tai Yin', arti: 'Bulan', ming: 'Batinmu halus. Kamu peduli lewat hal-hal kecil, dan kamu mengingat bagaimana orang membuatmu merasa.', diam: 'berharap dimengerti tanpa harus menjelaskan', gaya: 'kepekaan dan perhatian yang diam-diam' },
      '贪狼': { id: 'Tan Lang', arti: 'Hasrat & Pesona', ming: 'Rasa ingin tahumu besar. Kamu ingin mencoba, bertemu, merasakan. Hidup yang datar membuatmu layu.', diam: 'rasa kosong yang kadang datang justru setelah mendapat yang diinginkan', gaya: 'rasa ingin tahu dan daya tarik' },
      '巨门': { id: 'Ju Men', arti: 'Gerbang Kata', ming: 'Kamu bertanya sampai ke akar. Kata-katamu punya bobot, dan kamu cepat menangkap yang tidak konsisten.', diam: 'takut disalahpahami, sehingga kadang memilih diam atau bicara terlalu tajam', gaya: 'kejujuran dan kebutuhan akan kejelasan' },
      '天相': { id: 'Tian Xiang', arti: 'Penengah', ming: 'Kamu adil dan menjaga keseimbangan. Orang membawa masalah mereka kepadamu karena kamu mendengarkan dua sisi.', diam: 'bingung menjawab ketika ditanya apa maumu sendiri', gaya: 'keadilan dan kesediaan melayani' },
      '天梁': { id: 'Tian Liang', arti: 'Penaung', ming: 'Ada sisi pelindung yang matang dalam dirimu. Mungkin kamu merasa dewasa lebih cepat dari usiamu.', diam: 'rindu sesekali menjadi pihak yang dilindungi', gaya: 'sikap melindungi dan kebijaksanaan' },
      '七杀': { id: 'Qi Sha', arti: 'Pejuang', ming: 'Kamu berani memulai lagi dari nol. Kamu lebih memilih jalan sulit yang milikmu daripada jalan mudah milik orang lain.', diam: 'kebiasaan bertarung sendirian, bahkan ketika bantuan tersedia', gaya: 'keberanian dan kemandirian' },
      '破军': { id: 'Po Jun', arti: 'Pembaru', ming: 'Kamu tidak betah pada yang sudah mati rasa. Kamu membongkar supaya sesuatu yang lebih jujur bisa dibangun.', diam: 'letih karena hidup terasa selalu dalam perubahan', gaya: 'dorongan memperbarui dan keberanian melepas' }
    };
    const MINOR_TEXT = { '文昌': 'Wen Chang — kejernihan menulis dan belajar', '文曲': 'Wen Qu — kepekaan seni dan tutur kata', '左辅': 'Zuo Fu — kawan yang datang membantu', '右弼': 'You Bi — dukungan yang bekerja diam-diam' };

    const LU_PALACE = ['Bakat terbesarmu adalah dirimu sendiri: pintu sering terbuka saat kamu tampil apa adanya.', 'Rezekimu mengalir lewat saudara dan rekan dekat. Berjalan bersama membuatmu lebih jauh.', 'Hubungan yang dekat menjadi sumber tenaga. Dicintai dengan baik membuatmu mekar.', 'Kegembiraan datang lewat anak, murid, atau karya yang kamu lahirkan.', 'Kamu punya naluri mengenali nilai, baik pada uang maupun pada kemampuanmu.', 'Merawat tubuh dan rutinitas memberi hasil yang lebih besar dari yang kamu kira.', 'Dunia luar ramah kepadamu. Tempat baru dan orang baru sering membawa kabar baik.', 'Teman dan jaringan adalah ladangmu. Kebaikan yang kamu tanam di sana tumbuh.', 'Pekerjaan bisa menjadi tempatmu bersinar, bukan sekadar tempat mencari nafkah.', 'Rumah dan akar adalah sumber dayamu. Tempat yang nyaman memulihkanmu.', 'Kamu punya kemampuan alami untuk menikmati hal sederhana. Jangan anggap itu remeh.', 'Dukungan dari orang tua, guru, atau atasan bisa menjadi pintu penting.'];
    const JI_PALACE = ['Kamu paling keras kepada dirimu sendiri. Pelajaranmu: berdamai dengan diri yang belum selesai.', 'Ada rasa mengganjal soal saudara atau rekan dekat: merasa memberi lebih, atau kurang dianggap.', 'Soal hati adalah titik lembutmu. Kamu bisa mencintai sangat dalam sampai lupa bertanya apakah kamu juga dijaga.', 'Kamu mudah khawatir tentang anak atau karyamu, seolah nilaimu ditentukan oleh hasilnya.', 'Uang mudah berubah menjadi rasa cemas. Yang dicari sebenarnya mungkin rasa aman.', 'Kamu cenderung menunda mendengarkan tubuhmu sampai ia berteriak.', 'Berada di luar bisa menguras. Ada jarak antara wajah yang kamu tunjukkan dan yang kamu rasakan.', 'Kamu setia kepada teman, dan karena itu kecewamu juga dalam ketika mereka pergi.', 'Pekerjaan mudah mengambil tempat terlalu besar. Istirahat terasa seperti kesalahan, padahal bukan.', 'Rumah menyimpan cerita yang belum selesai. Rasa "pulang" mungkin sedang kamu bangun sendiri.', 'Pikiranmu sulit diam. Bahkan di saat tenang, ada bagian dirimu yang berjaga.', 'Ada harapan orang tua atau sosok otoritas yang masih kamu bawa, mungkin tanpa sadar.'];

    // ===== Topik yang sedang dirasakan pengguna (opsional) =====
    const TOPIK = {
      arah: { label: 'Bingung menentukan arah', istana: 0, buka: 'Kamu bilang sedang bingung menentukan arah. Tidak tahu jalan bukan berarti tersesat. Kadang itu tanda bahwa peta yang lama sudah tidak cocok.' },
      hati: { label: 'Soal hati / hubungan', istana: 2, buka: 'Kamu bilang yang sedang ramai adalah soal hati. Apa pun ceritanya, wajar kalau itu terasa memenuhi seluruh ruang.' },
      kerja: { label: 'Pekerjaan / karya', istana: 8, buka: 'Kamu bilang pikiranmu sedang di pekerjaan. Semoga ada yang sudah mengatakannya: usahamu tetap berarti, juga ketika hasilnya belum terlihat.' },
      uang: { label: 'Keuangan / rasa aman', istana: 4, buka: 'Kamu bilang yang sedang mengganjal adalah keuangan. Cemas soal itu bukan tanda kamu gagal. Itu tanda kamu sedang menjaga sesuatu yang penting.' },
      keluarga: { label: 'Keluarga / rumah', istana: 9, buka: 'Kamu bilang yang sedang kamu bawa adalah soal keluarga. Kita bisa menyayangi mereka dan tetap merasa lelah. Keduanya boleh benar bersamaan.' },
      lelah: { label: 'Lelah / butuh jeda', istana: 10, buka: 'Kamu bilang kamu sedang lelah. Terima kasih sudah jujur. Di sini tidak ada yang menyuruhmu lebih kuat.' }
    };

    const RENGE_TEXT = {
      Kayu: 'Inti namamu berunsur Kayu: ada pesan untuk terus tumbuh, belajar, dan memberi keteduhan.',
      Api: 'Inti namamu berunsur Api: ada pesan untuk hadir, menghangatkan, dan berani terlihat.',
      Tanah: 'Inti namamu berunsur Tanah: ada pesan untuk menjadi pijakan, jujur, dan bisa dipercaya.',
      Logam: 'Inti namamu berunsur Logam: ada pesan untuk teguh, jernih, dan berani memilih.',
      Air: 'Inti namamu berunsur Air: ada pesan untuk mengalir, memahami, dan menemukan jalan.'
    };

    const YEAR_ELEMENT_TEXT = {
      Kayu: 'Elemen tahun Kayu menambahkan dorongan untuk bertumbuh dan memperbaiki keadaan.',
      Api: 'Elemen tahun Api menambahkan semangat, ekspresi, dan hati yang cepat tersentuh.',
      Tanah: 'Elemen tahun Tanah menambahkan kesabaran dan keinginan untuk menjadi sandaran.',
      Logam: 'Elemen tahun Logam menambahkan ketegasan dan standar yang tinggi.',
      Air: 'Elemen tahun Air menambahkan kepekaan dan kemampuan membaca suasana.'
    };

    const TAISUI_TEXT = {
      chong: { type: 'Chong Tai Sui (冲太岁)', badge: 'Tahun Perubahan', tone: 'cinnabar', rule: 'Shiomu berhadapan dengan shio tahun tersebut', desc: 'Tahun ini cenderung menggoyang yang sudah lama diam: pekerjaan, tempat tinggal, atau cara lama menjalani hubungan. Terasa tidak stabil bukan berarti kamu salah langkah.', doTip: 'Pilih sendiri satu perubahan yang memang kamu inginkan, dan siapkan dana serta waktu cadangan.', avoidTip: 'Mempertahankan sesuatu hanya karena takut pada kosongnya.' },
      zhi: { type: 'Zhi Tai Sui (值太岁)', badge: 'Ben Ming Nian • Tahun Cermin', tone: 'cinnabar', rule: 'Shiomu sama dengan shio tahun tersebut', desc: 'Dua belas tahun sekali, kamu bertemu cerminmu. Pertanyaan lama bisa muncul lagi: apakah ini hidup yang kumau? Tidak perlu dijawab sekaligus.', doTip: 'Tinjau ulang arah hidupmu pelan-pelan, dan dahulukan kesehatan serta tidur.', avoidTip: 'Mengambil keputusan besar hanya supaya rasa gelisahnya cepat hilang.' },
      xing: { type: 'Xing Tai Sui (刑太岁)', badge: 'Tahun Menjaga Batas', tone: 'gold', rule: 'Shiomu mudah bergesekan dengan shio tahun tersebut (刑)', desc: 'Gesekan kecil bisa terasa lebih besar dari biasanya, baik dengan aturan, orang lain, maupun dirimu sendiri. Batas yang jelas akan menyelamatkan banyak tenaga.', doTip: 'Baca ulang perjanjian, tuliskan kesepakatan, dan beri jeda sebelum membalas.', avoidTip: 'Menghukum diri sendiri atas kesalahan yang sudah kamu perbaiki.' },
      hai: { type: 'Hai Tai Sui (害太岁)', badge: 'Tahun Kejujuran Halus', tone: 'gold', rule: 'Shiomu mudah salah paham dengan shio tahun tersebut (害)', desc: 'Yang perlu dijaga tahun ini adalah komunikasi. Banyak luka datang bukan dari niat buruk, tetapi dari hal yang tidak pernah ditanyakan.', doTip: 'Tanyakan langsung dan tuliskan kesepakatan penting.', avoidTip: 'Menebak isi hati orang lain, lalu bersedih karena tebakan itu.' },
      po: { type: 'Po Tai Sui (破太岁)', badge: 'Tahun Menambal', tone: 'gold', rule: 'Hubungan shiomu dengan shio tahun tersebut agak renggang (破)', desc: 'Ada kebocoran kecil yang meminta perhatian: pengeluaran, waktu, atau hubungan yang mulai renggang. Diperbaiki sekarang, ia tetap kecil.', doTip: 'Cek pengeluaran bulanan dan hubungi satu orang yang mulai jauh.', avoidTip: 'Menunda hal kecil sampai menjadi besar.' },
      liuhe: { type: 'Harmonis (Liu He 六合)', badge: 'Tahun Ditemani', tone: 'jade', rule: 'Shiomu berpasangan baik dengan shio tahun tersebut (六合)', desc: 'Tahun ini lebih mudah menemukan orang yang sejalan. Kamu tidak harus mengerjakan semuanya sendirian.', doTip: 'Terima ajakan bekerja sama dan ucapkan apa yang kamu butuhkan.', avoidTip: 'Menolak bantuan hanya karena terbiasa mandiri.' },
      sanhe: { type: 'Harmonis (San He 三合)', badge: 'Tahun Didukung', tone: 'jade', rule: 'Shiomu sekelompok dengan shio tahun tersebut (三合)', desc: 'Arusnya searah denganmu. Usaha yang selama ini terasa berat bisa mulai menemukan irama.', doTip: 'Mulai hal yang sudah lama kamu tunda, bersama orang yang kamu percaya.', avoidTip: 'Terlena sehingga lupa menjaga kebiasaan baik.' },
      none: { type: 'Netral & Stabil (平和)', badge: 'Tahun Merawat', tone: 'jade', rule: 'Shiomu tidak punya hubungan khusus dengan shio tahun tersebut', desc: 'Tidak ada dorongan besar dari tahun ini, dan itu kabar baik. Ada ruang untuk merawat yang sudah ada.', doTip: 'Bangun satu kebiasaan kecil dan jaga sepanjang tahun.', avoidTip: 'Mengira hidupmu tertinggal hanya karena sedang tenang.' }
    };

    // ===== Tiao Hou (Qiong Tong Bao Jian): batang yang dianjurkan per Day Master × bulan 寅…丑 =====
    const TIAOHOU = {
      '甲': '丙癸 庚丙丁 庚丁壬 癸丁庚 癸丁庚 癸庚丁 庚丁壬 丁丙庚 庚甲丁 庚丁丙 丁庚丙 丁庚丙', '乙': '丙癸 丙癸 癸丙戊 癸 癸丙 癸丙 丙癸己 癸丙丁 癸辛 丙戊 丙 丙',
      '丙': '壬庚 壬己 壬甲 壬庚癸 壬庚 壬庚 壬戊 壬癸 甲壬 甲戊庚 壬戊己 壬甲', '丁': '甲庚 庚甲 甲庚 甲庚 壬庚癸 甲壬庚 甲庚丙 甲庚丙 甲庚戊 甲庚 甲庚 甲庚',
      '戊': '丙甲癸 丙甲癸 甲丙癸 甲丙癸 壬甲丙 癸丙甲 丙癸甲 丙癸 甲丙癸 甲丙 丙甲 丙甲', '己': '丙庚甲 甲癸丙 丙癸甲 癸丙 癸丙 癸丙 丙癸 丙癸 甲丙癸 丙甲戊 丙甲戊 丙甲戊',
      '庚': '戊甲壬 丁甲丙 甲丁壬 壬戊丙 壬癸 丁甲 丁甲 丁甲丙 甲壬 丁丙 丁甲丙 丙丁甲', '辛': '己壬庚 壬甲 壬甲 壬甲癸 壬己癸 壬庚甲 壬甲戊 壬甲 壬甲 壬丙 丙戊壬 丙壬戊',
      '壬': '庚丙戊 戊辛庚 甲庚 壬辛庚 癸庚辛 辛甲 戊丁 甲庚 甲丙 戊丙庚 戊丙 丙丁甲', '癸': '辛丙 庚辛 丙辛甲 辛 庚辛壬 庚辛壬 丁 辛丙 辛甲壬 庚辛戊 丙辛 丙丁'
    };
    const stemOf = c => STEMS.find(s => s.char === c);

    // ===== Sepuluh Dewa (十神) =====
    const CANG_GAN = ['癸', '己癸辛', '甲丙戊', '乙', '戊乙癸', '丙戊庚', '丁己', '己丁乙', '庚壬戊', '辛', '戊辛丁', '壬甲'];
    function tenGod(dm, s) {
      const same = dm.polarity === s.polarity;
      if (s.element === dm.element) return same ? '比肩' : '劫财';
      if (SHENG_MAP[dm.element] === s.element) return same ? '食神' : '伤官';
      if (KE_MAP[dm.element] === s.element) return same ? '偏财' : '正财';
      if (KE_MAP[s.element] === dm.element) return same ? '七杀' : '正官';
      return same ? '偏印' : '正印';
    }
    function analyseTenGods(pillars, dm) {
      const score = {};
      const add = (c, v) => { const g = tenGod(dm, stemOf(c)); score[g] = (score[g] || 0) + v; };
      pillars.forEach((p, i) => {
        if (i !== 2) add(p.stem.char, 1);
        const hs = CANG_GAN[p.branch.id], share = hs.length === 1 ? [1] : hs.length === 2 ? [0.7, 0.3] : [0.6, 0.25, 0.15];
        [...hs].forEach((c, j) => add(c, share[j] * (p.isMonth ? 2.2 : 1)));
      });
      const rank = Object.entries(score).sort((a, b) => b[1] - a[1]).map(x => x[0]);
      const groups = [['比肩', '劫财'], ['食神', '伤官'], ['偏财', '正财'], ['七杀', '正官'], ['偏印', '正印']];
      return { score, rank, missing: groups.findIndex(g => !score[g[0]] && !score[g[1]]) };
    }
    const TEN_GOD_TEXT = {
      '比肩': { id: 'Bi Jian', nama: 'Si Mandiri', teks: 'Kamu lebih suka mengerjakan sendiri daripada menjelaskan berkali-kali. Ketika ada yang mengatur terlalu dekat, kamu mundur, atau diam-diam tetap memakai caramu. Bukan karena sombong. Kamu hanya sudah lama belajar mengandalkan dirimu sendiri.' },
      '劫财': { id: 'Jie Cai', nama: 'Si Setia Kawan', teks: 'Kamu gampang turun tangan untuk orang yang kamu anggap dekat: waktu, tenaga, kadang uang. Lalu ada malam ketika kamu menghitung dalam hati, berapa banyak yang akan melakukan hal yang sama untukmu.' },
      '食神': { id: 'Shi Shen', nama: 'Si Penikmat Hidup', teks: 'Kamu tahu cara membuat suasana menjadi ringan. Makan enak, obrolan santai, hal kecil yang indah. Justru karena itu, sedikit orang yang sadar kapan senyummu sebenarnya sedang menutupi sesuatu.' },
      '伤官': { id: 'Shang Guan', nama: 'Si Tak Mau Biasa', teks: 'Kamu cepat melihat apa yang tidak masuk akal, dan sulit pura-pura setuju. Beberapa kali kamu menyesal bukan karena isi ucapanmu, melainkan karena nadanya. Di balik itu ada keinginan sederhana: dianggap berarti.' },
      '偏财': { id: 'Pian Cai', nama: 'Si Murah Tangan', teks: 'Kamu luwes dengan orang dan cepat mencium peluang. Kamu juga sulit melihat orang lain kekurangan. Uang dan perhatian mudah keluar darimu, sampai suatu hari kamu sadar belum menyisihkan untuk dirimu sendiri.' },
      '正财': { id: 'Zheng Cai', nama: 'Si Penjaga', teks: 'Kamu menghitung sebelum melangkah, karena ada yang ingin kamu jaga. Kamu menunjukkan sayang dengan mencukupi, bukan dengan kata manis. Kadang kamu sedih ketika itu tidak terbaca sebagai cinta.' },
      '七杀': { id: 'Qi Sha', nama: 'Si Tahan Tekanan', teks: 'Kamu terbiasa siaga. Saat keadaan genting kamu malah tenang dan bergerak, tetapi ketika semuanya baik-baik saja, tubuhmu masih menunggu masalah berikutnya. Beristirahat sungguhan adalah hal yang harus kamu pelajari.' },
      '正官': { id: 'Zheng Guan', nama: 'Si Bertanggung Jawab', teks: 'Kamu memikirkan apa yang seharusnya sebelum memikirkan apa yang kamu mau. Kamu menepati janji meski sudah tidak enak badan. Satu teguran kecil bisa terulang di kepalamu berhari-hari, padahal yang menegur sudah lupa.' },
      '偏印': { id: 'Pian Yin', nama: 'Si Penyelam', teks: 'Kamu butuh waktu sendiri, dan sering harus menjelaskan bahwa itu bukan marah. Pikiranmu masuk lebih dalam dari yang orang kira. Kadang kamu merasa seperti menonton keramaian dari balik kaca.' },
      '正印': { id: 'Zheng Yin', nama: 'Si Pengayom', teks: 'Orang datang kepadamu untuk didengar, dan kamu menyimpan cerita mereka baik-baik. Kamu lebih cepat memaklumi daripada menuntut. Masalahnya, permakluman itu jarang kamu berikan kepada dirimu sendiri.' }
    };
    const MISSING_TEXT = [
      'Yang tidak tampak dalam baganmu adalah unsur kawan sejajar. Meminta ditemani mungkin terasa asing, padahal itu yang kamu perlukan.',
      'Yang tidak tampak dalam baganmu adalah unsur ungkapan. Perasaanmu ada, hanya sering terlambat menjadi kata.',
      'Yang tidak tampak dalam baganmu adalah unsur kepemilikan. Kamu bisa bekerja keras, lalu lupa menikmati atau menagih yang menjadi hakmu.',
      'Yang tidak tampak dalam baganmu adalah unsur aturan. Kamu bergerak lebih baik dengan batas yang kamu pilih sendiri daripada yang dipaksakan.',
      'Yang tidak tampak dalam baganmu adalah unsur pengasuh. Mungkin kamu terbiasa menenangkan diri sendiri, dan canggung saat ada yang benar-benar merawatmu.'
    ];

    // Terang-redup bintang pada cabang 子…亥
    const STAR_LIGHT = { '武曲': '旺庙得利庙平旺庙得利庙平', '天相': '庙庙庙陷得得庙得庙陷得得', '太阳': '陷不旺庙旺旺旺得得平不陷', '天梁': '庙旺庙庙庙陷庙旺陷得庙陷', '七杀': '旺庙庙旺庙平旺庙庙旺庙平', '天机': '庙陷得旺利平庙陷得旺利平', '紫微': '平庙旺旺得旺庙庙旺旺得旺', '破军': '庙旺得陷旺平庙旺得陷旺平', '廉贞': '平利庙平利陷平利庙平利陷', '天府': '庙庙庙得庙得旺庙得旺庙得', '太阴': '庙庙旺陷陷陷不不利旺旺庙', '贪狼': '旺庙平利庙陷旺庙平利庙陷', '天同': '旺不利平平庙陷不旺平平庙', '巨门': '旺不庙庙陷旺旺不庙庙陷旺' };
    const lightText = (s, branchId) => {
      const v = STAR_LIGHT[s][branchId];
      if (v === '庙' || v === '旺') return 'Posisinya terang, jadi sifat ini mudah terlihat oleh orang lain.';
      if (v === '陷' || v === '不') return 'Posisinya redup, jadi sifat ini lebih banyak kamu rasakan sendiri dan mungkin perlu usaha untuk dimunculkan.';
      return '';
    };

    // ===== Siklus 10 tahun (大限) =====
    function currentDecade(chart, lunarYear, gender) {
      if (!gender) return null;
      const age = BASE_YEAR - lunarYear + 1;
      const i = Math.floor((age - chart.ju) / 10);
      if (i < 0 || i > 11) return null;
      const yang = mod(lunarYear - 4, 2) === 0;
      const dir = yang === (gender === 'pria') ? 1 : -1;
      const b = mod(chart.palaces[0].branch.id + dir * i, 12);
      const from = chart.ju + i * 10;
      return { palace: chart.palaces.find(p => p.branch.id === b), from, to: from + 9, age };
    }
    const DECADE_TEXT = [
      'Fase ini berpusat pada dirimu: siapa kamu ketika tidak sedang memenuhi harapan siapa pun.',
      'Fase ini banyak bicara soal saudara dan rekan dekat: siapa yang benar-benar berjalan bersamamu.',
      'Fase ini berputar di sekitar hubungan: belajar dekat tanpa kehilangan diri.',
      'Fase ini mengajakmu melahirkan sesuatu: anak, karya, atau sisi dirimu yang lama tidak bermain.',
      'Fase ini soal nilai: uang, dan pertanyaan yang lebih dalam tentang seberapa kamu merasa layak.',
      'Fase ini meminta kamu mendengarkan tubuh dan luka lama yang selama ini kamu lewati.',
      'Fase ini mendorongmu keluar: tempat baru, orang baru, versi dirimu yang belum dikenal lingkungan lama.',
      'Fase ini menyaring pertemanan. Yang tinggal mungkin lebih sedikit, tetapi lebih jujur.',
      'Fase ini berat di karya dan tanggung jawab. Kamu sedang membangun, dan wajar kalau rasanya tidak pernah selesai.',
      'Fase ini soal rumah: mencari, membangun, atau berdamai dengan tempat asalmu.',
      'Fase ini masuk ke dalam. Yang dulu cukup membuatmu senang mungkin tidak lagi, dan kamu sedang mencari yang baru.',
      'Fase ini mempertemukanmu lagi dengan orang tua atau sosok yang membentukmu, termasuk suara mereka di dalam kepalamu.'
    ];

    function evalSanCaiHarmony(sanCai) {
      const [tian, ren, di] = sanCai;
      const checkPair = (a, b) => {
        if (a === b) return 'same';
        if (SHENG_MAP[a] === b || SHENG_MAP[b] === a) return 'sheng';
        if (KE_MAP[a] === b || KE_MAP[b] === a) return 'ke';
        return 'same';
      };
      const p1 = checkPair(tian, ren);
      const p2 = checkPair(ren, di);
      if (p1 === 'ke' || p2 === 'ke') {
        return { label: 'Perlu Penyeimbang (Ke / 相克)', cls: 'bg-cinnabar-soft text-cinnabar border-cinnabar/25', note: 'Terdapat dinamika saling menekan di antara elemen nama; anggap sebagai pengingat untuk memberi dirimu jeda.' };
      }
      if (p1 === 'sheng' && p2 === 'sheng') {
        return { label: 'Saling Menghidupi (Sheng / 相生)', cls: 'bg-jade-soft text-jade border-jade/25', note: 'Aliran energi Langit, Manusia, dan Bumi saling mendukung dengan harmonis.' };
      }
      return { label: 'Seimbang & Stabil (平和)', cls: 'bg-gold-soft text-ink border-gold/40', note: 'Konfigurasi elemen nama cenderung stabil dan saling menguatkan.' };
    }

    function resolveCity(rawPlace, year) {
      const key = cityKey(rawPlace);
      let c = CITY_LOOKUP[key] || CITY_LOOKUP[key.replace(/^kabupaten /, '')] || CITY_LOOKUP[cityKey((rawPlace || '').split(',')[0])] || CITY_TIGHT[key.replace(/ /g, '')], isFallback = false;
      if (!c) {
        isFallback = true;
        const p = PROVINSI.find(x => x[2].test(key)) || ['B', 107];
        c = { label: rawPlace, tz: ZONA[p[0]][0], lon: p[1], z: p[0] };
      }
      // Bali memakai WIB sampai akhir 1987 (Keppres 41/1987)
      return { raw: rawPlace, prov: c.prov || '', label: c.label, tz: c.tz, lon: c.lon, isFallback, zone: c.zone || (c.z === 'L' && year < 1988 ? 'Asia/Jakarta' : ZONA[c.z][1]) };
    }

    function getSeasonName(branchId) {
      return ['musim dingin', 'akhir musim dingin', 'awal musim semi', 'musim semi', 'akhir musim semi', 'awal musim panas', 'musim panas', 'akhir musim panas', 'awal musim gugur', 'musim gugur', 'akhir musim gugur', 'awal musim dingin'][branchId];
    }

    function numToElement(n) {
      const d = Math.abs(n) % 10;
      if (d === 1 || d === 2) return 'Kayu';
      if (d === 3 || d === 4) return 'Api';
      if (d === 5 || d === 6) return 'Tanah';
      if (d === 7 || d === 8) return 'Logam';
      return 'Air';
    }

    function getShuLiInfo(n) {
      const reduced = n > 81 ? ((n - 1) % 80) + 1 : n;
      if (SHULI_TABLE[reduced]) return { num: reduced, rating: SHULI_TABLE[reduced][0], text: SHULI_TABLE[reduced][1] };
      return { num: reduced, rating: 'Netral / Dinamis', text: 'Mengandung potensi pembelajaran; keseimbangan niat & lingkungan sangat menentukan hasilnya.' };
    }

    function getTaiSuiForYear(birthBranchId, targetYear) {
      const pillar = getYearPillar(targetYear);
      const keys = taiSuiRelations(birthBranchId, pillar.branch.id);
      const order = ['chong', 'zhi', 'xing', 'hai', 'po', 'liuhe', 'sanhe'].filter(k => keys.includes(k));
      const relation = { ...TAISUI_TEXT[order[0] || 'none'], also: order.slice(1).map(k => TAISUI_TEXT[k].type) };
      return {
        year: targetYear, pillar, relation,
        general: `Siklus ${targetYear} ${pillar.stem.char}${pillar.branch.char} (${pillar.stem.pinyin} ${pillar.branch.pinyin} • ${pillar.branch.animal} ${pillar.stem.element})`
      };
    }

    const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function computeAstroQi(nama, hanzi, dateStr, tempat, jam = '', topik = '', gender = '') {
      const [y, m, d] = dateStr.split('-').map(Number);
      const city = resolveCity(tempat, y);
      const bm = resolveBirthMoment(y, m, d, jam, city);
      const lunar = solarToLunar(bm.dy, bm.dm, bm.dd);

      const { yearPillar, monthPillar } = getSolarPillars(bm.utc, y);
      const dayPillar = getDayPillar(bm.dy, bm.dm, bm.dd);
      const hourPillar = bm.hasHour ? getHourPillar(dayPillar.stem.id, bm.hourIdx) : null;

      // Tanpa jam lahir: apakah pilar bulan/tahun bisa berbeda pada hari itu?
      const dayStart = Date.UTC(y, m - 1, d) - bm.off * 60000;
      const a = getSolarPillars(dayStart, y), z = getSolarPillars(dayStart + 86399000, y);
      const seasonEdge = !bm.hasHour && (a.monthPillar.branch.id !== z.monthPillar.branch.id);

      const shioPillar = getYearPillar(lunar.year);
      const pillars = [yearPillar, { ...monthPillar, isMonth: true }, dayPillar];
      if (hourPillar) pillars.push(hourPillar);
      const tenGods = analyseTenGods(pillars, dayPillar.stem);
      const an = analyseBazi(pillars, monthPillar.branch, dayPillar.stem);

      const cleanHanzi = (hanzi || '').trim();
      const hanziChars = Array.from(cleanHanzi).filter(c => /[\u4e00-\u9fff]/.test(c));
      let wuGe = null;
      if (hanziChars.length > 1) {
        const details = hanziChars.map(getStrokeInfo);
        const isCompound = hanziChars.length >= 3 && COMPOUND_SURNAMES.includes(hanziChars.slice(0, 2).join(''));
        const sur = details.slice(0, isCompound ? 2 : 1).map(x => x.stroke), giv = details.slice(isCompound ? 2 : 1).map(x => x.stroke);
        const sum = arr => arr.reduce((p, c) => p + c, 0);
        const zongGe = sum(sur) + sum(giv);
        const tianGe = isCompound ? sum(sur) : sur[0] + 1;
        const renGe = sur[sur.length - 1] + giv[0];
        const diGe = giv.length > 1 ? sum(giv) : giv[0] + 1;
        const waiGe = Math.max(2, zongGe - renGe + (isCompound ? 0 : 1) + (giv.length > 1 ? 0 : 1));
        const sanCai = [numToElement(tianGe), numToElement(renGe), numToElement(diGe)];
        wuGe = {
          details, isCompound, hasUnknown: details.some(i => !i.exact), renGeElement: sanCai[1],
          grids: [
            { name: 'Tian Ge (天格)', val: tianGe, role: 'Warisan keluarga; dimiliki bersama semarga', info: getShuLiInfo(tianGe) },
            { name: 'Ren Ge (人格)', val: renGe, role: 'Inti nama; bagian paling utama', info: getShuLiInfo(renGe) },
            { name: 'Di Ge (地格)', val: diGe, role: 'Masa muda & fondasi emosi', info: getShuLiInfo(diGe) },
            { name: 'Wai Ge (外格)', val: waiGe, role: 'Pergaulan & dukungan luar', info: getShuLiInfo(waiGe) },
            { name: 'Zong Ge (总格)', val: zongGe, role: 'Paruh kedua kehidupan', info: getShuLiInfo(zongGe) }
          ],
          sanCai, sanCaiHarmony: evalSanCaiHarmony(sanCai)
        };
      }

      const taisuiByYear = {};
      taisuiByYear[BASE_YEAR] = getTaiSuiForYear(shioPillar.branch.id, BASE_YEAR);
      taisuiByYear[NEXT_YEAR] = getTaiSuiForYear(shioPillar.branch.id, NEXT_YEAR);

      const today = new Date();

      const chart = bm.hasHour ? computeZiWei(lunar, bm.hourIdx) : null;
      return {
        input: { nama, hanzi: cleanHanzi, dateStr, tempat, jam: bm.hasHour ? jam : '', topik, gender },
        meta: { resolved_city: city, transboundary_notice: seasonEdge || bm.nearEdge, boundaryLabel: seasonEdge ? 'Lahir di hari pergantian musim' : 'Jam lahir dekat batas', seasonEdge, birth: bm, lunar },
        shio: { yearPillar: shioPillar, profile: SHIO_PROFILES[shioPillar.branch.animal] },
        bazi: { yearPillar, monthPillar, dayPillar, hourPillar, weightedElems: an.weights, pct: an.pct, support: an.support, strength: an.strength, yongReason: an.reason, yongStem: an.yongStem, tenGods, seasonName: getSeasonName(monthPillar.branch.id), dominantElem: an.dominant, yongShen: an.yong, dayMaster: DAY_MASTER[dayPillar.stem.char] },
        ziwei: { siHua: SI_HUA_YEAR[shioPillar.stem.id], chart, decade: chart ? currentDecade(chart, lunar.year, gender) : null },
        wuGe, taisuiByYear,
        daily: { dateLabel: today.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) }
      };
    }

    let currentData = null;
    const tanggalPanjang = iso => new Date(`${iso}T00:00:00Z`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    let activeTaiSuiYear = BASE_YEAR;
    // Riwayat profil sudah ditiadakan; bersihkan sisa dari versi lama
    try { localStorage.removeItem('astroqi_profiles_v2'); } catch (_) {}

    function renderDashboard(data, contoh = false) {
      document.getElementById('storageNote').textContent = '';
      ingat('sesi', JSON.stringify({ input: data.input, contoh })); ingat('catatan', '');
      currentData = data;
      activeTaiSuiYear = FOCUS_YEAR;
      document.getElementById('tabTahun').textContent = `Ramalan ${FOCUS_YEAR}`;
      showView('dashboardView');

      const city = data.meta.resolved_city;
      document.getElementById('bannerNama').textContent = data.input.nama;
      document.getElementById('bannerHanzi').textContent = data.input.hanzi || '';
      document.getElementById('bannerSub').textContent = `Lahir ${tanggalPanjang(data.input.dateStr)}${data.input.jam ? ', pukul ' + data.input.jam.replace(':', '.') : ''}. ${city.label}, ${city.tz.split(' (')[0]}`;
      const lambang = document.getElementById('bannerLambang');
      lambang.textContent = data.bazi.dayPillar.stem.char;
      lambang.style.background = ELEMENT_SHEET[data.bazi.dayPillar.stem.element].warna;
      document.getElementById('bannerDiri').textContent = data.bazi.dayMaster.nama;
      document.getElementById('bannerInti').textContent = data.bazi.dayMaster.inti;
      const cBadge = document.getElementById('bannerCityBadge');
      cBadge.textContent = 'Kota belum dikenal, zona waktu diperkirakan';
      cBadge.classList.toggle('hidden', !city.isFallback);
      const bBadge = document.getElementById('bannerBoundaryBadge');
      bBadge.textContent = data.meta.boundaryLabel;
      bBadge.classList.toggle('hidden', !data.meta.transboundary_notice);
      const bKet = document.getElementById('bannerBoundaryKet');
      bKet.textContent = data.meta.seasonEdge ? 'Musim dalam kalender matahari Tionghoa berganti pada hari lahirmu. Isi jam lahir supaya pilar bulanmu bisa dipastikan.' : 'Jam lahirmu hanya beberapa menit dari pergantian jam Tionghoa, yang berganti tiap 2 jam. Kalau jamnya perkiraan, sebagian hasil bisa bergeser.';
      bKet.classList.toggle('hidden', !data.meta.transboundary_notice);

      document.getElementById('bannerShio').textContent = `${data.shio.yearPillar.branch.animal} ${data.shio.yearPillar.stem.element}`;
      document.getElementById('bannerYongShen').textContent = data.bazi.yongShen;
      paintTaiSui(data.taisuiByYear[activeTaiSuiYear]);

      renderLetterPanel(data);
      renderShioPanel(data);
      renderBaziPanel(data);
      renderZiWeiPanel(data);
      renderWuGePanel(data);
      renderTahunanPanel(data);
      renderTaiSuiPanel(data);
      renderSheetPanel(data);
      renderPrintSheet(data);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function runQuickSampleUser() {
      const sample = { nama: 'Budi Santoso', hanzi: '陳明華', tanggal: '1994-05-18', jam: '08:30', gender: 'pria', tempat: 'Jakarta Utara' };
      renderDashboard(computeAstroQi(sample.nama, sample.hanzi, sample.tanggal, sample.tempat, sample.jam, '', sample.gender), true);
      activateTab('ringkasan');
      showToast('Ini contoh hasil untuk Budi Santoso.');
    }

    const starLabel = s => `${STAR_TEXT[s].id} (${s})`;
    const starNames = arr => arr.map(starLabel).join(' & ');

    // ===== Pesan harian: 64 heksagram Yijing =====
    // Urutan trigram 1–8 (先天数): 乾 兑 离 震 巽 坎 艮 坤; garis dibaca dari bawah ke atas
    const TRIGRAM = ['111', '110', '101', '100', '011', '010', '001', '000'];
    const KING_WEN = [[1, 43, 14, 34, 9, 5, 26, 11], [10, 58, 38, 54, 61, 60, 41, 19], [13, 49, 30, 55, 37, 63, 22, 36], [25, 17, 21, 51, 42, 3, 27, 24], [44, 28, 50, 32, 57, 48, 18, 46], [6, 47, 64, 40, 59, 29, 4, 7], [33, 31, 56, 62, 53, 39, 52, 15], [12, 45, 35, 16, 20, 8, 23, 2]];
    const HEXAGRAMS = `乾|Daya Cipta|Tenagamu sedang penuh. Arahkan ke satu hal saja.|Mulai pekerjaan yang paling penting lebih dulu.
坤|Penerimaan|Tidak semua hal perlu didorong. Sebagian cukup disambut.|Dengarkan seseorang sampai selesai tanpa menyela.
屯|Awal yang Sulit|Permulaan memang berantakan. Itu bukan tanda kamu salah jalan.|Pecah satu hal besar menjadi langkah pertama saja.
蒙|Belajar Lagi|Tidak tahu itu bukan aib. Bertanya adalah keberanian.|Tanyakan satu hal yang selama ini kamu pura-pura paham.
需|Menunggu|Yang kamu tunggu sedang disiapkan. Jagalah tenagamu.|Makan dengan tenang dan jangan mengecek kabar terus-menerus.
讼|Perselisihan|Menang berdebat belum tentu membuatmu tenang.|Tunda balasan yang ditulis saat kesal.
师|Memimpin Diri|Kamu lebih kuat saat ada aturan yang kamu hormati sendiri.|Tetapkan satu batas waktu dan patuhi.
比|Kebersamaan|Ada orang yang ingin dekat, hanya menunggu diajak.|Kirim pesan kepada teman yang lama tidak kamu sapa.
小畜|Menabung Sedikit|Hasilnya belum besar, tetapi arahnya benar.|Sisihkan sedikit, entah uang atau waktu, untuk nanti.
履|Melangkah Hati-hati|Kamu bisa jujur tanpa melukai.|Pikirkan nada bicaramu sebelum isi bicaramu.
泰|Kelapangan|Hari yang ringan juga layak dirayakan.|Ucapkan terima kasih kepada satu orang.
否|Kebuntuan|Pintu yang tertutup tidak selalu tentang dirimu.|Berhenti mendorong, lalu kerjakan hal lain dulu.
同人|Sehati|Kamu tidak harus sepakat untuk bisa berjalan bersama.|Cari satu kesamaan dengan orang yang sulit bagimu.
大有|Kelimpahan|Kamu sudah punya lebih banyak daripada yang kamu ingat.|Tulis tiga hal yang kamu miliki hari ini.
谦|Rendah Hati|Yang tenang sering paling didengar.|Beri ruang bagi orang lain untuk bersinar.
豫|Semangat|Kegembiraan kecil bisa menarik banyak hal baik.|Putar lagu yang membuatmu ingin bergerak.
随|Mengikuti Arus|Mengalah pada waktu bukan berarti kalah.|Ubah satu rencana tanpa merasa bersalah.
蛊|Memperbaiki|Yang lama terbengkalai masih bisa dibenahi.|Bereskan satu hal yang sudah lama kamu hindari.
临|Mendekat|Kehadiranmu lebih berarti daripada nasihatmu.|Temani seseorang tanpa memperbaiki apa pun.
观|Mengamati|Mundur selangkah membuat semuanya lebih jelas.|Amati dulu, baru putuskan besok.
噬嗑|Menuntaskan|Ada yang mengganjal dan perlu diselesaikan.|Bicarakan satu hal yang selama ini ditelan.
贲|Keindahan|Hal yang indah juga menyembuhkan.|Percantik satu sudut di dekatmu.
剥|Meluruhkan|Yang runtuh memberi tempat bagi yang baru.|Lepaskan satu barang atau kebiasaan yang sudah selesai.
复|Kembali|Kamu boleh memulai lagi, sesering yang kamu perlu.|Ulangi satu kebiasaan baik yang sempat berhenti.
无妄|Apa Adanya|Hari ini cukup jujur, tanpa siasat.|Jawab "belum tahu" kalau memang belum tahu.
大畜|Menyimpan Daya|Kekuatanmu sedang dikumpulkan, bukan hilang.|Pelajari sesuatu tanpa harus langsung memakainya.
颐|Merawat|Perhatikan apa yang masuk ke tubuh dan pikiranmu.|Pilih bacaan dan makanan yang membuatmu tenang.
大过|Beban Berlebih|Kalau terasa berat, mungkin memang terlalu berat.|Titipkan satu tugas kepada orang lain.
坎|Melewati Air Dalam|Ketakutanmu wajar. Kamu pernah melewati yang lebih sulit.|Fokus pada satu langkah berikutnya saja.
离|Terang|Kejelasan datang saat kamu berhenti berpura-pura.|Katakan apa yang sebenarnya kamu lihat.
咸|Tersentuh|Hatimu sedang peka. Itu bukan kelemahan.|Sampaikan rasa sayang tanpa menunggu momen.
恒|Bertahan|Yang pelan dan rutin akan mengalahkan yang cepat.|Lakukan hal kecil yang sama seperti kemarin.
遁|Mundur Sejenak|Pergi sebentar juga cara menjaga diri.|Tinggalkan percakapan yang menguras tenagamu.
大壮|Kekuatan Besar|Kuat itu juga tahu kapan menahan diri.|Turunkan suara saat kamu merasa paling benar.
晋|Kemajuan|Kamu sudah bergerak lebih jauh daripada yang kamu kira.|Lihat lagi posisimu setahun yang lalu.
明夷|Cahaya Tersembunyi|Tidak semua orang perlu tahu rencanamu.|Simpan idemu sampai waktunya tepat.
家人|Rumah|Hal besar sering dimulai dari meja makan.|Tanyakan kabar orang rumah, lalu dengarkan.
睽|Berbeda Arah|Berbeda bukan berarti bermusuhan.|Hargai satu pendapat yang tidak kamu setujui.
蹇|Jalan Terjal|Memutar juga sampai.|Minta petunjuk kepada yang pernah melewatinya.
解|Kelegaan|Ada yang bisa kamu lepaskan hari ini.|Maafkan satu hal kecil, termasuk pada dirimu.
损|Mengurangi|Lebih sedikit bisa terasa lebih utuh.|Batalkan satu hal yang tidak perlu.
益|Bertambah|Kebaikan yang kamu beri sedang berputar kembali.|Bantu seseorang tanpa memberitahu siapa pun.
夬|Keputusan|Menunda juga sebuah keputusan.|Pilih, lalu berhenti membandingkan.
姤|Pertemuan|Yang datang tiba-tiba tidak harus langsung diterima.|Beri waktu sehari sebelum berkata ya.
萃|Berkumpul|Kamu lebih ringan ketika tidak sendirian.|Ajak dua orang bertemu, meski sebentar.
升|Bertumbuh Naik|Akar dulu, baru tinggi.|Rapikan dasarnya sebelum menambah yang baru.
困|Terhimpit|Lelahmu nyata. Kamu tidak sedang mengada-ada.|Kurangi satu tuntutan kepada dirimu hari ini.
井|Sumur|Sumbermu tidak kering, hanya jarang ditimba.|Lakukan lagi hal yang dulu membuatmu hidup.
革|Pembaruan|Kamu sudah berubah. Cara lamamu boleh ikut berubah.|Ganti satu kebiasaan yang tidak lagi cocok.
鼎|Mengolah|Pengalaman pahit pun bisa menjadi bekal.|Ceritakan satu pelajaran kepada orang yang butuh.
震|Kejutan|Kaget itu wajar. Napasmu akan kembali.|Tarik napas pelan sebelum bereaksi.
艮|Diam|Tidak melakukan apa-apa juga sebuah pilihan.|Duduk sepuluh menit tanpa layar.
渐|Bertahap|Tidak terlambat. Kamu hanya sedang di tengah jalan.|Kerjakan bagian kecil berikutnya.
归妹|Menyesuaikan|Jangan masuk ke tempat yang membuatmu mengecil.|Periksa lagi apa yang sebenarnya kamu setujui.
丰|Puncak|Nikmati saat ini tanpa takut kehilangannya.|Abadikan satu momen baik hari ini.
旅|Pengembara|Merasa asing kadang bagian dari bertumbuh.|Bersikap ramah kepada dirimu di tempat baru.
巽|Angin Lembut|Pengaruhmu bekerja pelan, tetapi masuk.|Ulangi pesan baikmu dengan sabar.
兑|Kegembiraan|Tawa juga bentuk istirahat.|Habiskan waktu dengan orang yang membuatmu tertawa.
涣|Mencairkan|Yang membeku di dalam mulai mencair.|Menulislah tanpa menyunting selama lima menit.
节|Batas|Batas bukan tembok, melainkan pagar.|Selesaikan hari pada jam yang kamu tentukan.
中孚|Ketulusan|Orang merasakan niatmu sebelum kata-katamu.|Tepati satu janji kecil.
小过|Hal Kecil|Hari ini bukan untuk langkah besar.|Rapikan detail yang sempat terlewat.
既济|Selesai|Sesuatu telah rampung. Akuilah dulu.|Rayakan sebelum mencari pekerjaan berikutnya.
未济|Belum Selesai|Belum selesai bukan berarti gagal.|Tinggalkan catatan kecil untuk dirimu besok.`.split('\n').map(l => l.split('|'));

    function dailyHexagram(dayPillar) {
      const t = new Date(), l = solarToLunar(t.getFullYear(), t.getMonth() + 1, t.getDate());
      let cyc = 0;
      while (cyc % 10 !== dayPillar.stem.id || cyc % 12 !== dayPillar.branch.id) cyc++;
      // Mei Hua Yi Shu: cabang tahun + bulan + hari lunar; trigram bawah ditambah urutan hari lahir
      const base = mod(l.year - 4, 12) + 1 + l.month + l.day;
      const up = mod(base - 1, 8), low = mod(base + cyc, 8);
      const no = KING_WEN[low][up], [hanzi, nama, pesan, langkah] = HEXAGRAMS[no - 1];
      return { no, hanzi, nama, pesan, langkah, garis: TRIGRAM[low] + TRIGRAM[up] };
    }

    function dailyCard(data) {
      const h = dailyHexagram(data.bazi.dayPillar);
      const lines = [...h.garis].reverse().map(b => b === '1' ? '<div style="height:5px;background:currentColor;border-radius:1px"></div>' : '<div style="height:5px;display:flex;gap:10px"><i style="flex:1;background:currentColor;border-radius:1px"></i><i style="flex:1;background:currentColor;border-radius:1px"></i></div>').join('');
      return `<div class="zen-card rounded-3xl p-6 sm:p-9 mt-6"><div class="max-w-2xl mx-auto flex gap-5 sm:gap-8 items-start">
        <div class="shrink-0 text-jade" style="width:56px;display:grid;gap:6px;padding-top:6px" role="img" aria-label="Heksagram ${h.no}">${lines}</div>
        <div><h3 class="font-serif text-xl font-bold text-ink">Pesan hari ini: ${h.nama}</h3>
        <p class="text-sm text-muted mt-1">${data.daily.dateLabel} • Yijing ke-${h.no} <span class="font-hanzi">${h.hanzi}</span></p>
        <p class="font-serif text-lg text-ink mt-3" style="line-height:1.6">${h.pesan}</p>
        <p class="text-sm text-ink mt-2 leading-relaxed"><strong class="text-jade">Coba hari ini:</strong> ${h.langkah}</p>
        <p class="text-xs text-muted mt-3">Pesannya berganti setiap hari. Kembalilah besok.</p></div></div></div>`;
    }

    // ===== Bacaan tahun =====
    const YEAR_THEME = {
      '比肩': ['Tahun berdiri di kaki sendiri', 'Tahun ini mengajakmu lebih mandiri. Kamu bertemu orang yang mirip denganmu, dan dari mereka kamu belajar apa yang benar-benar kamu inginkan.', 'Mulai satu hal atas namamu sendiri, sekecil apa pun.'],
      '劫财': ['Tahun kawan seperjalanan', 'Tahun ini ramai oleh kawan, rekan, juga pesaing. Kamu akan belajar siapa yang berjalan bersamamu, dan siapa yang hanya kebetulan searah.', 'Bagi tugas dan biaya dengan jelas sejak awal.'],
      '食神': ['Tahun menikmati dan berkarya', 'Tahun ini memberi rasa lapang. Karya yang dikerjakan dengan senang hati lebih mudah menemukan penikmatnya, dan hal kecil lebih mudah membuatmu bahagia.', 'Luangkan waktu rutin untuk hal yang kamu nikmati, lalu bagikan hasilnya.'],
      '伤官': ['Tahun mengungkapkan diri', 'Ada yang ingin keluar darimu: ide, karya, atau kejujuran yang lama ditahan. Tahun ini kamu lebih mudah didengar, selama kamu tidak menunggu semuanya sempurna.', 'Terbitkan, kirim, atau ucapkan satu hal yang selama ini hanya tersimpan.'],
      '偏财': ['Tahun kesempatan yang datang tiba-tiba', 'Peluang tahun ini sering muncul dari pertemuan dan percakapan yang tidak direncanakan. Kamu perlu cepat melihat, tetapi pelan memutuskan.', 'Perluas pergaulanmu, dan pilih satu peluang saja untuk ditekuni.'],
      '正财': ['Tahun mengelola yang berharga', 'Perhatianmu akan sering tertuju pada uang, tanggung jawab, dan hal yang ingin kamu jaga. Hasilnya datang dari pengelolaan, bukan dari keberuntungan sesaat.', 'Catat pengeluaran dan tentukan satu tujuan yang benar-benar kamu mau.'],
      '七杀': ['Tahun ujian keberanian', 'Tantangan tahun ini datang lebih cepat daripada kesiapanmu. Yang membuatmu tumbuh bukan melawan semuanya, melainkan memilih mana yang layak diperjuangkan.', 'Hadapi satu hal yang paling kamu takuti, dengan rencana dan teman di sisimu.'],
      '正官': ['Tahun tanggung jawab', 'Tuntutan terasa lebih nyata tahun ini. Ada yang menaruh harapan kepadamu. Kamu bisa tumbuh karenanya, asal tidak memikul semuanya sendirian.', 'Pilih tanggung jawab yang memang milikmu, lalu tolak sisanya dengan sopan.'],
      '偏印': ['Tahun mencari ke dalam', 'Tahun ini kamu lebih banyak bertanya daripada menjawab. Minat baru, ilmu yang tidak biasa, atau waktu sendiri akan memberi arah yang tidak kamu temukan di keramaian.', 'Dalami satu minat yang membuatmu lupa waktu.'],
      '正印': ['Tahun mengisi diri', 'Tahun ini memberi ruang untuk belajar, dirawat, dan memulihkan tenaga. Mungkin terasa lebih lambat, tetapi akarmu sedang menguat.', 'Pelajari satu hal baru dan terima bantuan tanpa buru-buru membalas.']
    };
    const OPEN_AREA = ['Kamu lebih mudah diterima saat tampil apa adanya.', 'Saudara dan rekan dekat bisa menjadi jalan rezeki.', 'Hubungan dekat lebih mudah menghangat.', 'Anak, murid, atau karyamu membawa kabar gembira.', 'Pintu penghasilan lebih mudah terbuka.', 'Tubuhmu merespons baik kebiasaan sehat yang baru.', 'Tempat dan orang baru membawa peluang.', 'Teman lama atau baru datang membawa bantuan.', 'Pekerjaanmu lebih mudah terlihat dan dihargai.', 'Urusan rumah lebih lancar dan menenangkan.', 'Batinmu lebih mudah merasa cukup.', 'Orang tua, guru, atau atasan lebih mendukung.'];
    const SLOW_AREA = ['Kamu cenderung terlalu keras menilai dirimu.', 'Salah paham dengan saudara atau rekan perlu diluruskan lebih awal.', 'Hubungan dekat butuh lebih banyak penjelasan, bukan tebakan.', 'Kekhawatiran soal anak atau karya bisa membesar di kepala.', 'Periksa dua kali sebelum mengeluarkan uang.', 'Jangan menunda istirahat dan pemeriksaan rutin.', 'Perjalanan dan urusan di luar perlu waktu cadangan.', 'Pilih teman bercerita dengan lebih hati-hati.', 'Pekerjaan bisa menyita lebih banyak daripada yang kamu janjikan.', 'Urusan rumah perlu kesabaran dan catatan yang rapi.', 'Pikiran mudah berputar. Beri jeda sebelum tidur.', 'Harapan orang tua atau atasan bisa terasa menekan.'];

    function yearReading(data, year) {
      const p = getYearPillar(year), dm = data.bazi.dayPillar.stem, chart = data.ziwei.chart;
      const g = tenGod(dm, p.stem);
      const [judul, teks, langkah] = YEAR_THEME[g];
      const r = { judul, teks, langkah, sorot: null, buka: null, pelan: null, baik: [], jaga: [] };
      if (chart) {
        const at = s => { const h = s.match(/\((.+)\)/)[1]; return chart.palaces.find(q => q.stars.includes(h) || q.minor.includes(h)); };
        r.sorot = chart.palaces.find(q => q.branch.id === p.branch.id);
        r.buka = at(SI_HUA_YEAR[p.stem.id].lu); r.pelan = at(SI_HUA_YEAR[p.stem.id].ji);
      }
      const fmt = ms => new Date(ms).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', timeZone: 'Asia/Jakarta' });
      for (let k = 1; k <= 12; k++) {
        const y = k === 12 ? year + 1 : year, j = k % 12, ny = k >= 11 ? year + 1 : year, nj = (k + 1) % 12;
        const rel = taiSuiRelations(data.shio.yearPillar.branch.id, (j + 1) % 12);
        const label = `${fmt(jieUtc(y, j))} – ${fmt(jieUtc(ny, nj) - 86400000)}`;
        if (rel.includes('chong')) r.jaga.push(label);
        else if (rel.includes('liuhe') || rel.includes('sanhe')) r.baik.push(label);
      }
      return r;
    }

    // ===== Kalender bulan: 12 bulan matahari Tionghoa (mulai Li Chun), dibaca dari peta diri sendiri =====
    const FOKUS_BULAN = { '比肩': 'urusan pribadi dan kemandirian', '劫财': 'kerja sama dan persaingan', '食神': 'karya dan hal yang kamu nikmati', '伤官': 'ide dan cara bicara', '偏财': 'peluang dan pergaulan', '正财': 'uang dan tanggung jawab', '七杀': 'tantangan dan keberanian', '正官': 'pekerjaan dan nama baik', '偏印': 'belajar dan merenung', '正印': 'istirahat dan dukungan' };
    const BULAN_PENDEK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const TANDA_BULAN = { dukung: 'Mendukung', biasa: 'Biasa', hati: 'Hati-hati' };
    function kalenderBulan(data, year) {
      const sb = data.shio.yearPillar.branch, db = data.bazi.dayPillar.branch, dm = data.bazi.dayPillar.stem, yong = data.bazi.yongShen, lembut = data.bazi.strength === 'lembut';
      const start = ((getYearPillar(year).stem.id % 5) * 2 + 2) % 10;
      const tgl = ms => { const d = new Date(ms + 7 * 3600000); return { d: d.getUTCDate(), m: d.getUTCMonth() }; };
      return Array.from({ length: 12 }, (_, k) => {
        const ms = STEMS[(start + k) % 10], mb = BRANCHES[(k + 2) % 12];
        const awal = jieUtc(k === 11 ? year + 1 : year, (k + 1) % 12), akhir = jieUtc(k >= 10 ? year + 1 : year, (k + 2) % 12) - 86400000;
        const a = tgl(awal), z = tgl(akhir), sebab = [];
        let nilai = 0;
        const tambah = (n, t) => { nilai += n; sebab.push([n, t]); };
        const rY = taiSuiRelations(sb.id, mb.id), rD = taiSuiRelations(db.id, mb.id);
        if (rY.includes('chong')) tambah(-3, `Bulan ${mb.animal} berlawanan (ciong) dengan shio ${sb.animal}-mu. Tunda keputusan besar dan jaga emosi.`);
        else if (rY.includes('liuhe')) tambah(2, `Bulan ${mb.animal} pasangan harmonis (liu he) shio ${sb.animal}-mu. Bantuan lebih mudah datang.`);
        else if (rY.includes('sanhe')) tambah(1.5, `Bulan ${mb.animal} satu kelompok (san he) dengan shio ${sb.animal}-mu. Rencana bersama lebih mudah jalan.`);
        else if (rY.includes('xing')) tambah(-1.5, `Bulan ${mb.animal} bergesekan (xing) dengan shio ${sb.animal}-mu. Periksa ulang janji dan dokumen.`);
        else if (rY.includes('hai')) tambah(-1, `Bulan ${mb.animal} kurang serasi (hai) dengan shio ${sb.animal}-mu. Waspadai salah paham dan omongan orang.`);
        else if (rY.includes('po')) tambah(-0.75, `Bulan ${mb.animal} mudah mengubah rencana (po) shio ${sb.animal}-mu. Siapkan rencana cadangan.`);
        else if (rY.includes('zhi')) tambah(-0.5, `Bulan ${mb.animal}, sama dengan shiomu. Kamu lebih peka dan mudah lelah, jadi jangan memaksakan diri.`);
        if (rD.includes('chong')) tambah(-1.5, `Bulan ini menabrak cabang hari lahirmu, tempat diri dan pasangan. Beri ruang dalam hubungan dekat.`);
        else if (rD.includes('liuhe')) tambah(1, `Cabang bulan ini berpadu dengan cabang hari lahirmu. Hubungan dekat terasa lebih hangat.`);
        else if (rD.includes('sanhe')) tambah(0.75, `Cabang bulan ini sejalan dengan cabang hari lahirmu. Kamu lebih mudah merasa nyaman.`);
        else if (rD.includes('xing') || rD.includes('hai')) tambah(-0.5, `Cabang bulan ini bergesekan dengan cabang hari lahirmu. Jangan menunda pembicaraan penting.`);
        const bawa = (ms.element === yong) + (mb.element === yong);
        if (bawa) tambah(bawa === 2 ? 1.5 : 1, `Bulan ini membawa ${yong}, elemen penyeimbangmu. Tenagamu lebih mudah pulih.`);
        else if (KE_MAP[ms.element] === yong || KE_MAP[mb.element] === yong) tambah(-0.5, `Unsur bulan ini menekan ${yong}, elemen penyeimbangmu. Tambahkan lewat kebiasaan kecil.`);
        if ((dm.id + 5) % 10 === ms.id || (ms.id + 5) % 10 === dm.id) tambah(0.5, `Batang bulan ${ms.char} berpadu dengan batang harimu ${dm.char}. Kamu lebih mudah menemukan orang yang sepaham.`);
        const dewa = tenGod(dm, ms);
        if (dewa === '七杀' && lembut) tambah(-0.75, `Tekanan dari luar terasa lebih berat bulan ini. Pilih tantangan yang memang perlu.`);
        const ciong = rY.includes('chong'), tingkat = ciong || nilai <= -1.25 ? 'hati' : nilai >= 1.5 ? 'dukung' : 'biasa';
        const urut = [...sebab].sort((p, q) => tingkat === 'hati' ? p[0] - q[0] : tingkat === 'dukung' ? q[0] - p[0] : Math.abs(q[0]) - Math.abs(p[0]));
        const alasan = urut.length ? urut[0][1] : `Bulan ${mb.animal} berjalan tenang untukmu. Cocok untuk merawat rutinitas dan menyelesaikan yang tertunda.`;
        return { k, ms, mb, tingkat, nilai, alasan, lagi: urut[1] && Math.sign(urut[1][0]) !== Math.sign(urut[0][0]) ? urut[1][1] : '', fokus: FOKUS_BULAN[dewa],
          awal, mulai: BULAN_PENDEK[a.m], label: `${a.d} ${BULAN_PENDEK[a.m]} – ${z.d} ${BULAN_PENDEK[z.m]}` };
      });
    }
    function kalenderHtml(kal, year) {
      const n = t => kal.filter(b => b.tingkat === t).length;
      return `<div class="kal-wrap"><h4 class="font-serif text-lg sm:text-xl font-bold text-ink">Kalender bulan ${year} milikmu</h4>
        <p class="text-sm text-muted mt-1 leading-relaxed">Dibaca dari shio, cabang hari lahir, dan elemen penyeimbangmu. Bulannya mengikuti kalender matahari Tionghoa, dimulai Li Chun ${kal[0].label.split(' – ')[0]} ${year}.</p>
        <p class="kal-kunci mt-3"><span><i class="kal-titik dukung"></i>${n('dukung')} mendukung</span><span><i class="kal-titik biasa"></i>${n('biasa')} biasa</span><span><i class="kal-titik hati"></i>${n('hati')} perlu hati-hati</span></p>
        <ol class="kal">${kal.map(b => `<li class="kal-b ${b.tingkat}"><div class="kal-atas"><span class="kal-tgl">${b.label}</span><span class="kal-cap">${TANDA_BULAN[b.tingkat]}</span></div>
          <div class="kal-nama">Bulan ${b.mb.animal} <span class="font-hanzi" lang="zh">${b.ms.char}${b.mb.char}</span></div>
          <p class="kal-isi">${b.alasan}${b.lagi ? ` <span class="kal-lagi">${b.lagi}</span>` : ''}</p><p class="kal-fokus">Fokus: ${b.fokus}</p></li>`).join('')}</ol></div>`;
    }

    // ===== Kecocokan dua orang =====
    const BOND = [
      b => `${b} terasa setara. Kalian bisa saling mengerti tanpa banyak penjelasan, tetapi juga bisa sama-sama keras kepala.`,
      b => `${b} membuatmu lebih berani bercerita dan berekspresi. Kamu sering ingin memberi lebih untuknya.`,
      b => `${b} adalah seseorang yang ingin kamu jaga. Rasa sayangmu muncul sebagai perhatian, kadang sebagai keinginan mengatur.`,
      b => `${b} membuatmu lebih tertata dan tertantang. Ada kalanya kamu merasa dinilai, meski ia tidak bermaksud begitu.`,
      b => `${b} terasa seperti tempat pulang. Kamu lebih tenang di dekatnya, dan mungkin lebih sering bersandar daripada yang kamu sadari.`
    ];
    const GOD_GROUP = g => [['比肩', '劫财'], ['食神', '伤官'], ['偏财', '正财'], ['七杀', '正官'], ['偏印', '正印']].findIndex(x => x.includes(g));
    const JENIS = {
      pasangan: ['Pasangan', 'Sekali seminggu, tanyakan: "Apa yang membuatmu merasa disayang minggu ini?"'],
      teman: ['Teman', 'Buat satu kebiasaan kecil berdua, sesederhana makan siang sebulan sekali.'],
      keluarga: ['Keluarga', 'Dengarkan satu cerita sampai selesai sebelum memberi nasihat.'],
      rekan: ['Rekan kerja', 'Tuliskan pembagian tugas sebelum mulai, lalu rayakan bersama setelah selesai.']
    };
    const TERTEKAN = ['memikul semuanya sendiri dan enggan meminta tolong', 'mengalah dulu, lalu menyimpan kecewanya', 'tetap terlihat ceria, padahal sedang redup', 'memikirkan satu ucapan berulang kali sendirian', 'diam lebih lama dan menahan ceritanya', 'terus memberi sambil berharap ada yang menyadari', 'bersikap keras atau diam lama ketika terluka', 'menyimpan satu komentar kecil terlalu lama', 'menjauh lebih dulu sebelum sempat bercerita', 'menyerap perasaan orang lain sampai kewalahan'];
    function readBond(A, B, jenis) {
      const na = A.input.nama, nb = B.input.nama, sa = A.bazi.dayPillar.stem, sb = B.bazi.dayPillar.stem;
      const dekat = [], jaga = [];
      let nilai = 0;
      if (Math.abs(sa.id - sb.id) === 5) { nilai += 2; dekat.push(`${A.bazi.dayMaster.nama} dan ${B.bazi.dayMaster.nama} saling tertarik dalam tradisi Bazi. Ada rasa akrab yang sulit dijelaskan.`); }
      const branch = (a, b, baik, buruk, sama) => {
        const r = taiSuiRelations(a, b), h = r.includes('liuhe') || r.includes('sanhe'), k = r.some(x => ['chong', 'xing', 'hai', 'po'].includes(x)) && a !== b;
        if (h) { nilai += k ? 0 : 1; dekat.push(baik); } else if (k) { nilai -= 1; jaga.push(buruk[r.includes('chong') ? 0 : 1]); } else if (a === b) dekat.push(sama);
      };
      const za = A.shio.yearPillar.branch, zb = B.shio.yearPillar.branch;
      branch(za.id, zb.id, `Shio ${za.animal} dan ${zb.animal} harmonis. Ritme dasar kalian mudah bertemu.`, [`Shio ${za.animal} dan ${zb.animal} berhadapan. Kebiasaan yang wajar bagi yang satu bisa mengagetkan yang lain.`, `Shio ${za.animal} dan ${zb.animal} mudah salah paham dalam hal kecil. Bertanyalah sebelum menyimpulkan.`], `Kalian sama-sama Shio ${za.animal}, jadi mudah merasa satu suara.`);
      branch(A.bazi.dayPillar.branch.id, B.bazi.dayPillar.branch.id, 'Hari lahir kalian selaras. Dalam keseharian, kalian mudah menemukan kebiasaan bersama.', ['Hari lahir kalian membawa irama yang berlawanan. Soal jadwal, uang, dan kerapian perlu disepakati, bukan ditebak.', 'Hari lahir kalian mudah bergesekan dalam hal kecil. Lelah yang tidak diucapkan mudah berubah menjadi jarak.'], 'Hari lahir kalian membawa irama yang sama. Cara kalian menjalani hari cenderung mirip.');
      const silang = (P, Q) => { const x = taiSuiRelations(P.shio.yearPillar.branch.id, Q.bazi.dayPillar.branch.id); if (x.includes('liuhe') || x.includes('sanhe')) { nilai += 1; dekat.push(`Shio ${esc(P.input.nama)} selaras dengan hari lahir ${esc(Q.input.nama)}. Kehadirannya mudah terasa menenangkan.`); } };
      silang(A, B); silang(B, A);
      if (!dekat.length) dekat.push('Hari lahir kalian tidak menunjukkan tarikan yang besar. Kedekatan ini dibangun oleh pilihan dan waktu, dan itu justru kuat.');
      if (sa.id === sb.id) jaga.push(`Saat tertekan, kalian sama-sama cenderung ${TERTEKAN[sa.id]}. Bergantianlah menjadi yang lebih dulu bertanya.`);
      else jaga.push(`Saat tertekan, ${esc(na)} cenderung ${TERTEKAN[sa.id]}.`, `Saat tertekan, ${esc(nb)} cenderung ${TERTEKAN[sb.id]}.`);
      const nada = nilai >= 2 ? ['Mudah seirama', 'Banyak hal di antara kalian mengalir tanpa harus dipaksa. Jaga supaya yang mudah tidak dianggap biasa.'] : nilai >= 0 ? ['Saling melengkapi', 'Ada yang mudah di antara kalian, dan ada yang perlu dipelajari. Dari situlah kalian saling melengkapi.'] : ['Butuh banyak bicara', 'Kalian berbeda cara, bukan berbeda niat. Hubungan seperti ini bisa sangat dalam, asal perasaan diucapkan sebelum menumpuk.'];
      return { na, nb, ca: A.bazi.dayMaster.nama, cb: B.bazi.dayMaster.nama, ha: sa.char, hb: sb.char, ea: sa.element, eb: sb.element, nada, jenis: JENIS[jenis][0],
        aKeB: BOND[GOD_GROUP(tenGod(sa, sb))](esc(nb)), bKeA: BOND[GOD_GROUP(tenGod(sb, sa))](esc(na)), dekat, jaga: jaga.slice(0, 4), kebiasaan: JENIS[jenis][1],
        shioA: za, shioB: zb, shioElA: A.shio.yearPillar.stem.element, shioElB: B.shio.yearPillar.stem.element };
    }
    const lowerFirst = t => t.charAt(0).toLowerCase() + t.slice(1);
    let bondBlob = null, bondUrl = '', bondData = null, bondRun = 0;

    // Setiap layar masuk riwayat browser, supaya tombol Kembali di HP tidak keluar dari website
    const layarAwal = history.state && history.state.layar;
    let layar = layarAwal || 'introView';
    if (!layarAwal) history.replaceState({ layar }, '');
    // Hasil diingat selama tab ini terbuka, tidak dikirim ke mana pun
    const ingat = (k, v) => { try { sessionStorage.setItem('astroqi_' + k, v); } catch (_) {} };
    const ambilIngatan = k => { try { return sessionStorage.getItem('astroqi_' + k) || ''; } catch (_) { return ''; } };
    window.addEventListener('popstate', e => {
      let id = (e.state && e.state.layar) || 'introView';
      if (id === 'dashboardView' && !currentData) id = 'introView';
      if (['introView', 'metodeView', 'shioView', 'cepatView'].includes(id)) wantForecast = false;
      showView(id, false);
    });
    function showView(id, catat = true) {
      if (id !== layar) {
        if (catat) history.pushState({ layar: id }, '');
        const langkah = { metodeView: 'isi-tanggal', cepatView: 'hasil-singkat', formView: 'isi-lengkap', dashboardView: 'hasil-lengkap', bondView: 'kecocokan', shioView: 'ramalan-shio' }[id];
        if (langkah && window.va) window.va('pageview', { path: '/langkah/' + langkah });
      }
      layar = id;
      ['introView', 'metodeView', 'shioView', 'cepatView', 'formView', 'dashboardView', 'bondView'].forEach(v => document.getElementById(v).classList.toggle('hidden', v !== id));
      document.body.classList.toggle('di-hasil', id === 'dashboardView');
      document.getElementById('headerActions').classList.toggle('hidden', id !== 'dashboardView');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    let wantForecast = false;
    function openForecast() { wantForecast = true; showView('formView'); }
    function openBond() {
      lupakanAjakan(); aturBond('link');
      let contoh = false; try { contoh = JSON.parse(ambilIngatan('sesi')).contoh; } catch (_) {}
      if (layar === 'cepatView') isiTanggal('bTglA', tglCepat);
      else if (currentData && !contoh) {
        const i = currentData.input;
        isiTanggal('bTglA', i.dateStr);
        isiJam('bJamA', i.jam);
        document.getElementById('bNamaA').value = namaBersih(i.nama);
      }
      showView('bondView');
    }
    function submitBond(e) {
      e.preventDefault();
      const v = k => document.getElementById(k).value.trim();
      const kota = currentData ? currentData.input.tempat : 'Jakarta Pusat';
      const A = computeAstroQi(v('bNamaA'), '', v('bTglA'), kota, v('bJamA'));
      if (bondMode === 'link') { buatLink(A, v('bJenis')); return; }
      if (bondMode === 'terima') { renderBond(readBond(A, pengajak.data, pengajak.jenis)); return; }
      const B = computeAstroQi(v('bNamaB'), '', v('bTglB'), 'Jakarta Pusat', v('bJamB'));
      renderBond(readBond(A, B, v('bJenis')));
    }
    // Kartu kecocokan 9:16, gaya sama dengan kartu Ramalan 2027: logo, dua lukisan shio, lalu isi utama
    const tanpaHtml = t => String(t).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    function drawBond(ctx, c, iA, iB, n = 2, kebiasaan = true) {
      const W = 1080, H = 1920, M = 72, ink = '#1F2421', serif = '"Noto Serif", Georgia, serif', sans = '"Inter", system-ui, sans-serif';
      const lines = (t, w) => { const o = []; let l = ''; t.split(' ').forEach(k => { const m = l ? l + ' ' + k : k; if (ctx.measureText(m).width > w && l) { o.push(l); l = k; } else l = m; }); o.push(l); return o; };
      const text = (t, x, y, w, font, col, lh) => { ctx.font = font; ctx.fillStyle = col; lines(t, w).forEach(l => { ctx.fillText(l, x, y); y += lh; }); return y; };
      const kotak = (x, y, w, h, r, col) => { ctx.fillStyle = col; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); ctx.fill(); };
      ctx.textAlign = 'left'; ctx.fillStyle = '#F6F1E8'; ctx.fillRect(0, 0, W, H);
      gambarLogo(ctx, M, 36, 76); ctx.fillStyle = ink; ctx.font = `700 40px ${serif}`; ctx.fillText('AstroQi', M + 94, 88);
      ctx.textAlign = 'right'; ctx.font = `500 28px ${sans}`; ctx.fillStyle = '#5B645F'; ctx.fillText(`Kecocokan ${c.jenis.toLowerCase()}`, W - M, 86);
      // Dua lukisan shio berdampingan, nama di bawahnya
      [[iA, c.na, c.shioA, c.shioElA, c.ca, W / 4], [iB, c.nb, c.shioB, c.shioElB, c.cb, 3 * W / 4]].forEach(([img, nama, z, el, inti, cx]) => {
        if (img) ctx.drawImage(img, 0, 0, 590, 590, cx - 230, 130, 460, 460);
        ctx.textAlign = 'center'; let u = 42; do { ctx.font = `600 ${u}px ${sans}`; u -= 2; } while (ctx.measureText(nama).width > 440 && u > 24);
        ctx.fillStyle = ink; ctx.fillText(nama, cx, 644);
        ctx.font = `600 30px ${sans}`; ctx.fillStyle = el ? ELEMENT_SHEET[el].warna : ink; ctx.fillText(z ? `${z.animal}${el ? ' ' + el : ''}` : '', cx, 690);
        ctx.font = `400 26px ${sans}`; ctx.fillStyle = '#5B645F'; ctx.fillText(`Inti dirimu: ${inti}`, cx, 730);
      });
      ctx.fillStyle = '#A63A32'; ctx.beginPath(); ctx.arc(W / 2, 360, 30, 0, 7); ctx.fill();
      ctx.fillStyle = '#FBF9F5'; ctx.font = `700 34px ${serif}`; ctx.fillText('&', W / 2, 372);
      ctx.fillStyle = '#D9CDB6'; ctx.fillRect(M, 772, W - 2 * M, 2);
      let s = 76; do { ctx.font = `700 ${s}px ${serif}`; s -= 2; } while (ctx.measureText(c.nada[0]).width > W - 2 * M && s > 40);
      ctx.fillStyle = '#22503F'; ctx.fillText(c.nada[0], W / 2, 868);
      let y = text(c.nada[1], W / 2, 932, W - 2 * M - 40, `400 32px ${sans}`, ink, 47) + 18;
      ctx.textAlign = 'left';
      const blok = (judul, arr, tanda, bg, fg) => {
        ctx.font = `400 30px ${sans}`; const w = W - 2 * M - 112, h = arr.reduce((a, t) => a + lines(t, w).length * 42 + 12, 0) + 96;
        kotak(M, y, W - 2 * M, h, 24, bg);
        ctx.font = `700 38px ${serif}`; ctx.fillStyle = fg; ctx.fillText(judul, M + 34, y + 58); let q = y + 108;
        arr.forEach(t => { if (tanda) { ctx.font = `700 28px ${sans}`; ctx.fillStyle = fg; ctx.fillText(tanda, M + 34, q); } q = text(t, M + (tanda ? 78 : 34), q, tanda ? w : w + 44, `400 30px ${sans}`, ink, 42) + 12; });
        y += h + 24;
      };
      blok('Yang mendekatkan', c.dekat.slice(0, n).map(tanpaHtml), '✓', '#DDE9E3', '#22503F');
      blok('Yang perlu dijaga', c.jaga.slice(0, n).map(tanpaHtml), '✕', '#F4DEDA', '#96322B');
      if (kebiasaan) blok('Kebiasaan kecil untuk kalian', [c.kebiasaan], '', '#EBE2CF', ink);
      ctx.textAlign = 'center'; ctx.fillStyle = ink; ctx.font = `600 30px ${sans}`; ctx.fillText('Cek kecocokan kalian di astroqi.vercel.app', W / 2, H - 60);
      ctx.textAlign = 'left';
      return y;
    }
    async function renderBond(c) {
      bondData = c; bondBlob = null;
      const run = ++bondRun, el = document.getElementById('bondResult'), share = canShareImage();
      const li = arr => arr.map(t => `<li class="py-2.5 border-t border-gold/25 first:border-0">${t}</li>`).join('');
      el.innerHTML = `
        <div class="zen-card rounded-3xl p-6 sm:p-9 fade-in">
          <div class="flex flex-col lg:flex-row gap-8 lg:gap-10">
            <div class="flex-1 space-y-6">
              <div><p class="text-sm text-muted">${esc(c.na)} (${c.ca}) dan ${esc(c.nb)} (${c.cb})</p>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold text-ink mt-1">${c.nada[0]}</h3><p class="font-serif text-base sm:text-lg text-ink mt-3" style="line-height:1.75">${c.nada[1]}</p></div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="text-sm font-semibold text-jade">Bagi ${esc(c.na)}</div><p class="text-sm text-ink mt-2 leading-relaxed">${c.aKeB}</p></div>
                <div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="text-sm font-semibold text-jade">Bagi ${esc(c.nb)}</div><p class="text-sm text-ink mt-2 leading-relaxed">${c.bKeA}</p></div>
              </div>
              <div><h4 class="font-serif text-base font-bold text-jade">Yang mendekatkan</h4><ul class="text-sm text-ink leading-relaxed mt-1">${li(c.dekat)}</ul></div>
              <div><h4 class="font-serif text-base font-bold text-cinnabar">Yang perlu dijaga</h4><ul class="text-sm text-ink leading-relaxed mt-1">${li(c.jaga)}</ul></div>
              <div class="p-5 rounded-2xl bg-gold-soft border border-gold/40"><div class="text-sm font-semibold text-ink">Kebiasaan kecil untuk kalian</div><p class="text-sm text-ink mt-2 leading-relaxed">${c.kebiasaan}</p></div>
              ${c.shioA && c.shioB ? `<p class="text-sm text-muted leading-relaxed">Shio kalian ${c.shioA.animal} dan ${c.shioB.animal}. <a href="/kecocokan-shio-${[c.shioA, c.shioB].sort((x, y) => x.id - y.id).map(z => z.animal.toLowerCase()).join('-')}.html" class="underline underline-offset-4 text-jade font-medium">Baca kecocokan Shio ${c.shioA.animal} dan ${c.shioB.animal}</a></p>` : ''}
              <p class="text-xs text-muted leading-relaxed">Bagan hanya menunjukkan kecenderungan. Cara kalian saling memperlakukan jauh lebih menentukan.</p>
            </div>
            <div class="w-full lg:w-72 shrink-0 space-y-3 mx-auto" style="max-width:360px">
              <img id="bondImg" alt="Kartu kecocokan ${esc(c.na)} dan ${esc(c.nb)}: ${c.nada[0]}" class="w-full rounded-2xl border border-gold/35" style="aspect-ratio:1080/1920;background:#F6F1E8" />
              ${share ? `<button onclick="shareBond()" class="w-full px-5 py-3 rounded-xl text-sm font-semibold bg-jade text-ivory hover:bg-jade/90 transition">${bondMode === 'terima' ? 'Kirim hasilnya ke ' + esc(c.nb) : 'Bagikan'}</button>` : ''}
              <button onclick="downloadBond()" class="w-full px-5 py-3 rounded-xl text-sm font-semibold transition ${share ? 'border border-gold/40 bg-ivory text-ink hover:bg-gold-soft' : 'bg-jade text-ivory hover:bg-jade/90'}">Unduh gambar</button>
              ${tombolWA(bondMode === 'terima' ? `Hasil kecocokan ${c.na} dan ${c.nb} di AstroQi sudah keluar: ${lowerFirst(c.nada[0])}. Mau cek kecocokan dengan orang lain? ${SITE_URL}#kecocokan` : `Hasil kecocokan ${c.na} dan ${c.nb} di AstroQi: ${lowerFirst(c.nada[0])}. Cek kecocokanmu dengan dia: ${SITE_URL}#kecocokan`, bondMode === 'terima' ? 'Kirim hasilnya lewat WhatsApp' : 'Kirim ke WhatsApp', 'w-full', 'bond')}
              ${bondMode === 'terima' ? `<p class="text-sm text-muted leading-relaxed">${esc(c.nb)} belum melihat hasil ini. Kirimkan gambarnya supaya kalian bisa membahasnya bersama.</p>` : ''}
            </div>
          </div>
        </div>
        ${bondMode === 'terima' ? `<div class="rounded-3xl p-6 sm:p-8 mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5" style="background:#2E5E4E"><p class="font-serif text-xl font-bold max-w-xl" style="color:#FBF9F5;line-height:1.45">Kamu baru melihat kalian berdua. Bagaimana dengan dirimu sendiri?</p><div class="flex flex-col sm:flex-row gap-3 shrink-0"><button onclick="giliranku()" class="px-6 min-h-[48px] rounded-xl font-semibold text-base transition hover:opacity-90" style="background:#FBF9F5;color:#1F4538">Lihat hasilku</button><button onclick="ajakLagi()" class="px-6 min-h-[48px] rounded-xl font-semibold text-base transition hover:opacity-90" style="border:1px solid rgba(251,249,245,.55);color:#FBF9F5">Ajak orang lain</button></div></div>` : ''}`;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      await loadFonts(JSON.stringify(c), c.ha + c.hb);
      const [iA, iB] = await Promise.all([muatLukisan(c.shioA.animal), muatLukisan(c.shioB.animal)]);
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
      const ctx = cv.getContext('2d');
      if (!ctx || run !== bondRun) return;
      // Kalau isinya panjang, cukup satu butir per kotak supaya tetap muat 9:16
      if (drawBond(ctx, c, iA, iB) > 1920 - 105 && drawBond(ctx, c, iA, iB, 1) > 1920 - 105) drawBond(ctx, c, iA, iB, 1, false);
      cv.toBlob(b => { if (!b || run !== bondRun) return; bondBlob = b; if (bondUrl) URL.revokeObjectURL(bondUrl); bondUrl = URL.createObjectURL(b); document.getElementById('bondImg').src = bondUrl; }, 'image/jpeg', 0.92);
    }
    const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'astroqi';
    const bondName = () => `kecocokan-${slug(bondData.na)}-${slug(bondData.nb)}.jpg`;
    const shareBond = () => shareImage(bondBlob, bondName(), `Kecocokan kami: ${bondData.nada[0]}. Coba punya kalian di`, downloadBond);
    function downloadBond() { saveImage(bondBlob, bondUrl, bondName()); }

    // ===== Alat bersama untuk gambar =====
    const canShareImage = () => !!(navigator.canShare && window.File && navigator.canShare({ files: [new File(['x'], 'x.png', { type: 'image/png' })] }));
    async function loadFonts(all, hanzi) {
      try {
        await Promise.race([Promise.all([['700 88px "Noto Serif"', all], ['500 34px "Noto Serif"', all], ['700 300px "Noto Serif SC"', hanzi], ['400 29px "Inter"', all], ['500 26px "Inter"', all], ['600 30px "Inter"', all], ['700 28px "Inter"', all]].map(([f, t]) => document.fonts.load(f, t))), new Promise(r => setTimeout(r, 4000))]);
      } catch (_) {}
    }
    async function shareImage(blob, name, text, fallback) {
      if (!blob) { showToast('Gambar masih disiapkan. Coba sebentar lagi.'); return; }
      hitung('bagikan-' + jenisGambar(name));
      try { await navigator.share({ files: [new File([blob], name, { type: blob.type || 'image/png' })], text: `${text} ${SITE_URL}` }); }
      catch (e) { if (e.name !== 'AbortError') fallback(); }
    }
    function saveImage(blob, url, name) {
      if (!blob) { showToast('Gambar masih disiapkan. Coba sebentar lagi.'); return; }
      hitung('simpan-' + jenisGambar(name));
      const a = document.createElement('a'); a.href = url; a.download = name; a.click();
      showToast('Gambar diunduh.');
    }


    // ===== Lembar ringkasan 1 halaman (gambar siap dibagikan) =====
    const TEN_SHORT = {
      '比肩': ['Mandiri dan teguh pada caramu sendiri.', 'Minta tolong pada satu orang sebelum kamu benar-benar lelah.', 'Menutup diri saat merasa diatur.'],
      '劫财': ['Setia kawan dan cepat turun tangan.', 'Tentukan batas waktu dan uang sebelum membantu.', 'Menghitung kebaikan diam-diam, lalu kecewa.'],
      '食神': ['Hangat, santai, dan membuat suasana ringan.', 'Ceritakan yang sebenarnya kepada satu orang dekat.', 'Menutupi sedih dengan bercanda.'],
      '伤官': ['Tajam, kreatif, dan jujur pada pikiranmu.', 'Tuangkan ide menjadi karya, bukan hanya kritik.', 'Bicara saat emosi masih panas.'],
      '偏财': ['Luwes, murah hati, dan jeli melihat peluang.', 'Sisihkan untuk dirimu dulu sebelum berbagi.', 'Berkata ya pada semua ajakan.'],
      '正财': ['Teliti, setia, dan menjaga yang kamu sayangi.', 'Ucapkan rasa sayangmu, jangan hanya dibuktikan.', 'Terlalu cemas soal cukup atau tidak cukup.'],
      '七杀': ['Tenang di saat genting dan pantang mundur.', 'Jadwalkan istirahat seperti kamu menjadwalkan kerja.', 'Terus siaga padahal keadaan sudah aman.'],
      '正官': ['Bertanggung jawab dan bisa dipegang janjinya.', 'Tanyakan apa yang kamu mau, bukan hanya yang seharusnya.', 'Mengulang-ulang satu teguran di kepala.'],
      '偏印': ['Dalam, peka, dan punya sudut pandang sendiri.', 'Jelaskan bahwa kamu butuh waktu sendiri, bukan marah.', 'Menarik diri terlalu lama.'],
      '正印': ['Pengayom yang mendengar dan memaklumi.', 'Berikan pengertian yang sama kepada dirimu sendiri.', 'Memaklumi sampai batasmu dilanggar.']
    };
    const ELEMENT_SHEET = {
      Kayu: { warna: '#2E5E4E', lakukan: 'Tumbuhkan satu kebiasaan baru, sepuluh menit sehari.', hindari: 'Memulai terlalu banyak hal sekaligus.' },
      Api: { warna: '#A63A32', lakukan: 'Luangkan waktu dengan orang yang menghangatkanmu.', hindari: 'Janji besar saat sedang bersemangat.' },
      Tanah: { warna: '#86662F', lakukan: 'Rapikan rutinitas: makan, tidur, dan satu sudut rumah.', hindari: 'Memikul beban yang bukan milikmu.' },
      Logam: { warna: '#4B5552', lakukan: 'Buat batas yang jelas dan lepaskan yang sudah selesai.', hindari: 'Terlalu keras pada diri sendiri.' },
      Air: { warna: '#22394A', lakukan: 'Beri ruang hening dan cukup tidur sebelum memutuskan.', hindari: 'Tenggelam dalam pikiran sendirian.' }
    };
    const TAISUI_SHORT = {
      'Tahun Perubahan': ['Pilih sendiri satu perubahan yang kamu mau.', 'Bertahan hanya karena takut.'],
      'Tahun Cermin': ['Tinjau arah hidupmu dan jaga tidurmu.', 'Keputusan besar karena gelisah.'],
      'Tahun Menjaga Batas': ['Baca ulang perjanjian sebelum setuju.', 'Menghukum diri atas hal yang lewat.'],
      'Tahun Kejujuran Halus': ['Tanyakan langsung, lalu catat kesepakatannya.', 'Menebak isi hati orang lain.'],
      'Tahun Menambal': ['Cek pengeluaran dan sapa teman yang menjauh.', 'Menunda hal kecil sampai besar.'],
      'Tahun Ditemani': ['Terima ajakan bekerja sama.', 'Menolak bantuan karena terbiasa mandiri.'],
      'Tahun Didukung': ['Mulai hal yang lama kamu tunda.', 'Terlena dan lupa kebiasaan baik.'],
      'Tahun Merawat': ['Jaga satu kebiasaan baik sepanjang tahun.', 'Merasa tertinggal saat hidup tenang.']
    };
    const SITE_URL = 'https://astroqi.vercel.app/';
    // Tombol WhatsApp: pesan siap kirim lewat wa.me (HP membuka aplikasi, laptop membuka WhatsApp Web). Tanggal lahir tidak pernah ditulis
    const IKON_WA = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
    const linkWA = t => `https://wa.me/?text=${encodeURIComponent(t)}`;
    // gambar: kunci WA_GAMBAR. Di HP yang bisa membagikan file, tombol mengirim gambar ringkasan beserta teks dan link.
    // Peta lengkap memakai kartu Ramalan 2027 (ada Lakukan, Hindari, dan kalender); hasil singkat memakai kartu shio karena belum ada nama dan kota.
    const tombolWA = (t, label = 'Kirim ke WhatsApp', kelas = '', gambar = '') => `<a href="${esc(linkWA(t))}" target="_blank" rel="noopener" class="tbl-wa ${kelas}"${gambar ? ` data-gambar="${gambar}" data-teks="${esc(t)}" onclick="kirimWA(event)"` : ''}>${IKON_WA}<span>${label}</span></a>`;
    // Hitungan berbagi tanpa data pribadi: dicatat sebagai halaman semu /bagikan/... di Vercel Web Analytics
    const hitung = k => { try { if (window.va) window.va('pageview', { path: '/bagikan/' + k }); } catch (_) {} };
    const jenisGambar = n => /^ramalan-\d/.test(n) ? 'ramalan' : /^kecocokan/.test(n) ? 'kecocokan' : /^astroqi-shio/.test(n) ? 'shio' : 'ringkasan';
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a.tbl-wa, [data-hitung]');
      if (a) hitung(a.dataset.hitung || 'wa-' + (a.dataset.gambar || 'teks'));
    }, true);
    const WA_GAMBAR = {
      cepat: () => [cepatBlob, cepatNama()],
      tahun: () => [yearBlob, yearName()],
      lembar: () => [yearBlob, yearName()],
      bond: () => [bondBlob, bondData ? bondName() : 'kecocokan.jpg']
    };
    // Hanya di layar sentuh: di laptop tombol tetap membuka WhatsApp Web dengan teks dan link
    const bisaKirimGambar = () => canShareImage() && matchMedia('(pointer: coarse)').matches;
    function kirimWA(ev) {
      const a = ev.currentTarget, ambil = WA_GAMBAR[a.dataset.gambar];
      if (!ambil || !bisaKirimGambar()) return;
      const [blob, nama] = ambil();
      ev.preventDefault();
      if (!blob) { showToast('Gambar masih disiapkan. Coba sebentar lagi.'); return; }
      const teks = a.dataset.teks, file = new File([blob], nama, { type: blob.type || 'image/jpeg' });
      // Cadangan: sebagian aplikasi hanya mengambil gambarnya, jadi teks dan link ikut disalin
      try { if (navigator.clipboard) navigator.clipboard.writeText(teks).catch(() => {}); } catch (_) {}
      navigator.share({ files: [file], text: teks }).then(() => showToast('Kalau teksnya tidak ikut, tempel saja. Teks dan link sudah disalin.'), e => {
        if (e && e.name === 'AbortError') return;
        if (!window.open(a.href, '_blank', 'noopener')) location.href = a.href;
      });
    }
    let sheetBlob = null, sheetUrl = '', sheetRun = 0;

    function sheetContent(data) {
      const b = data.bazi, [g1, g2] = b.tenGods.rank, tai = data.taisuiByYear[activeTaiSuiYear], chart = data.ziwei.chart;
      const ming = chart && (chart.palaces[0].stars.length ? chart.palaces[0].stars : chart.palaces[0].borrowed);
      const tahun = tai.relation.badge.split(' • ').pop();
      return {
        nama: data.input.nama, hanzi: b.dayPillar.stem.char, elemen: b.dayPillar.stem.element, citra: b.dayMaster.nama,
        inti: b.dayMaster.inti, kalimat: b.dayMaster.kalimat, tahun: tai.year,
        fakta: [
          ['Shio', `${data.shio.yearPillar.branch.animal} ${data.shio.yearPillar.stem.element}`],
          ['Elemen penyeimbang', b.yongShen],
          ming ? ['Bintang pusat', ming.map(s => STAR_TEXT[s].id).join(' & ')] : ['Kekuatan diri', STRENGTH_TEXT[b.strength].label.replace('Energi diri ', '').replace(/^./, c => c.toUpperCase())],
          [`Tahun ${tai.year}`, tahun]
        ],
        pct: b.pct,
        sisi: [g1, g2].map(g => [TEN_GOD_TEXT[g].nama, TEN_SHORT[g][0]]),
        lakukan: [TEN_SHORT[g1][1], ELEMENT_SHEET[b.yongShen].lakukan, TAISUI_SHORT[tahun][0]],
        hindari: [TEN_SHORT[g1][2], ELEMENT_SHEET[b.dominantElem].hindari, TAISUI_SHORT[tahun][1]]
      };
    }

    function drawSheet(ctx, c, H) {
      const W = 1080, M = 72, ink = '#1F2421', soft = '#59615C', accent = ELEMENT_SHEET[c.elemen].warna;
      const serif = '"Noto Serif", Georgia, serif', sans = '"Inter", system-ui, sans-serif', han = '"Noto Serif SC", "Songti SC", serif';
      const lines = (t, w) => { const out = []; let l = ''; String(t).split(' ').forEach(x => { const n = l ? l + ' ' + x : x; if (ctx.measureText(n).width > w && l) { out.push(l); l = x; } else l = n; }); if (l) out.push(l); return out; };
      const text = (t, x, y, w, font, color, lh) => { ctx.font = font; ctx.fillStyle = color; lines(t, w).forEach(l => { ctx.fillText(l, x, y); y += lh; }); return y; };
      const fit = (t, w, size, min, weight, fam) => { let s = size; do { ctx.font = `${weight} ${s}px ${fam}`; s -= 2; } while (ctx.measureText(t).width > w && s > min); };
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#F6F1E8'; ctx.fillRect(0, 0, W, H);

      // Kepala: warna elemen diri dan aksara Day Master
      ctx.font = `500 34px ${serif}`;
      const intiLines = lines(c.inti, 600), headH = 338 + intiLines.length * 47;
      ctx.fillStyle = accent; ctx.fillRect(0, 0, W, headH);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, headH); ctx.clip();
      ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.font = `700 300px ${han}`; ctx.fillText(c.hanzi, 865, headH / 2 + 125);
      ctx.restore(); ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF'; ctx.font = `700 34px ${serif}`; ctx.fillText('AstroQi', M, 88); const lw = ctx.measureText('AstroQi').width; ctx.font = `500 26px ${sans}`; ctx.fillText('Peta Diri Tionghoa', M + lw + 22, 87);
      fit(c.nama, 600, 46, 28, 500, sans); ctx.fillText(c.nama, M, 176);
      fit(c.citra, 610, 88, 52, 700, serif); ctx.fillText(c.citra, M, 268);
      let y = text(c.inti, M, 338, 600, `500 34px ${serif}`, '#FFFFFF', 47);

      // Empat fakta
      y = headH + 62;
      const cw = (W - 2 * M - 48) / 2; let rowEnd = y;
      c.fakta.forEach(([k, v], i) => {
        const x = M + (i % 2) * (cw + 48), yy = y + Math.floor(i / 2) * 112;
        ctx.font = `500 26px ${sans}`; ctx.fillStyle = soft; ctx.fillText(k, x, yy);
        fit(v, cw, 42, 28, 700, serif); ctx.fillStyle = ink; ctx.fillText(v, x, yy + 52); rowEnd = yy + 52;
      });

      // Sebaran elemen
      y = rowEnd + 46; let x = M; const full = W - 2 * M;
      const ent = Object.entries(c.pct).filter(e => e[1] >= 0.005).sort((a, b) => b[1] - a[1]);
      ent.forEach(([el, v]) => { const w = v * full; ctx.fillStyle = ELEMENT_SHEET[el].warna; ctx.fillRect(x, y, Math.max(2, w - 5), 30); x += w; });
      y += 66; x = M;
      ent.forEach(([el, v]) => { const t = `${el} ${Math.round(v * 100)}%`; ctx.fillStyle = ELEMENT_SHEET[el].warna; ctx.beginPath(); ctx.arc(x + 9, y - 9, 9, 0, 7); ctx.fill(); ctx.font = `500 24px ${sans}`; ctx.fillStyle = ink; ctx.fillText(t, x + 26, y); x += full / 5; });

      // Dua sisi terkuat
      y += 76;
      const e1 = c.sisi.map(([n, t], i) => { const sx = M + i * (cw + 48); fit(n, cw, 38, 28, 700, serif); ctx.fillStyle = accent; ctx.fillText(n, sx, y); return text(t, sx, y + 48, cw, `400 30px ${sans}`, ink, 42); });
      y = Math.max(...e1) + 6;

      // Rekomendasi dan yang perlu dihindari
      const pad = 30, colW = (W - 2 * M - 28) / 2, tw = colW - 2 * pad - 38;
      ctx.font = `400 28px ${sans}`;
      const hOf = arr => arr.reduce((s, t) => s + lines(t, tw).length * 38 + 16, 0);
      const boxH = Math.max(hOf(c.lakukan), hOf(c.hindari)) + 104;
      [[c.lakukan, 'Lakukan', '#DDE9E3', '#22503F', '✓'], [c.hindari, 'Hindari', '#F4DEDA', '#96322B', '✕']].forEach(([arr, ttl, bg, fg, mark], i) => {
        const bx = M + i * (colW + 28);
        ctx.fillStyle = bg; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(bx, y, colW, boxH, 24); else ctx.rect(bx, y, colW, boxH); ctx.fill();
        ctx.fillStyle = fg; ctx.font = `700 38px ${serif}`; ctx.fillText(ttl, bx + pad, y + 58);
        let ty = y + 108;
        arr.forEach(t => { ctx.font = `700 28px ${sans}`; ctx.fillStyle = fg; ctx.fillText(mark, bx + pad, ty); ty = text(t, bx + pad + 38, ty, tw, `400 28px ${sans}`, ink, 38) + 16; });
      });
      y += boxH + 74;

      // Penutup
      ctx.textAlign = 'center';
      y = text(`"${c.kalimat}"`, W / 2, y, W - 2 * M - 60, `italic 500 38px ${serif}`, accent, 52);
      y += 10;
      const fy = Math.max(y + 20, H - 84);
      ctx.fillStyle = ink; ctx.font = `600 30px ${sans}`; ctx.fillText('Buat ringkasanmu di astroqi.vercel.app', W / 2, fy);
      ctx.fillStyle = soft; ctx.font = `400 24px ${sans}`; ctx.fillText('Bagan ini membuka pintunya. Kisahnya, kamu yang menulis.', W / 2, fy + 38);
      ctx.textAlign = 'left';
      return y + 20 + 84;
    }

    async function renderSheetPanel(data) {
      const run = ++sheetRun, c = sheetContent(data);
      const canShare = canShareImage();
      const btn = 'px-5 py-3 rounded-xl text-sm font-semibold transition';
      const primary = 'bg-jade text-ivory hover:bg-jade/90';
      document.getElementById('isiRingkasan').innerHTML = `
        <div class="zen-card rounded-3xl p-5 sm:p-8">
          <div class="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-start justify-center">
            <div class="w-full" style="max-width:420px"><img id="sheetImg" onclick="bukaKartu()" alt="Lembar ringkasan peta dirimu" class="w-full rounded-2xl border border-gold/35" style="aspect-ratio:9/16;background:#F6F1E8;object-fit:contain;cursor:zoom-in" /><p class="no-print text-xs text-muted text-center mt-2"><button type="button" onclick="bukaKartu()" class="underline underline-offset-4 px-2 min-h-[44px]">Ketuk kartu untuk memperbesar</button></p></div>
            <div class="no-print w-full lg:w-72 space-y-4">
              <div><h3 class="font-serif text-xl sm:text-2xl font-bold text-ink">Ringkasanmu dalam 1 lembar</h3>
              <p class="text-sm text-muted mt-2 leading-relaxed">Tanggal lahirmu tidak dicantumkan.</p></div>
              ${canShare ? `<button onclick="shareYear()" class="${btn} ${primary} w-full" style="min-height:52px">Bagikan</button>
              <p class="text-center"><button onclick="downloadYear()" class="text-sm font-medium text-jade underline underline-offset-4 px-3 min-h-[44px]">Simpan gambar</button></p>` : `<button onclick="downloadYear()" class="${btn} ${primary} w-full" style="min-height:52px">Unduh gambar</button>`}
              ${tombolWA(`Aku ${data.bazi.dayMaster.nama} menurut AstroQi. Kamu apa? Cek peta dirimu gratis, cukup dari tanggal lahir: ${SITE_URL}`, 'Kirim ke WhatsApp', 'w-full', 'lembar')}
            </div>
          </div>
        </div>
        <div class="no-print zen-card rounded-3xl p-6 sm:p-7 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div><h3 class="font-serif text-xl font-bold text-ink">Bagaimana denganmu dan dia?</h3><p class="text-sm text-muted mt-1.5 leading-relaxed">Bagianmu sudah terisi. Kirim linknya, dia tinggal mengisi tanggal lahirnya.</p></div>
          <button onclick="openBond()" data-hitung="ajak-dia" class="shrink-0 px-5 py-3 rounded-xl bg-jade text-ivory text-sm font-semibold hover:bg-jade/90 transition">Ajak dia</button>
        </div>
        <details class="zen-card rounded-2xl p-5 mt-6 text-sm">
          <summary class="font-semibold text-ink cursor-pointer">Dari mana hasil ini berasal?</summary>
          <ul class="mt-3 space-y-2 text-muted leading-relaxed list-disc pl-5">
            <li>Pilar Bazi dihitung dari saat pergantian musim yang tepat dan waktu matahari di kota lahirmu.</li>
            <li>Elemen penyeimbang mengikuti tabel musim kitab Qiong Tong Bao Jian.</li>
            <li>Bagan Zi Wei memuat 14 bintang utama, 4 bintang pendamping, dan 4 transformasi.</li>
            <li>Guratan nama memakai hitungan Kangxi dari data huruf Unihan.</li>
            <li>Tafsirnya ditulis ulang oleh AstroQi. Aliran lain bisa membacanya berbeda.</li>
          </ul>
        </details>`;
      const img = document.getElementById('sheetImg');
      img.alt = `Ringkasan ${c.nama}: ${c.citra}. ${c.fakta.map(f => f.join(' ')).join(', ')}. Lakukan: ${c.lakukan.join(' ')} Hindari: ${c.hindari.join(' ')}`;
      // Gambarnya kartu ramalan tahun yang sama dengan tab Ramalan, WhatsApp, dan Story; dipasang saat kartu itu selesai digambar
      if (yearBlob && yearUrl) img.src = yearUrl;
    }

    // Kartu ringkasan bisa diketuk untuk dibaca penuh layar di HP
    function bukaKartu() {
      const src = document.getElementById('sheetImg')?.src;
      if (!src) return;
      const w = document.createElement('div');
      w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', 'Kartu ringkasan');
      w.style.cssText = 'position:fixed;inset:0;z-index:60;background:rgba(16,21,19,.92);overflow:auto;-webkit-overflow-scrolling:touch;padding:56px 12px 24px';
      w.innerHTML = `<button type="button" aria-label="Tutup" style="position:fixed;top:10px;right:10px;width:44px;height:44px;border-radius:9999px;background:#FBF9F5;color:#1F2421;font-size:26px;line-height:44px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.3)">&times;</button><p style="color:#E9E2D3;font-size:13px;text-align:center;margin:0 0 10px">Ketuk gambar untuk memperbesar, ketuk lagi untuk kembali</p><img src="${src}" alt="${esc(document.getElementById('sheetImg').alt)}" style="display:block;width:100%;max-width:720px;height:auto;margin:0 auto;border-radius:16px">`;
      const tutup = () => { w.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc_); };
      const esc_ = e => { if (e.key === 'Escape') tutup(); };
      // Ketuk gambar untuk zoom dua kali lipat di titik yang diketuk, ketuk lagi untuk kembali
      const gb = w.querySelector('img');
      gb.style.cursor = 'zoom-in';
      gb.addEventListener('click', e => {
        const r = gb.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, besar = gb.dataset.besar !== '1';
        gb.dataset.besar = besar ? '1' : ''; gb.style.width = besar ? '200%' : '100%'; gb.style.maxWidth = besar ? 'none' : '720px'; gb.style.cursor = besar ? 'zoom-out' : 'zoom-in';
        if (besar) { w.scrollLeft = gb.offsetLeft + fx * gb.offsetWidth - w.clientWidth / 2; w.scrollTop = gb.offsetTop + fy * gb.offsetHeight - w.clientHeight / 2; }
      });
      w.addEventListener('click', e => { if (e.target === w || e.target.tagName === 'BUTTON') tutup(); });
      document.addEventListener('keydown', esc_);
      document.body.style.overflow = 'hidden'; document.body.appendChild(w); w.querySelector('button').focus();
    }

    // Contoh lembar di halaman depan, digambar dengan mesin yang sama.
    // Baru digambar saat hampir terlihat, dan disimpan lewat toBlob supaya tidak membekukan HP
    async function renderHeroSheet() {
      const img = document.getElementById('heroSheet');
      if (!img || img.dataset.digambar) return;
      img.dataset.digambar = '1';
      try {
        const c = sheetContent(computeAstroQi('Ratna', '', '1998-08-14', 'Bandung', '19:20')), all = JSON.stringify(c);
        await loadFonts(all, c.hanzi);
        const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
        drawSheet(cv.getContext('2d'), c, 1920);
        img.onload = () => { img.style.opacity = '1'; };
        cv.toBlob(b => { if (b) img.src = URL.createObjectURL(b); }, 'image/png');
      } catch (_) {}
    }
    function siapkanHeroSheet() {
      const img = document.getElementById('heroSheet');
      if (!img) return;
      if (!('IntersectionObserver' in window)) { renderHeroSheet(); return; }
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); renderHeroSheet(); } }, { rootMargin: '600px 0px' });
      io.observe(img.parentElement);
    }

    const sheetName = () => `astroqi-${slug(currentData.input.nama)}.png`;
    const shareText = () => `Aku ${currentData.bazi.dayMaster.nama} di AstroQi. Kamu apa?`;
    const shareSheet = () => shareImage(sheetBlob, sheetName(), shareText(), downloadSheet);
    function downloadSheet() { saveImage(sheetBlob, sheetUrl, sheetName()); }

    // ===== Penyimpanan dengan persetujuan (Google Sheet pembuat) =====
    const STORAGE_URL = "https://script.google.com/macros/s/AKfycbzPURnGzlFHx3evMkG_G0_53mZMRODEXyC50P18u27x0e-m5ICe-1hH2l5hzbwxk06P/exec";
    const STORAGE_CONTACT = "doyanstudio@gmail.com";
    const sentRecords = new Set();
    async function saveWithConsent(data) {
      const b = data.bazi, nama = data.input.nama.slice(0, 80);
      const rec = {
        nama, tahun_lahir: Number(data.input.dateStr.slice(0, 4)), kota: data.meta.resolved_city.label.slice(0, 80),
        shio: `${data.shio.yearPillar.branch.animal} ${data.shio.yearPillar.stem.element}`, lambang_diri: b.dayMaster.nama,
        elemen_diri: b.dayPillar.stem.element, penyeimbang: b.yongShen,
        provinsi: data.meta.resolved_city.prov, sisi_terkuat: TEN_GOD_TEXT[b.tenGods.rank[0]].nama, ada_jam: !!data.input.jam
      };
      const key = JSON.stringify(rec);
      if (sentRecords.has(key)) return;
      sentRecords.add(key);
      const kode = Array.from(crypto.getRandomValues(new Uint8Array(8)), n => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join('');
      let ok = false;
      try {
        const r = await fetch(STORAGE_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ setuju: true, kode, ...rec }) });
        ok = (await r.json()).ok === true;
      } catch (_) {}
      if (!ok) { sentRecords.delete(key); showToast('Ringkasan belum tersimpan, tetapi hasilmu tetap lengkap.'); return; }
      const note = document.getElementById('storageNote');
      if (note && currentData === data) note.textContent = `Ringkasanmu tersimpan dengan kode ${kode}. Catat kode ini. Untuk menghapusnya, hubungi ${STORAGE_CONTACT} dan sebutkan kodenya.`;
      if (currentData === data && note) ingat('catatan', note.textContent);
    }

    // ===== Lembar cetak A4: rangkuman kelima metode =====
    function renderPrintSheet(data) {
      const b = data.bazi, dm = b.dayMaster, yr = activeTaiSuiYear, f = yearForecast(data, yr), c = sheetContent(data), chart = data.ziwei.chart, w = data.wuGe, warna = ELEMENT_SHEET[b.dayPillar.stem.element].warna;
      const row = (n, l, t) => `<div class="ps-row"><div><span class="sf">${n}</span><small>${l}</small></div><div>${t}</div></div>`;
      const li = (a, m, k) => a.map(t => `<li><b style="color:${k}">${m}</b><span>${t}</span></li>`).join('');
      const ent = Object.entries(b.pct).filter(e => e[1] >= 0.005).sort((x, y) => y[1] - x[1]);
      const pilar = [b.yearPillar, b.monthPillar, b.dayPillar, b.hourPillar].filter(Boolean).map(p => p.stem.char + p.branch.char).join(' ');
      const tgl = tanggalPanjang(data.input.dateStr);
      let zw = 'Isi jam lahir untuk membuka peta bintang kelahiranmu.';
      if (chart) {
        const m = chart.palaces[0], st = m.stars.length ? m.stars : m.borrowed, ji = chart.huaPalace('ji'), lu = chart.huaPalace('lu');
        zw = `<b>${st.map(x => STAR_TEXT[x].id).join(' & ')}</b> menjadi bintang pusatmu. ${STAR_TEXT[st[0]].ming}${lu ? ` Bakatmu mengalir di ${lu.theme.toLowerCase()}` : ''}${ji ? `, dan titik lembutmu ada di ${ji.theme.toLowerCase()}` : ''}.`;
      }
      document.getElementById('printSheet').innerHTML = `
        <div class="ps-top" style="background:${warna}"><div>
          <p style="font-size:10pt"><span class="sf">AstroQi</span> &nbsp;Peta Diri Tionghoa</p>
          <p style="font-size:13pt;margin-top:5mm">${esc(data.input.nama)}${data.input.hanzi ? ` <span class="font-hanzi">${esc(data.input.hanzi)}</span>` : ''}</p>
          <h2>${dm.nama}</h2><p style="font-size:8.8pt;margin-top:1mm">Lahir ${tgl}${data.input.jam ? `, pukul ${data.input.jam.replace(':', '.')}` : ''}, ${esc(data.meta.resolved_city.label)}</p>
          <p style="margin-top:3mm;font-size:10.4pt;max-width:118mm">${dm.inti}</p></div><div class="hz">${b.dayPillar.stem.char}</div></div>
        <div class="ps-body"><div>
          ${row('Shio', 'Zodiak Tionghoa', `<b>${c.fakta[0][1]}</b>, ${data.shio.profile.archetype.toLowerCase().replace('&', 'dan')}. Yang kamu butuhkan: ${lowerFirst(data.shio.profile.coreNeed)}`)}
          ${row('Bazi', 'Empat Pilar Kelahiran', `<b class="font-hanzi">${pilar}</b>. ${c.sisi.map(([n, t]) => `<b>${n}:</b> ${lowerFirst(t)}`).join(' ')}<div class="ps-bar">${ent.map(([el, v]) => `<i style="width:${v * 100}%;background:${ELEMENT_SHEET[el].warna}"></i>`).join('')}</div><span style="font-size:8.4pt">${ent.map(([el, v]) => `${el} ${Math.round(v * 100)}%`).join(', ')}. Elemen penyeimbang: <b>${b.yongShen}</b>.</span>`)}
          ${row('Zi Wei Dou Shu', 'Peta Bintang Kelahiran', zw)}
          ${row('Wu Ge', 'Analisis Nama', w && !w.hasUnknown ? `${RENGE_TEXT[w.renGeElement]} Angka inti <b>${w.grids[1].val}</b>: ${lowerFirst(w.grids[1].info.text)}` : 'Isi nama Hanzi untuk membuka makna namamu.')}
          ${row('Tai Sui', `Peruntungan ${yr}`, `<b>${f.judul}.</b> ${f.t.desc}<br><b>Bulan yang mendukung:</b> ${f.baik.join(', ')}.`)}
        </div>
        <div class="ps-two"><div style="background:#DDE9E3"><h3 style="color:#22503F">Lakukan</h3><ul>${li([...c.lakukan.slice(0, 2), ...f.lakukan.slice(0, 2)], '✓', '#22503F')}</ul></div>
        <div style="background:#F4DEDA"><h3 style="color:#96322B">Hindari</h3><ul>${li([...c.hindari.slice(0, 2), ...f.hindari.slice(0, 2)], '✕', '#96322B')}</ul></div></div>
        <div class="ps-end"><p class="sf" style="color:${warna}">"${dm.kalimat}"</p><p style="font-size:8.6pt;margin-top:3mm;color:#59615C">Bagan ini membuka pintunya. Kisahnya, kamu yang menulis. astroqi.vercel.app</p></div></div>`;
    }

    function renderLetterPanel(data) {
      const dm = data.bazi.dayMaster, topik = TOPIK[data.input.topik], lelah = ['lelah', 'hati', 'keluarga'].includes(data.input.topik);
      document.getElementById('penutup').innerHTML = `
        <div class="zen-card rounded-3xl p-6 sm:p-9 mt-6">
          <div class="max-w-2xl mx-auto space-y-5">
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-ink">Untuk ${esc(data.input.nama)}</h3>
            ${topik ? `<p class="text-base text-ink leading-relaxed">${topik.buka}</p>` : ''}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="p-5 rounded-2xl bg-jade-soft border border-jade/30"><div class="text-sm font-semibold text-jade">Satu langkah kecil hari ini</div><p class="text-sm text-ink mt-2 leading-relaxed">${LANGKAH_KECIL[data.bazi.yongShen]}</p></div>
              <div class="p-5 rounded-2xl bg-gold-soft border border-gold/40"><div class="text-sm font-semibold text-ink">Pertanyaan untuk kamu simpan</div><p class="text-sm text-ink mt-2 leading-relaxed">${dm.tanya}</p></div>
            </div>
            ${lelah ? '<p class="text-sm text-muted leading-relaxed">Kalau yang kamu rasakan terus berat, ceritakan kepada orang yang kamu percaya atau tenaga profesional. Kamu tidak harus membawanya sendirian.</p>' : ''}
            <div class="no-print pt-4 border-t border-gold/25">
              <p class="text-sm text-ink">Seberapa mirip bacaan ini denganmu? <span class="text-muted">Jawabanmu dikirim tanpa nama.</span></p>
              <div class="flex flex-wrap gap-2 mt-3">${[['ya', 'Sangat mirip'], ['sebagian', 'Sebagian'], ['tidak', 'Kurang pas']].map(([k, t]) => `<button onclick="answerLetter('${k}')" class="px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory text-sm text-ink hover:bg-gold-soft transition">${t}</button>`).join('')}</div>
              <div id="letterReply" class="text-sm text-ink leading-relaxed mt-4" aria-live="polite"></div>
            </div>
          </div>
        </div>` + dailyCard(data);
    }

    // Metode kelima: hubungan shio dengan tahun ini dan tahun depan
    function renderTahunanPanel(data) {
      document.getElementById('panel-tahunan').innerHTML = `
        <div class="zen-card rounded-3xl p-6 sm:p-7 space-y-6">
          <div><h3 class="font-serif text-xl sm:text-2xl font-bold text-ink">Shio ${data.shio.yearPillar.branch.animal} dan tahun yang berjalan</h3>
          <p class="text-sm text-muted mt-1 leading-relaxed">Tai Sui membaca hubungan shiomu dengan shio setiap tahun.</p></div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${[BASE_YEAR, NEXT_YEAR].map(y => { const r = data.taisuiByYear[y].relation, w = r.tone === 'cinnabar' ? 'text-cinnabar' : r.tone === 'jade' ? 'text-jade' : 'text-ink', p = getYearPillar(y);
            return `<div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="text-sm text-muted">${y}, Tahun ${p.branch.animal} ${p.stem.element}</div><div class="font-serif text-lg font-bold ${w} mt-1">${r.badge.split(' • ').pop()}</div><p class="text-sm sm:text-base text-ink mt-2 leading-relaxed">${r.desc}</p><p class="text-xs text-muted mt-3 leading-relaxed">${r.type}. ${r.rule}${r.also.length ? `. Juga: ${r.also.join(', ')}` : ''}</p></div>`; }).join('')}</div>
          <button onclick="activateTab('taisui'); keAwalIsi(true)" class="no-print w-full sm:w-auto px-5 py-3 rounded-xl bg-jade text-ivory text-sm font-semibold hover:bg-jade/90 transition">Lanjut ke Ramalan ${FOCUS_YEAR}</button>
        </div>`;
    }

    let lastFeedback = null;
    function sendFeedback(k) {
      if (lastFeedback === currentData) return;
      lastFeedback = currentData;
      const b = currentData.bazi;
      fetch(STORAGE_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ jenis: 'masukan', jawaban: k, lambang_diri: b.dayMaster.nama, sisi: TEN_GOD_TEXT[b.tenGods.rank[0]].nama, ada_jam: !!currentData.input.jam }) }).catch(() => {});
    }
    function answerLetter(k) {
      sendFeedback(k);
      const b = currentData.bazi, alt = TEN_GOD_TEXT[b.tenGods.rank[1]];
      const second = `Sisi kedua dalam baganmu adalah <strong>${alt.nama}</strong>. ${alt.teks}`;
      document.getElementById('letterReply').innerHTML = k === 'ya'
        ? 'Simpan satu kalimat yang paling mengena, lalu tanyakan kepada dirimu: sejak kapan aku merasa begitu?'
        : k === 'sebagian' ? `Itu wajar. Mungkin sisi ini melengkapinya. ${second}`
        : `Kamu lebih mengenal dirimu daripada bagan mana pun. Coba bandingkan dengan sisi lain ini. ${second}${currentData.input.jam ? '' : ' Menambahkan jam lahir juga bisa mengubah pembacaannya.'}`;
    }

    function renderShioPanel(data) {
      const { yearPillar, profile } = data.shio;
      const beda = data.bazi.yearPillar.branch.id !== yearPillar.branch.id;
      document.getElementById('panel-shio').innerHTML = `
        <div class="zen-card rounded-3xl p-6 sm:p-7 space-y-6">
          <div>
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-ink">Shio ${yearPillar.branch.animal} (${yearPillar.stem.element})</h3>
            <p class="text-xs sm:text-sm text-muted mt-1">Siklus 60 Jiazi: <span class="font-hanzi text-ink">${yearPillar.stem.char}${yearPillar.branch.char}</span> (${yearPillar.stem.pinyin} ${yearPillar.branch.pinyin}) • <strong>${profile.archetype}</strong></p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="text-sm font-semibold text-jade">Kebutuhan Utama</div><p class="text-sm text-ink mt-2 leading-relaxed">${profile.coreNeed}</p></div>
            <div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="text-sm font-semibold text-cinnabar">Pola Saat Tertekan</div><p class="text-sm text-ink mt-2 leading-relaxed">${profile.shadow}</p></div>
            <div class="p-5 rounded-2xl bg-gold-soft border border-gold/40"><div class="text-sm font-semibold text-ink">Pengingat Diri</div><p class="font-serif italic text-sm text-ink mt-2 leading-relaxed">"${profile.reparenting}"</p></div>
          </div>
          <p class="text-sm text-muted leading-relaxed">${YEAR_ELEMENT_TEXT[yearPillar.stem.element]} Shio menggambarkan warna angkatanmu, karena dimiliki semua orang yang lahir di tahun yang sama. Bagian yang lebih pribadi ada di Bazi dan Zi Wei.</p>
          ${beda ? `<p class="text-sm text-ink leading-relaxed p-4 rounded-2xl bg-parchment border border-gold/35">Shio di sini mengikuti Imlek, sedangkan pilar tahun Bazi mengikuti Li Chun, yaitu awal musim semi dalam kalender matahari Tionghoa (sekitar 4 Februari). Karena kamu lahir di antara keduanya, Bazi-mu memakai tahun <strong>${data.bazi.yearPillar.branch.animal}</strong>. Sebagian aliran akan menyebut shiomu demikian juga.</p>` : ''}
        </div>`;
    }

    function renderBaziPanel(data) {
      const b = data.bazi, dm = b.dayMaster, st = STRENGTH_TEXT[b.strength], bm = data.meta.birth;
      const pillarCard = (label, p, inti) => `
        <div class="p-3 sm:p-4 rounded-2xl ${inti ? 'bg-jade-soft border-jade/40' : 'bg-ivory border-gold/30'} border text-center">
          <div class="text-xs text-muted mb-2">${label}</div>
          ${p ? `<div class="font-hanzi text-3xl font-bold text-ink">${p.stem.char}</div>
          <div class="text-xs text-jade font-medium mt-0.5">${p.stem.element} ${p.stem.polarity}</div>
          <div class="my-2 border-t border-gold/25"></div>
          <div class="font-hanzi text-3xl font-bold text-ink">${p.branch.char}</div>
          <div class="text-xs text-muted mt-0.5">${p.branch.animal}</div>` : `<div class="font-hanzi text-3xl text-muted">—</div><p class="text-xs text-muted mt-2 leading-snug">Isi jam lahir untuk membuka pilar ini</p>`}
        </div>`;
      const notes = [];
      if (bm.hasHour) notes.push(`Jam ${data.input.jam.replace(':', '.')} diubah menjadi waktu matahari ${bm.solarLabel} di ${esc(data.meta.resolved_city.label)}, sehingga jatuh pada jam ${b.hourPillar.branch.char} (${b.hourPillar.branch.pinyin}).`);
      if (bm.nearEdge) notes.push('Waktu ini hanya beberapa menit dari batas jam. Jika jam lahirmu perkiraan, coba juga jam sebelum atau sesudahnya.');
      if (data.meta.seasonEdge) notes.push('Kamu lahir di hari pergantian bulan Bazi. Tanpa jam lahir, pilar bulan (dan mungkin tahun) masih bisa berbeda.');
      document.getElementById('panel-bazi').innerHTML = `
        <div class="zen-card rounded-3xl p-6 sm:p-7 space-y-6">
          <h3 class="font-serif text-xl sm:text-2xl font-bold text-ink">Kamu adalah ${dm.nama}</h3>
          <p class="text-base text-ink leading-relaxed max-w-3xl">${dm.sembunyi}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">${b.tenGods.rank.slice(0, 2).map((g, i) => `<div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="text-sm text-muted">${i ? 'Sisi keduamu' : 'Sisi terkuatmu'}</div><div class="font-serif text-lg font-bold text-ink mt-0.5">${TEN_GOD_TEXT[g].nama}</div><p class="text-sm sm:text-base text-ink mt-1.5 leading-relaxed">${TEN_SHORT[g][0]}</p></div>`).join('')}
            <div class="p-5 rounded-2xl bg-jade-soft border border-jade/30"><div class="text-sm text-muted">Elemen penyeimbangmu</div><div class="font-serif text-lg font-bold text-jade mt-0.5">${b.yongShen}</div><p class="text-sm sm:text-base text-ink mt-1.5 leading-relaxed">${LANGKAH_KECIL[b.yongShen]}</p></div></div>
          <details class="rinci"><summary class="px-5 py-3.5 rounded-xl border border-gold/50 bg-ivory text-ink text-sm font-semibold text-center cursor-pointer"><span class="buka">Lihat rincian bagan</span><span class="tutup">Tutup rincian</span></summary><div class="space-y-6 pt-6">
            <p class="text-xs sm:text-sm text-muted">Lambang hari ${b.dayPillar.stem.char} (${b.dayPillar.stem.pinyin}, ${b.dayPillar.stem.element} ${b.dayPillar.stem.polarity}) • lahir di ${b.seasonName} • ${b.hourPillar ? '4 pilar lengkap' : '3 pilar, tanpa jam lahir'}</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${pillarCard('Tahun 年', b.yearPillar)}${pillarCard('Bulan 月', b.monthPillar)}${pillarCard('Hari 日 (dirimu)', b.dayPillar, true)}${pillarCard('Jam 时', b.hourPillar)}</div>
          ${notes.length ? `<p class="text-xs sm:text-sm text-muted leading-relaxed">${notes.join(' ')}</p>` : ''}
          <p class="text-sm sm:text-base text-ink leading-relaxed">Kekuatan utamamu ada pada ${dm.kekuatan}. Kamu paling bisa menjadi diri sendiri ketika mendapat ${dm.butuh}.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${b.tenGods.rank.slice(0, 2).map(g => `<div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="font-serif text-base font-bold text-ink">${TEN_GOD_TEXT[g].nama} <span class="text-xs font-normal text-muted">${TEN_GOD_TEXT[g].id} ${g}</span></div><p class="text-sm text-ink mt-2 leading-relaxed">Yang menolongmu: ${lowerFirst(TEN_SHORT[g][1])} Yang perlu dijaga: ${lowerFirst(TEN_SHORT[g][2])}</p></div>`).join('')}</div>
            ${b.tenGods.missing >= 0 ? `<p class="text-sm text-ink leading-relaxed">${MISSING_TEXT[b.tenGods.missing]}</p>` : ''}
          <div class="space-y-3 pt-2">
            <h4 class="font-serif text-base font-bold text-ink">Sebaran 5 elemen</h4>
            ${Object.entries(b.pct).map(([el, v]) => `<div class="space-y-1"><div class="flex items-center justify-between text-xs"><span class="font-medium text-ink">${el}${el === b.dominantElem ? '<span class="ml-1.5 px-1.5 py-0.5 rounded bg-cinnabar-soft text-cinnabar">Terkuat</span>' : ''}${el === b.yongShen ? '<span class="ml-1.5 px-1.5 py-0.5 rounded bg-jade-soft text-jade">Penyeimbang</span>' : ''}</span><span class="text-muted">${Math.round(v * 100)}%</span></div><div class="w-full h-2.5 rounded-full bg-ivory border border-gold/25 overflow-hidden"><div class="h-full rounded-full ${ELEMENT_META[el].color}" style="width:${Math.round(v * 100)}%"></div></div></div>`).join('')}
          </div>
            <div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="font-serif text-base font-bold text-ink">${st.label}</div><p class="text-sm text-ink mt-2 leading-relaxed">${st.teks}</p></div>
          <p class="text-sm text-ink leading-relaxed">${b.yongReason === 'utama' ? `Untuk ${dm.nama} yang lahir di ${b.seasonName}, kitab Qiong Tong Bao Jian mendahulukan ${b.yongStem} (${b.yongShen}).` : `Untuk ${dm.nama} yang lahir di ${b.seasonName}, pilihan pertama kitab Qiong Tong Bao Jian sudah banyak dalam baganmu, sehingga dipakai pilihan berikutnya: ${b.yongStem} (${b.yongShen}).`}</p>
          <p class="text-xs text-muted leading-relaxed">Elemen penyeimbang (Yong Shen) di sini mengikuti tabel musim dari kitab tersebut. Aliran lain, atau praktisi yang membaca seluruh bagan, bisa memilih elemen berbeda.</p>
          </div></details>
        </div>`;
    }

    const HUA_META = { lu: ['Hua Lu 化禄', 'text-jade', 'Aliran bakat dan kemudahan'], quan: ['Hua Quan 化权', 'text-cinnabar', 'Daya kendali dan tekad'], ke: ['Hua Ke 化科', 'text-ink', 'Kejernihan dan nama baik'], ji: ['Hua Ji 化忌', 'text-cinnabar', 'Titik lembut dan pelajaran'] };

    function renderZiWeiPanel(data) {
      const { siHua, chart } = data.ziwei;
      const panel = document.getElementById('panel-ziwei');
      const huaCards = ['lu', 'quan', 'ke', 'ji'].map(k => {
        const pal = chart && chart.huaPalace(k);
        const extra = pal ? (k === 'lu' ? LU_PALACE[pal.idx] : k === 'ji' ? JI_PALACE[pal.idx] : HUA_META[k][2] + ' paling terasa di wilayah ini.') : HUA_META[k][2] + '.';
        return `<div class="p-5 rounded-2xl bg-ivory border border-gold/30"><div class="text-sm font-semibold ${HUA_META[k][1]}">${HUA_META[k][0]}</div><div class="font-serif text-base font-bold text-ink mt-1">${siHua[k]}${pal ? ` di ${pal.theme}` : ''}</div><p class="text-sm text-muted mt-1.5 leading-relaxed">${extra}</p></div>`;
      }).join('');
      if (!chart) {
        panel.innerHTML = `
          <div class="zen-card rounded-3xl p-6 sm:p-7 space-y-6">
            <div><h3 class="font-serif text-xl sm:text-2xl font-bold text-ink">Zi Wei Dou Shu membutuhkan jam lahir</h3>
            <p class="text-sm text-ink mt-2 leading-relaxed">Letak 12 istana berubah setiap dua jam. Tanpa jam lahir, isinya hanya tebakan, jadi kami tidak menampilkannya. Coba cek buku KIA atau catatan rumah sakit, atau tanyakan kepada orang tua.</p></div>
            <button onclick="resetToForm()" class="px-5 py-3 rounded-xl bg-jade text-ivory text-sm font-medium hover:bg-jade/90 transition">Isi jam lahir</button>
            <div class="space-y-3"><h4 class="font-serif text-base font-bold text-ink">Yang sudah bisa dibaca dari tahun lahirmu</h4><div class="grid grid-cols-1 sm:grid-cols-2 gap-4">${huaCards}</div></div>
          </div>`;
        return;
      }
      const ming = chart.palaces[0], body = chart.palaces.find(p => p.isBody);
      const stars = ming.stars.length ? ming.stars : ming.borrowed;
      panel.innerHTML = `
        <div class="zen-card rounded-3xl p-6 sm:p-7 space-y-6">
          <div><h3 class="font-serif text-xl sm:text-2xl font-bold text-ink">Bintang pusatmu: ${stars.map(x => STAR_TEXT[x].arti).join(' & ')}</h3>
          <p class="text-sm text-muted mt-1">${starNames(stars)}</p></div>
          <p class="text-base text-ink leading-relaxed max-w-3xl">${stars.map((x, i) => i ? STAR_TEXT[x].ming : `Yang paling terasa dari dirimu: ${STAR_TEXT[x].gaya}.`).join(' ')}</p>
          ${data.ziwei.decade ? `<div class="p-5 rounded-2xl bg-gold-soft border border-gold/40"><div class="font-serif text-base font-bold text-ink">Fase hidupmu sekarang: usia ${data.ziwei.decade.from}–${data.ziwei.decade.to}</div><p class="text-xs text-muted mt-1">Zi Wei membaca hidup dalam fase 10 tahunan. Ini fase yang sedang kamu jalani.</p><p class="text-sm text-ink mt-2 leading-relaxed">${DECADE_TEXT[data.ziwei.decade.palace.idx]}</p><p class="text-xs text-muted mt-2">Memakai usia Tionghoa: tahun lahir dihitung sebagai usia 1.</p></div>` : '<p class="text-sm text-muted leading-relaxed">Zi Wei membaca hidup dalam fase 10 tahunan. Isi jenis kelamin di formulir untuk melihat fase yang sedang kamu jalani.</p>'}
          <dl>${[2, 8, 4, 10].map(k => { const p = chart.palaces[k], q = p.stars.length ? p.stars : p.borrowed; return `<div class="sm:grid sm:grid-cols-5 sm:gap-6 py-4 border-t border-gold/30"><dt class="font-serif text-base font-bold text-jade sm:col-span-2">${p.theme}</dt><dd class="text-sm sm:text-base text-ink leading-relaxed mt-1 sm:mt-0 sm:col-span-3">Kamu membawa ${STAR_TEXT[q[0]].gaya}.</dd></div>`; }).join('')}</dl>
          <details class="rinci"><summary class="px-5 py-3.5 rounded-xl border border-gold/50 bg-ivory text-ink text-sm font-semibold text-center cursor-pointer"><span class="buka">Lihat rincian bagan</span><span class="tutup">Tutup rincian</span></summary><div class="space-y-6 pt-6">
            <p class="text-xs sm:text-sm text-muted">Kalender lunar: hari ke-${data.meta.lunar.day}, bulan ke-${data.meta.lunar.month}${data.meta.lunar.isLeap ? ' (kabisat)' : ''}, tahun ${data.meta.lunar.year} • jam ${data.bazi.hourPillar.branch.char} • ${chart.juName}</p>
          <div class="space-y-3 text-sm sm:text-base text-ink leading-relaxed">
            ${ming.stars.length ? '' : '<p>Istana dirimu tidak berisi bintang utama. Dalam tradisi, bintang dari istana seberang dipinjam, sering dibaca sebagai pribadi yang luwes dan mudah dibentuk pengalaman.</p>'}
            ${stars.map((x, i) => `<p><strong>${STAR_TEXT[x].arti}.</strong> Yang jarang terlihat: ${STAR_TEXT[x].diam}. ${lightText(x, ming.stars.length ? ming.branch.id : mod(ming.branch.id + 6, 12))}</p>`).join('')}
            <p>Istana tubuhmu (身宫) berada di <strong>${body.theme}</strong>. ${body.idx === 0 ? 'Karena menyatu dengan istana diri, siapa kamu di dalam dan apa yang kamu lakukan cenderung sejalan.' : 'Seiring usia, wilayah ini biasanya makin penting bagimu.'}</p>
          </div>
          <div class="space-y-3"><h4 class="font-serif text-base font-bold text-ink">Empat transformasi dan letaknya</h4><div class="grid grid-cols-1 sm:grid-cols-2 gap-4">${huaCards}</div></div>
          <div class="space-y-3">
            <h4 class="font-serif text-base font-bold text-ink">12 istana dalam baganmu</h4>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">${chart.palaces.map(p => `<div class="p-3 rounded-xl ${p.idx === 0 ? 'bg-jade-soft border-jade/40' : 'bg-ivory border-gold/30'} border"><div class="flex items-center justify-between"><span class="font-hanzi text-sm font-bold text-jade">${p.hanzi}${p.isBody ? ' · 身' : ''}</span><span class="font-hanzi text-xs text-muted">${p.stem.char}${p.branch.char}</span></div><div class="text-xs text-muted mt-0.5 leading-snug">${p.theme}</div><div class="text-sm font-semibold text-ink mt-1.5 leading-snug">${p.stars.length ? p.stars.map(s => `${STAR_TEXT[s].id} <span class="font-hanzi font-normal">${s}</span>`).join('<br>') : '<span class="font-normal text-muted">Kosong</span>'}</div>${p.minor.length ? `<div class="text-xs text-muted mt-1" title="${p.minor.map(s => MINOR_TEXT[s]).join('; ')}">${p.minor.map(s => MINOR_TEXT[s].split(' —')[0]).join(', ')}</div>` : ''}${p.hua.length ? `<div class="text-xs mt-1">${p.hua.map(h => `<span class="${HUA_META[h.kind][1]}">${HUA_META[h.kind][0]}</span>`).join(' ')}</div>` : ''}</div>`).join('')}</div>
            <p class="text-xs text-muted leading-relaxed">Memuat 14 bintang utama dan 4 bintang pendamping. Bintang-bintang kecil lainnya belum dihitung.</p>
          </div>
          </div></details>
        </div>`;
    }

    // ===== Ramalan tahun =====
    // Menjelang Imlek (mulai Oktober) yang ditampilkan lebih dulu adalah tahun berikutnya
    const FOCUS_YEAR = (() => { const t = new Date(); return t.getFullYear() === BASE_YEAR && t.getMonth() >= 9 ? NEXT_YEAR : BASE_YEAR; })();
    const YEAR_STEM_TEXT = {
      '甲': 'Suasananya seperti pohon yang mulai tumbuh: banyak awal baru, dan butuh keberanian untuk berdiri sendiri.', '乙': 'Suasananya seperti tanaman merambat: kemajuan datang lewat hubungan dan kelenturan, bukan paksaan.',
      '丙': 'Suasananya seperti matahari siang: serba terlihat, cepat, dan ramai.', '丁': 'Suasananya seperti nyala lilin: tidak meledak-ledak, tetapi hangat dan bertahan lama. Yang dirawat pelan akan lebih terlihat hasilnya.',
      '戊': 'Suasananya seperti gunung: stabil, serius, dan menguji daya tahan.', '己': 'Suasananya seperti kebun: hasil mengikuti perawatan, dan hal kecil menentukan.',
      '庚': 'Suasananya seperti logam yang ditempa: tegas, banyak keputusan, dan menuntut ketegasan.', '辛': 'Suasananya seperti permata: yang rapi dan tulus lebih dihargai daripada yang ramai.',
      '壬': 'Suasananya seperti samudra: banyak pergerakan, kabar, dan perubahan arah.', '癸': 'Suasananya seperti hujan halus: tenang di luar, tetapi meresap dan mengubah dari dalam.'
    };
    // Kolom: hubungan, pekerjaan, keuangan, diri. Mengikuti Sepuluh Dewa dari batang tahun
    const YEAR_AREA = {
      '比肩': ['Hubungan yang setara paling menyehatkanmu tahun ini. Beri dan minta ruang tanpa merasa bersalah.', 'Kamu lebih maju saat memimpin bagianmu sendiri. Cocok untuk membangun nama, portofolio, atau usaha pribadi.', 'Andalkan hasil kerjamu sendiri. Tunda dulu usaha patungan yang belum jelas aturannya.', 'Tenagamu cukup besar, tetapi mudah merasa harus kuat sendirian. Izinkan orang lain membantu.'],
      '劫财': ['Teman bisa menjadi lebih dari teman, dan pasangan perlu diperlakukan sebagai kawan. Waspadai orang ketiga dalam bentuk apa pun, termasuk pekerjaan.', 'Kerja tim lebih banyak, begitu juga persaingan. Kamu lebih maju dengan rekan yang jelas pembagian tugasnya.', 'Uang mudah keluar untuk orang lain atau urusan bersama. Pisahkan uang pribadi dan uang patungan.', 'Percaya dirimu naik. Jaga supaya tidak berubah menjadi keras kepala.'],
      '食神': ['Kedekatan tumbuh lewat hal sederhana: makan bersama, tertawa, dan perjalanan pendek. Jangan menunda bicara hanya karena suasananya enak.', 'Kualitas mengalahkan kecepatan. Baik untuk karya, kuliner, pengajaran, atau pekerjaan yang butuh rasa.', 'Rezeki datang perlahan dari keahlian yang kamu nikmati. Waspadai pengeluaran kecil yang sering.', 'Kamu lebih mudah merasa cukup. Jaga pola makan dan jangan terlena.'],
      '伤官': ['Kamu lebih mudah menarik dan mengungkapkan rasa. Hati-hati, ucapan yang spontan juga lebih mudah melukai.', 'Tahun yang baik untuk karya, ide, konten, mengajar, atau memulai usaha kecil. Dengan atasan, pilih cara bicara yang tenang.', 'Penghasilan mengikuti keterampilanmu. Belanja karena suasana hati perlu dibatasi.', 'Pikiran aktif dan sulit berhenti. Tidur cukup menjadi penopang utamamu.'],
      '偏财': ['Pergaulan melebar dan perhatian datang dari banyak arah. Bagi yang berpasangan, jaga kejujuran soal waktu dan uang.', 'Cocok untuk penjualan, jaringan, proyek lepas, atau membuka cabang baru. Jangan mengejar semuanya sekaligus.', 'Uang masuk dan keluar sama cepatnya. Sisihkan dulu sebelum memutar yang lain.', 'Jadwal mudah penuh. Pilih malam tertentu yang tidak boleh diganggu siapa pun.'],
      '正财': ['Perhatianmu pada hubungan lebih nyata: merencanakan, menabung, atau membicarakan masa depan. Jangan sampai cinta terasa seperti daftar tugas.', 'Hasil kerja lebih mudah diukur. Cocok untuk merapikan target, harga, dan kesepakatan.', 'Kesempatan menambah penghasilan lebih terbuka, dan godaan pengeluaran juga lebih besar.', 'Mudah lelah karena mengurus banyak hal. Sisakan waktu yang tidak menghasilkan apa-apa.'],
      '七杀': ['Hubungan diuji oleh tekanan dari luar. Bertengkarlah melawan masalahnya, bukan melawan orangnya.', 'Beban dan kesempatan datang dalam paket yang sama. Keberanianmu terlihat, asal tidak ceroboh.', 'Siapkan dana darurat dan hindari utang untuk hal yang tidak mendesak.', 'Badan dan pikiran mudah siaga terus. Olahraga dan tidur teratur menjadi pelindungmu.'],
      '正官': ['Hubungan diajak naik tingkat atau diperjelas. Yang masih sendiri bisa bertemu orang yang lebih serius.', 'Tanggung jawab dan penilaian bertambah. Peluang naik posisi ada, bersama tekanannya.', 'Pengeluaran wajib lebih terasa: cicilan, pajak, atau kebutuhan keluarga. Siapkan sejak awal tahun.', 'Tubuhmu mudah menyimpan tegang. Jadwalkan istirahat sebelum kamu membutuhkannya.'],
      '偏印': ['Kamu mungkin lebih pendiam dari biasanya. Jelaskan kepada orang terdekat bahwa kamu sedang berpikir, bukan menjauh.', 'Baik untuk riset, keahlian khusus, desain, atau pekerjaan di balik layar. Ide aneh pun layak dicoba kecil-kecilan.', 'Pemasukan bisa datang dari keahlian yang jarang dimiliki orang. Baca syarat dan perjanjian sampai habis.', 'Batinmu peka dan imajinasimu kuat. Batasi waktu memikirkan hal yang sama berulang-ulang.'],
      '正印': ['Kamu lebih butuh ditemani dengan tenang daripada dihibur. Hubungan yang menenteramkan akan terasa makin berharga.', 'Baik untuk belajar, mengambil sertifikat, atau mencari pembimbing. Hasil besarnya mungkin menyusul.', 'Lebih cocok menjaga daripada mengejar. Periksa dokumen, asuransi, dan tabungan.', 'Waktunya memulihkan diri. Jangan merasa bersalah karena melambat.']
    };
    const YEAR_AVOID = {
      '比肩': 'Menolak bantuan karena ingin membuktikan sesuatu.',
      '劫财': 'Mencampur uang dengan pertemanan tanpa catatan.',
      '食神': 'Menunda hal penting karena keadaan terasa nyaman.',
      '伤官': 'Mengumumkan rencana atau kemarahan sebelum dipikir semalam.',
      '偏财': 'Tergiur keuntungan cepat yang tidak bisa kamu jelaskan cara kerjanya.',
      '正财': 'Mengambil terlalu banyak sekaligus karena semuanya tampak menguntungkan.',
      '七杀': 'Melawan semua hal sekaligus, termasuk yang tidak perlu dimenangkan.',
      '正官': 'Berkata sanggup hanya karena takut mengecewakan.',
      '偏印': 'Menyendiri terlalu lama sampai orang terdekat merasa ditinggalkan.',
      '正印': 'Menunggu benar-benar siap sampai kesempatannya lewat.'
    };
    const ELEMENT_YEAR_TIP = {
      Kayu: ['Tambah unsur Kayu: tanaman, jalan pagi, dan belajar hal baru.', 'Memaksakan diri tumbuh lebih cepat dari tenagamu.'], Api: ['Tambah unsur Api: cahaya pagi, gerak badan, dan bertemu orang yang hangat.', 'Mengurung diri terlalu lama saat suasana hati dingin.'],
      Tanah: ['Tambah unsur Tanah: jadwal tetap, makan teratur, dan rumah yang rapi.', 'Berpindah-pindah rencana sebelum yang pertama selesai.'], Logam: ['Tambah unsur Logam: merapikan barang, membuat batas, dan menutup urusan lama.', 'Menyimpan barang, janji, atau hubungan yang sudah selesai.'],
      Air: ['Tambah unsur Air: tidur cukup, minum cukup, dan waktu hening tanpa layar.', 'Terburu-buru memutuskan saat suasana sedang panas.']
    };

    function yearForecast(data, year) {
      const r = yearReading(data, year), p = getYearPillar(year), t = getTaiSuiForYear(data.shio.yearPillar.branch.id, year).relation;
      const g = tenGod(data.bazi.dayPillar.stem, p.stem), yong = data.bazi.yongShen, sejalan = [p.stem.element, p.branch.element].includes(yong);
      const mulai = LUNAR_YEARS[year - 1899].start, akhir = LUNAR_YEARS[year - 1898].start - 1;
      const tgl = n => new Date(Date.UTC(1899, 0, 1) + n * 86400000).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
      const kal = kalenderBulan(data, year), dukung = kal.filter(b => b.tingkat === 'dukung'), hati = kal.filter(b => b.tingkat === 'hati');
      if (dukung.length) r.baik = dukung.map(b => b.label);
      if (hati.length) r.jaga = hati.map(b => b.label);
      const terbaik = dukung.length ? [...dukung].sort((x, y) => y.nilai - x.nilai)[0].label : r.baik[0], terberat = hati.length ? [...hati].sort((x, y) => x.nilai - y.nilai)[0].label : r.jaga[0];
      return { ...r, kal, p, t, area: YEAR_AREA[g], sejalan, yong, rentang: `${tgl(mulai)} sampai ${tgl(akhir)}`, sebutan: `${p.branch.animal} ${p.stem.element}`, suasana: YEAR_STEM_TEXT[p.stem.char],
        lakukan: [r.langkah, t.doTip, ELEMENT_YEAR_TIP[yong][0], r.buka ? `Beri lebih banyak ruang untuk ${r.buka.theme.toLowerCase()}. ${OPEN_AREA[r.buka.idx]}` : 'Pilih satu tujuan utama untuk setahun, lalu tinjau setiap tiga bulan.', `Jadwalkan hal penting pada ${terbaik.replace(/ – /, ' sampai ')}.`],
        terbaik, hindari: [YEAR_AVOID[g], t.avoidTip, ELEMENT_YEAR_TIP[yong][1], r.pelan ? `Mengabaikan urusan ${r.pelan.theme.toLowerCase()}. ${SLOW_AREA[r.pelan.idx]}` : 'Membandingkan langkahmu dengan orang lain.', `Keputusan besar yang terburu-buru pada ${terberat.replace(/ – /, ' sampai ')}.`] };
    }

    let yearBlob = null, yearUrl = '', yearRun = 0;
    // Di HP, bagian rinci dibuka lewat tombol; di layar lebar selalu tampil
    const lebar = window.matchMedia('(min-width: 640px)');
    let ramalanTerbuka = false;
    lebar.addEventListener('change', () => { const d = document.getElementById('yearMore'); if (d) d.open = lebar.matches || ramalanTerbuka; });
    async function renderTaiSuiPanel(data) {
      const yr = activeTaiSuiYear, f = yearForecast(data, yr), run = ++yearRun, share = canShareImage();
      yearBlob = null;
      const btn = y => `<button onclick="switchTaiSuiYear(${y})" class="px-4 py-2.5 text-sm font-medium transition ${yr === y ? 'bg-jade text-ivory' : 'bg-ivory text-ink hover:bg-parchment'}">${y}</button>`;
      const list = (arr, m, c) => arr.map(t => `<li class="flex gap-3"><span class="${c} font-bold shrink-0" aria-hidden="true">${m}</span><span>${t}</span></li>`).join('');
      const box = (cls, t, area, isi) => `<div class="p-5 rounded-2xl border ${cls}"><div class="text-sm text-ink">${t}</div><div class="font-serif text-base font-bold text-ink mt-1">${area}</div><p class="text-sm text-ink mt-1.5 leading-relaxed">${isi}</p></div>`;
      document.getElementById('isiTaisui').innerHTML = `
        <div class="zen-card rounded-3xl p-6 sm:p-8 space-y-7">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="max-w-2xl"><h3 class="font-serif text-2xl sm:text-3xl font-bold text-ink" style="text-wrap:balance">Ramalan ${yr}: ${lowerFirst(f.judul)}</h3>
            <p class="text-sm text-muted mt-2">Tahun ${f.sebutan} <span class="font-hanzi">${f.p.stem.char}${f.p.branch.char}</span>, ${f.rentang}</p></div>
            <div class="no-print inline-flex rounded-xl overflow-hidden border border-gold/40">${btn(BASE_YEAR)}${btn(NEXT_YEAR)}</div>
          </div>
          <div class="space-y-3 text-base text-ink max-w-3xl" style="line-height:1.75"><p>${f.suasana}</p><p>${f.teks}</p>
          <p>${f.sejalan ? `Kabar baiknya, tahun ini membawa ${f.yong}, elemen yang menyeimbangkanmu. Kamu cenderung lebih mudah menemukan irama.` : `Tahun ini tidak membawa ${f.yong}, elemen penyeimbangmu. Kamu perlu menambahkannya sendiri lewat kebiasaan sehari-hari.`}</p></div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-5 sm:p-6 rounded-2xl bg-jade-soft border border-jade/30"><h4 class="font-serif text-lg font-bold text-jade">Yang perlu dilakukan</h4><ul class="mt-3 space-y-3 text-sm sm:text-base text-ink leading-relaxed">${list(f.lakukan, '✓', 'text-jade')}</ul></div>
            <div class="p-5 sm:p-6 rounded-2xl bg-cinnabar-soft border border-cinnabar/30"><h4 class="font-serif text-lg font-bold text-cinnabar">Yang perlu dihindari</h4><ul class="mt-3 space-y-3 text-sm sm:text-base text-ink leading-relaxed">${list(f.hindari, '✕', 'text-cinnabar')}</ul></div>
          </div>
          ${kalenderHtml(f.kal, yr)}
          <details id="yearMore" class="lengkap" ${lebar.matches || ramalanTerbuka ? 'open' : ''}><summary class="px-5 py-3.5 rounded-xl border border-gold/50 bg-ivory text-ink text-sm font-semibold text-center cursor-pointer"><span class="buka">Baca selengkapnya</span><span class="tutup">Tutup sebagian</span></summary><div class="space-y-7 pt-7 sm:pt-0">
          <div><h4 class="font-serif text-lg font-bold text-ink">Empat bidang hidupmu di ${yr}</h4>
            <dl class="mt-2">${['Hubungan', 'Pekerjaan', 'Keuangan', 'Dirimu'].map((k, i) => `<div class="sm:grid sm:grid-cols-5 sm:gap-6 py-4 border-t border-gold/30"><dt class="font-serif text-base font-bold text-jade">${k}</dt><dd class="text-sm sm:text-base text-ink leading-relaxed mt-1 sm:mt-0 sm:col-span-4">${f.area[i]}</dd></div>`).join('')}</dl></div>
          ${f.sorot ? `<div class="grid grid-cols-1 md:grid-cols-3 gap-4">${box('bg-gold-soft border-gold/40', 'Paling disorot', f.sorot.theme, 'Wilayah ini akan paling sering meminta perhatianmu.')}${f.buka ? box('bg-jade-soft border-jade/30', 'Lebih terbuka', f.buka.theme, OPEN_AREA[f.buka.idx]) : ''}${f.pelan ? box('bg-cinnabar-soft border-cinnabar/30', 'Perlu lebih sabar', f.pelan.theme, SLOW_AREA[f.pelan.idx]) : ''}</div>` : `<p class="text-sm text-muted leading-relaxed">Isi jam lahir untuk melihat bidang hidup yang paling disorot di ${yr}.</p>`}
          </div></details>
          <p class="text-xs text-muted leading-relaxed">Anggap bacaan ini teman seperjalanan sepanjang tahun. Langkahnya tetap kamu yang menentukan. Untuk urusan kesehatan, hukum, dan keuangan, tetap tanyakan kepada ahlinya.</p>
        </div>
        <div class="no-print zen-card rounded-3xl p-6 sm:p-7 mt-6 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          <img id="yearImg" alt="Kartu ramalan ${yr} untuk ${esc(data.input.nama)}" class="rounded-2xl border border-gold/35 shrink-0" style="width:200px;aspect-ratio:1080/1920;background:#F6F1E8" />
          <div class="w-full"><h4 class="font-serif text-xl font-bold text-ink">Simpan ramalan ${yr} milikmu</h4><p class="text-sm text-muted mt-1.5 leading-relaxed">Satu gambar berisi tema tahunmu, yang perlu dilakukan, yang perlu dihindari, dan ringkasan dirimu.</p>
          <div class="flex flex-wrap gap-2.5 mt-4"><button onclick="downloadYear()" class="px-6 py-3 min-h-[48px] rounded-xl text-sm font-semibold transition bg-jade text-ivory hover:bg-jade/90">Simpan gambar</button>${share ? `<button onclick="shareYear()" class="px-5 py-3 min-h-[48px] rounded-xl text-sm font-semibold transition border border-gold/40 bg-ivory text-ink hover:bg-gold-soft">Bagikan</button>` : ''}${tombolWA(`Ramalan ${yr}-ku di AstroQi: ${lowerFirst(f.judul)}. Bulan paling mendukung buatku ${f.terbaik.replace(' – ', ' sampai ')}. Lihat punyamu, cukup isi tanggal lahir: ${SITE_URL}`, 'Kirim ke WhatsApp', '', 'tahun')}</div></div>
        </div>`;
      document.getElementById('yearMore').addEventListener('toggle', e => { if (!lebar.matches) ramalanTerbuka = e.target.open; });
      const ring = sheetContent(data), dukung = f.kal.filter(b => b.tingkat === 'dukung').map(b => b.mulai);
      const fakta = [['Inti dirimu', ring.citra], ring.fakta[1], ring.fakta[2], dukung.length ? ['Bulan mendukung', dukung.slice(0, 4).join(', ')] : [`Tahun ${yr}`, ring.fakta[3][1]]];
      await loadFonts(JSON.stringify([f.judul, f.teks, f.lakukan, f.hindari, data.input.nama, fakta, '0123456789']), f.p.branch.char);
      const sp = data.shio.yearPillar, latar = ELEMENT_SHEET[sp.stem.element].warna;
      const [iShio, iEl] = await Promise.all([muatLukisan(sp.branch.animal), muatLambang(sp.stem.element, latar)]);
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
      const ctx = cv.getContext('2d');
      if (!ctx || run !== yearRun) return;
      // Kalau isinya terlalu panjang, saran cukup dua butir supaya ringkasan tetap terbaca
      if (drawYear(ctx, f, data.input.nama, yr, `${sp.branch.animal} ${sp.stem.element}`, iShio, iEl, fakta) > 1920 - 105) drawYear(ctx, f, data.input.nama, yr, `${sp.branch.animal} ${sp.stem.element}`, iShio, iEl, fakta, 2);
      cv.toBlob(b => { if (!b || run !== yearRun) return; yearBlob = b; if (yearUrl) URL.revokeObjectURL(yearUrl); yearUrl = URL.createObjectURL(b); document.getElementById('yearImg').src = yearUrl; const lembar = document.getElementById('sheetImg'); if (lembar) lembar.src = yearUrl; }, 'image/jpeg', 0.92);
    }
    const yearName = () => `ramalan-${activeTaiSuiYear}-${slug(currentData.input.nama)}.jpg`;
    const shareYear = () => shareImage(yearBlob, yearName(), `Ramalan ${activeTaiSuiYear}-ku: ${lowerFirst(yearForecast(currentData, activeTaiSuiYear).judul)}. Lihat punyamu di`, downloadYear);
    function downloadYear() { saveImage(yearBlob, yearUrl, yearName()); }

    const LAMBANG = {"Kayu": "<path d=\"M100 186V96\" fill=\"none\" stroke=\"A\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M100 118C62 118 40 92 38 54C78 54 100 78 100 118Z\" fill=\"A\"/><path d=\"M100 96C100 54 124 26 162 22C164 64 140 94 100 96Z\" fill=\"G\"/><path d=\"M100 158C124 158 144 144 150 120C122 118 102 132 100 158Z\" fill=\"A\"/>", "Api": "<path d=\"M104 12C110 48 158 68 158 122C158 160 132 188 100 188C68 188 42 160 42 124C42 96 60 82 68 60C82 70 88 82 88 96C102 76 108 46 104 12Z\" fill=\"A\"/><path d=\"M102 100C104 120 128 130 128 152C128 168 116 178 100 178C84 178 72 168 72 152C72 136 88 126 102 100Z\" fill=\"G\"/>", "Tanah": "<path d=\"M10 170L74 58L112 122L132 92L190 170Z\" fill=\"A\"/><path d=\"M74 58L52 96L66 90L76 102L88 92L96 95Z\" fill=\"G\"/><path d=\"M30 188H170\" fill=\"none\" stroke=\"G\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"146\" cy=\"48\" rx=\"16\" ry=\"16\" fill=\"G\"/>", "Logam": "<path d=\"M100 14L176 78L100 188L24 78Z\" fill=\"A\"/><path d=\"M100 14L132 78L100 188L68 78Z\" fill=\"G\"/><path d=\"M24 78H176\" fill=\"none\" stroke=\"D\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M68 78L100 14L132 78\" fill=\"none\" stroke=\"D\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "Air": "<path d=\"M100 12C100 12 40 82 40 128C40 164 68 188 100 188C132 188 160 164 160 128C160 82 100 12 100 12Z\" fill=\"A\"/><path d=\"M58 128C72 114 86 114 100 128C114 142 128 142 142 128\" fill=\"none\" stroke=\"G\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M66 154C78 143 89 143 100 154C111 165 122 165 134 154\" fill=\"none\" stroke=\"G\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"};
    // Lambang shio dan elemen sebagai gambar vektor, warnanya mengikuti latar kartu
    const muatLambang = (nama, warna) => new Promise(ok => {
      const i = new Image(), isi = LAMBANG[nama].replace(/"A"/g, '"#FBF9F5"').replace(/"D"/g, `"${warna}"`).replace(/"G"/g, '"#E3C588"');
      i.onload = () => ok(i); i.onerror = () => ok(null);
      i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">${isi}</svg>`);
    });
    // Lukisan shio persegi 590 x 590 (potongan dari gambar pratinjau)
    const muatLukisan = nama => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `/lukis-${nama.toLowerCase()}.jpg`; });
    // Logo AstroQi (kotak gelap dengan bintang emas), sama dengan logo di kepala situs
    function gambarLogo(ctx, x, y, s) {
      const g = ctx.createLinearGradient(x, y, x + s, y + s); g.addColorStop(0, '#1A221F'); g.addColorStop(1, '#101513');
      ctx.save(); ctx.fillStyle = g; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, s, s, s * 0.25); else ctx.rect(x, y, s, s); ctx.fill();
      ctx.strokeStyle = 'rgba(212,175,106,0.45)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.translate(x + s * 0.2, y + s * 0.2); ctx.scale(s * 0.6 / 24, s * 0.6 / 24); ctx.strokeStyle = '#D4AF6A'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.65; ctx.beginPath(); ctx.arc(12, 12, 9.5, 0, 7); ctx.stroke();
      ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(12, 12, 5.5, 0, 7); ctx.stroke();
      ctx.globalAlpha = 1; ctx.fillStyle = '#D4AF6A'; ctx.beginPath(); ctx.moveTo(12, 2.5); [[13.6, 9.4], [20.5, 12], [13.6, 14.6], [12, 21.5], [10.4, 14.6], [3.5, 12], [10.4, 9.4]].forEach(([a, b]) => ctx.lineTo(a, b)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    function drawYear(ctx, f, nama, yr, shio, iShio, iEl, fakta, n = 3) {
      const W = 1080, H = 1920, M = 72, ink = '#1F2421', warna = ELEMENT_SHEET[f.p.stem.element].warna, serif = '"Noto Serif", Georgia, serif', sans = '"Inter", system-ui, sans-serif', han = '"Noto Serif SC", "Songti SC", serif';
      const lines = (t, w) => { const o = []; let l = ''; t.split(' ').forEach(k => { const n = l ? l + ' ' + k : k; if (ctx.measureText(n).width > w && l) { o.push(l); l = k; } else l = n; }); o.push(l); return o; };
      const text = (t, x, y, w, font, c, lh) => { ctx.font = font; ctx.fillStyle = c; lines(t, w).forEach(l => { ctx.fillText(l, x, y); y += lh; }); return y; };
      ctx.textAlign = 'left'; ctx.fillStyle = '#F6F1E8'; ctx.fillRect(0, 0, W, H); const el = ELEMENT_SHEET[shio.split(' ')[1]].warna;
      if (iShio) ctx.drawImage(iShio, 0, 0, 590, 590, 548, 30, 500, 500);
      if (iEl) { [['#E3C588', 46], [el, 41]].forEach(([w, r]) => { ctx.fillStyle = w; ctx.beginPath(); ctx.arc(118, 262, r, 0, 7); ctx.fill(); }); ctx.drawImage(iEl, 89, 233, 58, 58); }
      ctx.textAlign = 'left'; gambarLogo(ctx, M, 36, 76); ctx.fillStyle = ink; ctx.font = `700 40px ${serif}`; ctx.fillText('AstroQi', M + 94, 88); const lw = ctx.measureText('AstroQi').width; ctx.font = `500 26px ${sans}`; ctx.fillText(`Tahun ${f.sebutan}`, M + 94 + lw + 18, 87);
      let s = 44; do { ctx.font = `500 ${s}px ${sans}`; s -= 2; } while (ctx.measureText(nama).width > 470 && s > 24); ctx.fillText(nama, M, 186); ctx.font = `600 36px ${sans}`; ctx.fillStyle = el; ctx.fillText(shio, M + 110, 275); ctx.fillStyle = '#1F2421';
      ctx.font = `700 150px ${serif}`; ctx.fillText(String(yr), M - 6, 450);
      s = 62; do { ctx.font = `700 ${s}px ${serif}`; s -= 2; } while (ctx.measureText(f.judul).width > W - 2 * M && s > 38); ctx.fillStyle = warna; ctx.fillText(f.judul, M, 584); ctx.fillStyle = '#D9CDB6'; ctx.fillRect(M, 616, W - 2 * M, 2);
      let y = text(f.teks, M, 678, W - 2 * M, `400 32px ${sans}`, ink, 47) + 16;
      const blok = (judul, arr, tanda, bg, fg) => {
        ctx.font = `400 30px ${sans}`; const w = W - 2 * M - 112, h = arr.reduce((a, t) => a + lines(t, w).length * 42 + 12, 0) + 96;
        ctx.fillStyle = bg; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(M, y, W - 2 * M, h, 24); else ctx.rect(M, y, W - 2 * M, h); ctx.fill();
        ctx.font = `700 38px ${serif}`; ctx.fillStyle = fg; ctx.fillText(judul, M + 34, y + 58); let q = y + 108;
        arr.forEach(t => { ctx.font = `700 28px ${sans}`; ctx.fillStyle = fg; ctx.fillText(tanda, M + 34, q); q = text(t, M + 78, q, w, `400 30px ${sans}`, ink, 42) + 12; });
        y += h + 24;
      };
      blok('Lakukan', f.lakukan.slice(0, n), '✓', '#DDE9E3', '#22503F'); blok('Hindari', f.hindari.slice(0, n), '✕', '#F4DEDA', '#96322B');
      // Ringkasan diri: isi yang sama dengan lembar Ringkasan di website, dalam empat kotak
      ctx.font = `700 32px ${serif}`; ctx.fillStyle = ink; ctx.fillText('Ringkasan dirimu', M, y + 36);
      const kol = 2, sela = 14, lk = (W - 2 * M - sela) / kol, tk = 112, atas = y + 62;
      fakta.forEach(([lab, isi], i) => {
        const x = M + (i % kol) * (lk + sela), q = atas + Math.floor(i / kol) * (tk + sela);
        ctx.fillStyle = '#EBE2CF'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, q, lk, tk, 20); else ctx.rect(x, q, lk, tk); ctx.fill();
        ctx.fillStyle = '#5B645F'; ctx.font = `500 24px ${sans}`; ctx.fillText(lab, x + 26, q + 42);
        let u = 36; do { ctx.font = `700 ${u}px ${serif}`; u -= 2; } while (ctx.measureText(isi).width > lk - 52 && u > 22);
        ctx.fillStyle = '#22503F'; ctx.fillText(isi, x + 26, q + 88);
      });
      y = atas + 2 * tk + sela;
      ctx.textAlign = 'center'; ctx.fillStyle = ink; ctx.font = `600 30px ${sans}`; ctx.fillText(`Lihat ramalan ${yr} milikmu di astroqi.vercel.app`, W / 2, H - 60); ctx.textAlign = 'left';
      return y;
    }

    function renderWuGePanel(data) {
      const panel = document.getElementById('panel-wuge');
      if (!data.wuGe) {
        panel.innerHTML = `<div class="zen-card rounded-3xl p-8 text-center space-y-4"><div class="w-12 h-12 mx-auto rounded-2xl bg-gold-soft text-gold flex items-center justify-center font-hanzi text-2xl font-bold">名</div><h3 class="font-serif text-xl font-bold text-ink">Wu Ge membaca nama Hanzi</h3><p class="text-sm text-muted max-w-md mx-auto leading-relaxed">Isi <strong>Nama Hanzi</strong> lengkap (marga dan nama) untuk membukanya. Keempat metode lainnya tetap berjalan penuh.</p><div class="flex flex-wrap items-center justify-center gap-2 pt-1"><button onclick="tryExampleHanzi('陳明華')" class="px-4 py-2 rounded-xl bg-jade text-ivory text-xs font-medium hover:bg-jade/90 transition shadow-sm">Coba Contoh: <span class="font-hanzi">陳明華</span></button><button onclick="resetToForm()" class="px-4 py-2 rounded-xl border border-gold/40 bg-ivory text-ink text-xs font-medium hover:bg-gold-soft transition">Isi Hanzi Sendiri</button></div></div>`;
        return;
      }
      const { details, hasUnknown, isCompound, grids, sanCai, sanCaiHarmony } = data.wuGe;
      panel.innerHTML = `
        <div class="zen-card rounded-3xl p-6 sm:p-7 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div><h3 class="font-serif text-xl sm:text-2xl font-bold text-ink">Wu Ge — Analisis Guratan <span class="font-hanzi text-jade">${esc(data.input.hanzi)}</span></h3><p class="text-xs text-muted mt-1">Catatan historis: dirumuskan Kumazaki Ken'o (1918) &amp; diadaptasi Bai Yuguang (1936)${isCompound ? ' • Mode Marga Ganda' : ''}.</p></div>
            <span class="text-xs px-3 py-1 rounded-full ${hasUnknown ? 'bg-gold-soft text-ink border-gold/40' : 'bg-jade-soft text-jade border-jade/25'} border font-medium">${hasUnknown ? 'Ada karakter tidak dikenal' : 'Guratan Kangxi (data Unihan)'}</span>
          </div>
          <p class="text-sm sm:text-base text-ink leading-relaxed">${RENGE_TEXT[data.wuGe.renGeElement]} Nama adalah doa pertama yang kamu terima. Angka di bawah hanya salah satu cara membacanya.</p>
          <div class="flex flex-wrap gap-2">${details.map(d => `<div class="px-3.5 py-2 rounded-xl bg-ivory border border-gold/30 text-xs flex items-center gap-2"><span class="font-hanzi text-xl text-ink">${d.char}</span><div><div class="font-semibold text-ink">${d.stroke} guratan</div><div class="text-xs text-muted">${d.rule}</div></div></div>`).join('')}</div>
          <div class="p-4 rounded-2xl border ${sanCaiHarmony.cls} space-y-1.5"><div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-semibold uppercase tracking-wide">Konfigurasi San Cai (Langit – Manusia – Bumi)</span><span class="font-serif text-base font-bold text-ink">${sanCai.join(' → ')}</span></div><div class="text-xs font-semibold">${sanCaiHarmony.label}</div><p class="text-xs opacity-90 leading-relaxed">${sanCaiHarmony.note}</p></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">${grids.map(g => `<div class="p-4 rounded-2xl bg-ivory border border-gold/30"><div class="flex items-center justify-between"><span class="text-xs font-semibold text-ink">${g.name}</span><span class="font-mono text-sm font-bold text-jade">${g.val}</span></div><div class="text-[11px] text-muted mt-0.5">${g.role}</div><div class="mt-2 pt-2 border-t border-gold/20 text-xs"><span class="font-semibold text-ink">Shu Li #${g.info.num} (${g.info.rating}):</span> <span class="text-muted">${g.info.text}</span></div></div>`).join('')}</div>
        </div>
      `;
    }

    function paintTaiSui(t) {
      const el = document.getElementById('bannerTaiSui');
      el.textContent = t.relation.badge.split(' • ').pop().replace('Tahun ', '');
      el.previousElementSibling.textContent = `Tahun ${t.year}`;
      el.classList.toggle('text-cinnabar', t.relation.tone === 'cinnabar'); el.classList.toggle('text-jade', t.relation.tone === 'jade'); el.classList.toggle('text-ink', t.relation.tone === 'gold');
    }

    function switchTaiSuiYear(yr) {
      if (!currentData) return;
      activeTaiSuiYear = yr;
      paintTaiSui(currentData.taisuiByYear[yr]);
      renderLetterPanel(currentData);
      renderTaiSuiPanel(currentData);
      renderSheetPanel(currentData);
      renderPrintSheet(currentData);
    }

    function tryExampleHanzi(sample) {
      if (!currentData) return;
      document.getElementById('inputHanzi').value = sample;
      renderDashboard(computeAstroQi(currentData.input.nama, sample, currentData.input.dateStr, currentData.input.tempat, currentData.input.jam, currentData.input.topik, currentData.input.gender));
      activateTab('wuge');
      showToast(`Contoh Hanzi ${sample} diterapkan.`);
    }

    function resetToForm() { ringkasTanggal(false); showView('formView'); }

    const PENGANTAR = document.getElementById('formPengantar').textContent;
    function goToFormStep() { showView('formView'); }
    // Form tanggal di halaman depan: beri tahu bagian yang masih kosong
    function tanggalLengkap(id) {
      const el = document.getElementById(id), k = document.getElementById(id + 'Ketik');
      if (!k.checkValidity()) { tampilGalat(k, pesanUntuk(k)); k.focus(); return ''; }
      return /^\d{4}-\d\d-\d\d$/.test(el.value) && el.value >= el.min && el.value <= HARI_INI ? el.value : '';
    }

    // ===== Hasil singkat: cukup tanggal lahir =====
    const RASA = {"Tikus":{"Kayu":["Kepalamu penuh ide, tetapi hanya sedikit orang yang tahu seberapa sering kamu meragukannya. Kamu tersenyum sambil menghitung segala kemungkinan.","Ideku layak didengar sebelum sempurna."],"Api":["Kamu cepat, hangat, dan cepat juga terluka. Yang orang lihat adalah semangatmu. Yang jarang mereka lihat adalah malam ketika kamu mengulang satu percakapan di kepala.","Tidak semua yang kurasakan harus langsung kubalas."],"Tanah":["Kamu mengumpulkan sedikit demi sedikit, karena kamu tahu rasanya kekurangan. Diam-diam kamu lelah menjadi orang yang selalu punya cadangan untuk semua orang.","Aku boleh ditolong, bukan hanya menolong."],"Logam":["Kamu terlihat kuat dan terukur. Padahal ada saat kamu ingin seseorang berkata, sudah, hari ini biar aku yang urus.","Aku tidak harus memenangkan semuanya hari ini."],"Air":["Kamu menangkap maksud orang sebelum mereka selesai bicara. Karena terlalu peka, kamu sering membawa pulang beban yang sebenarnya bukan milikmu.","Aku memilih yang jernih, bukan yang tergesa."]},"Kerbau":{"Kayu":["Kamu bekerja tanpa banyak bicara, lalu terluka ketika tidak ada yang menyadarinya. Bukan ingin dipuji. Kamu hanya ingin dilihat.","Diamku bukan tanda aku baik-baik saja, dan aku boleh mengatakannya."],"Api":["Orang mengenalmu sabar, padahal di dalam ada bara yang kamu jaga bertahun-tahun. Kamu pernah hampir pergi, lalu bertahan demi orang lain.","Aku berjalan menuju hidupku, bukan lari darinya."],"Tanah":["Kamu adalah tempat orang pulang. Namun jarang ada yang bertanya, kamu sendiri pulang ke mana ketika lelah.","Menerima bantuan tidak mengurangi kekuatanku."],"Logam":["Kamu memegang janji bahkan ketika badan sudah meminta berhenti. Kamu keras kepada diri sendiri, karena dulu tidak ada yang menggantikanmu.","Aku boleh meletakkan yang bukan milikku."],"Air":["Kamu tampak tenang, padahal banyak yang kamu tahan. Kamu merasakan perubahan jauh sebelum mengakuinya kepada siapa pun.","Aku bisa berubah tanpa kehilangan diriku."]},"Macan":{"Kayu":["Kamu dibesarkan oleh keberanianmu sendiri. Ketika orang lain ragu, kamu melangkah, lalu menanggung akibatnya tanpa mengeluh.","Yang kurawat hari ini akan menjagaku nanti."],"Api":["Kamu menyala untuk orang yang kamu sayangi. Yang jarang kamu akui, kamu juga takut suatu hari nyala itu habis dan tidak ada yang tinggal.","Aku tetap berharga ketika sedang redup."],"Tanah":["Di balik sikapmu yang berani, ada keinginan sederhana: rumah yang tenang dan orang yang bisa dipercaya. Kamu sudah lama menjaganya sendirian.","Aku kuat, dan aku masih boleh belajar."],"Logam":["Kamu tidak suka diatur, karena kamu tahu harga dari setiap keputusanmu. Orang menyebutmu keras. Mereka belum melihat betapa dalam kamu peduli.","Aku memilih bebanku, bukan sekadar menerimanya."],"Air":["Kamu berani, tetapi hatimu lebih lembut dari yang kamu tunjukkan. Kamu mengingat kebaikan kecil orang selama bertahun-tahun.","Langkah kecil yang kuulang akan membawaku jauh."]},"Kelinci":{"Kayu":["Kamu menjaga perasaan semua orang dengan begitu halus, sampai mereka tidak sadar kamu sedang berkorban. Kamu pun kadang lupa.","Suaraku yang pelan tetap pantas didengar."],"Api":["Kamu lembut, tetapi bukan lemah. Ketika hatimu sudah memilih, kamu bertahan jauh lebih lama daripada yang orang kira.","Aku memilih yang tinggal, bukan yang ramai."],"Tanah":["Kamu mencari rasa aman, karena pernah merasakan tempat yang tidak tenang. Sejak itu, kamu belajar menciptakan ketenangan untuk orang lain.","Aku juga layak merasa aman."],"Logam":["Kamu sopan, rapi, dan jarang merepotkan. Di balik itu ada batas yang lama kamu simpan, dan rasa sakit ketika batas itu dilanggar.","Aku siap, meski masih gemetar."],"Air":["Kamu menyerap suasana ruangan seperti air menyerap warna. Karena itu kamu sering lelah tanpa tahu sebabnya.","Yang kumiliki boleh kujaga dulu untuk diriku."]},"Naga":{"Kayu":["Orang berharap banyak darimu sejak kecil, dan kamu belajar tampil sanggup. Tidak banyak yang tahu betapa sunyinya menjadi orang yang selalu diandalkan.","Selesai lebih berarti daripada sempurna."],"Api":["Kehadiranmu mengubah suasana. Namun setelah semua orang pulang, kamu bertanya dalam hati, siapa yang tetap menyukaimu tanpa cahaya itu.","Aku cukup, bahkan ketika tidak bersinar."],"Tanah":["Kamu membangun untuk jangka panjang dan memikul lebih dari bagianmu. Kamu jarang mengeluh, karena merasa tidak ada yang akan mengerti.","Aku mulai hari ini, meski kecil."],"Logam":["Standarmu tinggi, terutama untuk dirimu sendiri. Satu kegagalan kecil bisa kamu simpan lebih lama daripada sepuluh keberhasilan.","Penilaian orang bukan ukuran nilaiku."],"Air":["Kamu bermimpi besar dan merasakan dengan dalam. Dua hal itu membuatmu sering merasa berbeda, bahkan di tengah keluarga sendiri.","Mimpiku boleh besar, langkahku boleh pelan."]},"Ular":{"Kayu":["Kamu melihat apa yang tersembunyi di balik kata-kata orang. Karena itu kamu memilih diam, dan diammu sering disalahartikan sebagai dingin.","Aku boleh dimengerti tanpa harus menjelaskan semuanya."],"Api":["Kamu tenang di luar, menyala di dalam. Ketika kamu sayang, kamu memberi segalanya. Itu sebabnya kamu sangat berhati-hati memulai.","Aku menjaga nyalaku supaya tidak membakar diriku."],"Tanah":["Kamu belajar mengandalkan diri sendiri terlalu awal. Sekarang kamu pandai bertahan, tetapi masih canggung ketika ada yang tulus ingin menjagamu.","Aku boleh beristirahat di tempat yang aman."],"Logam":["Kamu mengingat detail yang orang lain lupakan, termasuk yang menyakitkan. Memaafkan bagimu bukan soal lupa, melainkan soal berani percaya lagi.","Aku tidak perlu bersembunyi untuk selamat."],"Air":["Firasatmu jarang meleset, dan itu tidak selalu menyenangkan. Kamu sering tahu sebuah akhir sebelum orang lain menyadarinya.","Aku percaya pada pelanku sendiri."]},"Kuda":{"Kayu":["Kamu membawa angin segar ke mana pun kamu datang. Yang jarang terlihat, kamu pergi cepat karena takut lebih dulu ditinggalkan.","Aku boleh tinggal di tempat yang membuatku tumbuh."],"Api":["Kamu hidup dengan penuh, mencintai dengan penuh, dan jatuh pun dengan penuh. Tahun lalu mungkin menguras lebih banyak daripada yang kamu akui.","Berhenti sebentar bukan berarti kalah."],"Tanah":["Kamu ingin bebas, dan kamu juga ingin punya rumah. Sudah lama kamu mengira harus memilih salah satunya.","Rumahku bisa ikut berjalan bersamaku."],"Logam":["Kamu cepat mengambil keputusan, lalu diam-diam menanggung ragunya sendirian. Orang melihat kakimu berlari, bukan hatimu yang lelah.","Kebebasanku tumbuh dari janji yang kupilih sendiri."],"Air":["Kamu mudah akrab dengan siapa saja, tetapi hanya sedikit yang benar-benar mengenalmu. Tawamu sering datang lebih cepat daripada ceritamu.","Aku mau dikenal, bukan hanya disukai."]},"Kambing":{"Kayu":["Kamu merawat orang dengan hal-hal kecil yang jarang disebut. Ketika tidak ada yang membalas, kamu berkata tidak apa-apa, padahal ada yang terasa.","Kelembutanku juga untuk diriku."],"Api":["Perasaanmu dalam dan ingatanmu panjang. Kamu masih menyimpan kata-kata yang mungkin sudah dilupakan oleh orang yang mengucapkannya.","Aku boleh merasa, dan aku akan tetap baik-baik saja."],"Tanah":["Kamu menjadi penengah sejak lama. Semua orang tenang setelah bicara denganmu, lalu kamu pulang membawa gelisah mereka.","Aku boleh dirawat tanpa merasa merepotkan."],"Logam":["Kamu lembut, tetapi punya garis yang tidak bisa dilewati. Kamu sering memberi kesempatan lagi, sampai suatu hari kamu diam dan benar-benar selesai.","Batasku adalah bentuk sayangku pada diri sendiri."],"Air":["Kamu merasakan sedih orang lain sebelum mereka sempat menangis. Tidak heran kamu butuh waktu sendiri untuk kembali menjadi dirimu.","Hatiku bukan tempat menampung semuanya."]},"Monyet":{"Kayu":["Kamu membuat hal sulit tampak mudah. Karena itu, orang jarang bertanya apakah kamu sedang kesulitan.","Aku menyelesaikan satu hal, lalu bernapas."],"Api":["Kamu pandai mencairkan suasana, bahkan ketika hatimu sedang berat. Kadang kamu ingin satu orang saja yang bisa membaca di balik candamu.","Aku boleh serius, dan tetap dicintai."],"Tanah":["Kamu lebih setia daripada yang orang kira. Di balik kelincahanmu, ada keinginan untuk punya satu tempat yang tidak perlu kamu tinggalkan.","Aku bertumbuh tanpa harus berpindah."],"Logam":["Pikiranmu tajam, dan kamu menuntut dirimu selalu punya jawaban. Mengaku tidak tahu terasa lebih berat daripada bekerja dua kali lipat.","Tidak tahu adalah awal, bukan kekurangan."],"Air":["Kamu melihat jalan keluar ketika orang lain hanya melihat dinding. Yang tersulit bagimu adalah duduk diam bersama perasaanmu sendiri.","Aku tidak perlu lari dari yang kurasakan."]},"Ayam":{"Kayu":["Kamu jujur karena kamu peduli. Sayangnya, orang lebih sering mengingat nadamu daripada niat baik di belakangnya.","Aku bisa benar dan tetap lembut."],"Api":["Kamu tampil percaya diri, padahal kamu mempersiapkannya semalaman. Kamu ingin diakui atas usahanya, bukan hanya hasilnya.","Usahaku nyata, meski tidak semua orang melihat."],"Tanah":["Kamu mengurus hal-hal yang orang lain anggap beres dengan sendirinya. Tanpamu banyak yang berantakan, dan kamu tahu itu dalam diam.","Aku boleh menerima pujian tanpa mengecilkannya."],"Logam":["Kamu menuntut dirimu lebih keras daripada siapa pun. Satu kesalahan kecil bisa mengalahkan seratus hal yang sudah kamu lakukan dengan baik.","Cukup baik memang benar-benar cukup."],"Air":["Kamu teliti di luar dan peka di dalam. Kritik orang kamu jawab dengan tenang, lalu kamu pikirkan lagi sebelum tidur.","Aku tidak perlu terlihat baik untuk menjadi baik."]},"Anjing":{"Kayu":["Kamu membela orang lain tanpa berpikir dua kali. Saat kamu yang butuh dibela, kamu malah berkata, tidak usah repot.","Aku juga pantas diperjuangkan."],"Api":["Kesetiaanmu menyala, dan karena itu pengkhianatan kecil pun terasa besar. Kamu memaafkan, tetapi tubuhmu masih mengingatnya.","Aku memilih perjuanganku, dan melepas yang lain."],"Tanah":["Kamu hadir di hari buruk semua orang. Kamu sendiri jarang memberi tahu ketika harimu yang sedang buruk.","Ada yang menjagaku, dan aku mengizinkannya."],"Logam":["Kamu punya rasa keadilan yang kuat, dan lelah melihat orang mengabaikannya. Kamu sering berdiri sendirian untuk hal yang benar.","Aku bisa teguh tanpa terus berjaga."],"Air":["Kamu mencemaskan orang yang kamu sayangi, bahkan ketika mereka baik-baik saja. Kamu menyebutnya kebiasaan. Sebenarnya itu cinta yang tidak tahu cara beristirahat.","Aku boleh tenang, meski belum semuanya pasti."]},"Babi":{"Kayu":["Kamu memberi tanpa mencatat, dan percaya tanpa banyak syarat. Pernah ada yang memanfaatkannya, tetapi kamu tetap memilih menjadi baik.","Kebaikanku punya pintu, dan aku yang memegang kuncinya."],"Api":["Kamu membuat orang merasa diterima dalam hitungan menit. Yang jarang mereka tanyakan, siapa yang membuatmu merasa diterima.","Aku pantas ditemani, bukan hanya dicari."],"Tanah":["Kamu menyimpan kecewa dengan rapi agar tidak menyusahkan siapa pun. Kamu lebih rela mengalah daripada kehilangan kedamaian.","Aku diterima, bahkan ketika aku tidak memberi apa-apa."],"Logam":["Orang mengira kamu santai, padahal kamu memikirkan banyak hal dengan serius. Kamu hanya tidak ingin wajahmu menambah beban mereka.","Tidak yang jujur lebih baik daripada ya yang terluka."],"Air":["Hatimu luas dan mudah tersentuh. Kamu ikut bahagia untuk orang lain dengan tulus, lalu pelan-pelan bertanya kapan giliranmu.","Giliranku boleh datang, dan aku siap menerimanya."]}};
    let tglCepat = '';
    function isiCepat(iso) {
      tglCepat = iso; ingat('cepat', iso);
      const [y, m, d] = iso.split('-').map(Number); ingat('tgl', JSON.stringify({ y, m, d }));
      const p = getYearPillar(solarToLunar(y, m, d).year), h = p.branch.animal, el = p.stem.element, stem = getDayPillar(y, m, d).stem, hari = DAY_MASTER[stem.char], tai = getTaiSuiForYear(p.branch.id, 2027);
      let kalCepat = [];
      try { kalCepat = kalenderBulan(computeAstroQi('', '', iso, 'Jakarta'), 2027); } catch (_) {}
      const btn = 'inline-flex items-center justify-center text-center px-6 min-h-[52px] py-3 rounded-xl text-base font-semibold transition';
      const baris = (n, metode, judul, isi, tutup) => `
          <li class="grid grid-cols-1 sm:grid-cols-12 gap-x-6 gap-y-1 py-6 border-t border-gold/30">
            <div class="sm:col-span-3"><span class="text-base font-semibold ${tutup ? 'text-muted' : 'text-jade'}">${metode}</span></div>
            <div class="sm:col-span-9"><h3 class="font-serif text-xl font-bold ${tutup ? 'text-muted' : 'text-ink'}">${judul}</h3><div class="text-base ${tutup ? 'text-muted' : 'text-ink'} leading-relaxed mt-1.5 max-w-2xl">${isi}</div></div>
          </li>`;
      document.getElementById('cepatView').innerHTML = `
        <button type="button" onclick="kembali()" class="inline-flex items-center min-h-[44px] pr-4 text-sm font-medium text-muted hover:text-ink transition">← Kembali</button>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-center mt-3 lg:mt-6">
          <div class="lg:col-span-4 lg:order-2"><div class="font-hanzi font-bold flex items-center justify-center rounded-3xl lg:mx-auto" lang="zh" aria-hidden="true" style="width:min(100%,clamp(8rem,26vw,18rem));aspect-ratio:1;font-size:clamp(5.2rem,17vw,11.6rem);line-height:1;color:#FBF9F5;background:${ELEMENT_SHEET[stem.element].warna}">${stem.char}</div></div>
          <div class="lg:col-span-8">
            <p class="text-base text-muted">Inti dirimu</p>
            <h2 class="font-serif text-4xl sm:text-5xl font-bold text-ink mt-1" style="line-height:1.16;letter-spacing:-0.02em">${hari.nama}</h2>
            <p class="font-serif text-lg sm:text-xl text-ink mt-5" style="line-height:1.75;text-wrap:pretty">${hari.inti} ${hari.sembunyi}</p>
            <div class="flex flex-col sm:flex-row gap-3 mt-7">
              <button onclick="lanjutLengkap()" class="${btn} bg-jade text-ivory hover:bg-jade/90">Buka peta lengkapku</button>
              <button onclick="openBond()" data-hitung="ajak-dia" class="${btn} border border-gold/50 bg-ivory text-ink hover:bg-gold-soft">Ajak dia cek kecocokan</button>
            </div>
          </div>
        </div>
        <div class="mt-14 sm:mt-16">
          <h2 class="font-serif text-2xl sm:text-3xl font-bold text-ink" style="text-wrap:balance">Tiga dari lima metode sudah terbaca</h2>
          <ul class="mt-7 border-b border-gold/30">${baris(1, 'Shio', `${h} ${el}`, RASA[h][el][0])}${baris(2, 'Bazi', hari.nama, `Kekuatanmu ada pada ${hari.kekuatan}. Kamu paling bisa menjadi diri sendiri ketika mendapat ${hari.butuh}.`)}${baris(3, 'Tai Sui 2027', tai.relation.badge, tai.relation.desc)}${baris(4, 'Zi Wei Dou Shu', 'Menunggu jam lahirmu', 'Peta dua belas wilayah hidup: cinta, karya, rumah, sampai ketenangan batinmu.', true)}${baris(5, 'Wu Ge', 'Menunggu nama Hanzi', 'Makna di balik guratan namamu. Lewati saja kalau tidak punya.', true)}</ul>
          <div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3"><button onclick="lanjutLengkap()" class="${btn} bg-jade text-ivory hover:bg-jade/90 shrink-0">Lengkapi peta diriku</button><p class="text-sm text-muted leading-relaxed">Tinggal nama dan kota lahir. Jam lahir dan nama Hanzi boleh kosong.</p></div>
        </div>
        ${kalCepat.length ? `<div class="zen-card rounded-3xl p-6 sm:p-8 mt-14">${kalenderHtml(kalCepat, 2027)}<p class="text-sm text-muted mt-4 leading-relaxed">Dihitung dari tanggal lahir saja. Kota dan jam lahir di peta lengkap bisa menggeser bulan di sekitar pergantian musim. <a href="/ramalan-harian.html#${h.toLowerCase()}" class="underline underline-offset-4 text-jade font-medium">Lihat ramalan harian shio ${h}</a></p></div>` : ''}
        <div class="zen-card rounded-3xl p-6 sm:p-7 ${kalCepat.length ? 'mt-6' : 'mt-14'} flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          <img id="cepatStoryImg" alt="Kartu Story: shio ${h} ${el} dan inti diri ${hari.nama}" class="rounded-2xl border border-gold/35 shrink-0" style="width:180px;aspect-ratio:9/16;background:#F6F1E8" />
          <div class="w-full"><h3 class="font-serif text-xl font-bold text-ink">Simpan untuk Story</h3><p class="text-sm text-muted mt-1.5 leading-relaxed">Satu gambar 9:16 berisi shio, inti dirimu, dan satu kalimat untukmu. Gambarnya dibuat di perangkatmu sendiri dan tidak dikirim ke mana pun. Tanggal lahirmu tidak ditulis di dalamnya.</p>
          <div class="flex flex-col sm:flex-row gap-2.5 mt-4">${canShareImage() ? `<button onclick="shareCepat()" class="px-5 py-3 min-h-[48px] rounded-xl text-sm font-semibold transition bg-jade text-ivory hover:bg-jade/90">Bagikan ke Story</button><button onclick="downloadCepat()" class="px-5 py-3 min-h-[48px] rounded-xl text-sm font-semibold transition border border-gold/40 bg-ivory text-ink hover:bg-gold-soft">Simpan gambar</button>` : `<button onclick="downloadCepat()" class="px-5 py-3 min-h-[48px] rounded-xl text-sm font-semibold transition bg-jade text-ivory hover:bg-jade/90">Simpan gambar</button>`}${tombolWA(`Aku shio ${h} ${el}, intiku ${hari.nama}. Kamu apa? Cek peta dirimu gratis, cukup dari tanggal lahir: ${SITE_URL}`, 'Kirim ke WhatsApp', '', 'cepat')}</div></div>
        </div>`;
      siapkanCepatStory({ h, el, stem, hari, tai });
    }

    // ===== Kartu Story 9:16 dari hasil singkat, digambar di perangkat sendiri =====
    let cepatRun = 0, cepatBlob = null, cepatUrl = '', cepatInfo = null, cepatIO = null;
    function siapkanCepatStory(info) {
      cepatInfo = info; cepatBlob = null; const run = ++cepatRun;
      const img = document.getElementById('cepatStoryImg');
      if (cepatIO) cepatIO.disconnect();
      if (!('IntersectionObserver' in window)) { renderCepatStory(run); return; }
      cepatIO = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { cepatIO.disconnect(); renderCepatStory(run); } }, { rootMargin: '800px 0px' });
      cepatIO.observe(img);
    }
    async function renderCepatStory(run) {
      const { h, el, stem, hari, tai } = cepatInfo, rasa = RASA[h][el], badge = tai.relation.badge.split(' • ').pop();
      try {
        await loadFonts(JSON.stringify([h, el, hari.nama, rasa, badge, 'AstroQi Shio 2027 astroqi.vercel.app']), stem.char);
        const iShio = await muatLukisan(h);
        if (run !== cepatRun) return;
        const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
        drawCepatStory(cv.getContext('2d'), { h, el, stem, hari, rasa: rasa[0], rasa2: rasa[1], badge }, iShio);
        cv.toBlob(b => {
          if (!b || run !== cepatRun) return;
          cepatBlob = b; if (cepatUrl) URL.revokeObjectURL(cepatUrl); cepatUrl = URL.createObjectURL(b);
          const img = document.getElementById('cepatStoryImg'); if (img) img.src = cepatUrl;
        }, 'image/jpeg', 0.92);
      } catch (_) {}
    }
    function drawCepatStory(ctx, d, iShio) {
      const W = 1080, H = 1920, M = 84, ink = '#1F2421', redup = '#5B645F', merah = '#9C3A2E', jade = '#22503F';
      const serif = '"Noto Serif", Georgia, serif', sans = '"Inter", system-ui, sans-serif', han = '"Noto Serif SC", "Songti SC", serif';
      const lines = (t, w) => { const o = []; let l = ''; t.split(' ').forEach(k => { const n = l ? l + ' ' + k : k; if (ctx.measureText(n).width > w && l) { o.push(l); l = k; } else l = n; }); o.push(l); return o; };
      const ukur = (t, w, font, lh) => { ctx.font = font; return lines(t, w).length * lh; };
      const tulis = (t, x, y, w, font, c, lh) => { ctx.font = font; ctx.fillStyle = c; lines(t, w).forEach(l => { ctx.fillText(l, x, y); y += lh; }); return y; };
      const pas = (t, maks, w, gaya) => { let s = maks; do { ctx.font = `${gaya} ${s}px ${serif}`; s -= 2; } while (ctx.measureText(t).width > w && s > 40); };
      ctx.fillStyle = '#F6F1E8'; ctx.fillRect(0, 0, W, H); ctx.textAlign = 'left';
      // Kepala
      ctx.fillStyle = ink; ctx.font = `700 34px ${serif}`; ctx.fillText('AstroQi', M, 160); const lw = ctx.measureText('AstroQi').width;
      ctx.fillStyle = redup; ctx.font = `500 26px ${sans}`; ctx.fillText('Peta Diri Tionghoa', M + lw + 20, 159);
      ctx.font = `500 34px ${sans}`; ctx.fillText('Shio-ku', M, 262);
      ctx.fillStyle = ink; pas(`${d.h} ${d.el}`, 132, W - 2 * M, '700'); ctx.fillText(`${d.h} ${d.el}`, M - 4, 396);
      ctx.fillStyle = merah; pas(`2027: ${d.badge}`, 54, W - 2 * M, '700'); ctx.fillText(`2027: ${d.badge}`, M, 478);
      // Ukur isi bawah dulu, sisa ruang untuk lukisan
      const lebar = W - 2 * M, fRasa = `400 40px ${serif}`, fKutip = `italic 500 36px ${serif}`;
      const tRasa = ukur(d.rasa, lebar, fRasa, 60), tKutip = ukur(`“${d.rasa2 || ''}”`, lebar - 40, fKutip, 54);
      const kotak = 190, kaki = 300, bawah = 70 + tRasa + 24 + kotak + 30 + tKutip + 40;
      const sisi = Math.max(360, Math.min(640, H - kaki - 516 - bawah));
      if (iShio) ctx.drawImage(iShio, 0, 0, 590, 590, (W - sisi) / 2, 516, sisi, sisi);
      let y = 516 + sisi + 70;
      y = tulis(d.rasa, M, y, lebar, fRasa, ink, 60) + 24;
      // Inti diri (Bazi)
      ctx.fillStyle = '#E8EFEA'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(M, y, lebar, kotak - 30, 28); else ctx.rect(M, y, lebar, kotak - 30); ctx.fill();
      const warna = ELEMENT_SHEET[d.stem.element].warna, kc = 112, kx = M + 24, ky = y + 24;
      ctx.fillStyle = warna; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(kx, ky, kc, kc, 22); else ctx.rect(kx, ky, kc, kc); ctx.fill();
      ctx.fillStyle = '#FBF9F5'; ctx.font = `700 78px ${han}`; ctx.textAlign = 'center'; ctx.fillText(d.stem.char, kx + kc / 2, ky + 86); ctx.textAlign = 'left';
      ctx.fillStyle = redup; ctx.font = `500 28px ${sans}`; ctx.fillText('Inti dirimu menurut Bazi', kx + kc + 32, ky + 40);
      ctx.fillStyle = jade; pas(d.hari.nama, 54, lebar - kc - 90, '700'); ctx.fillText(d.hari.nama, kx + kc + 30, ky + 100);
      y += kotak + 30;
      tulis(`“${d.rasa2 || ''}”`, M + 20, y, lebar - 40, fKutip, jade, 54);
      // Kaki
      ctx.fillStyle = '#D9CDB6'; ctx.fillRect(M, H - kaki, lebar, 2);
      ctx.fillStyle = ink; ctx.font = `400 32px ${sans}`; ctx.fillText('Shio baru satu dari lima metode.', M, H - kaki + 72);
      ctx.font = `400 32px ${sans}`; const awal = 'Baca dirimu di '; ctx.fillText(awal, M, H - kaki + 122); const aw = ctx.measureText(awal).width;
      ctx.fillStyle = jade; ctx.font = `700 32px ${sans}`; ctx.fillText('astroqi.vercel.app', M + aw, H - kaki + 122);
    }
    const cepatNama = () => cepatInfo ? `astroqi-shio-${cepatInfo.h.toLowerCase()}-${cepatInfo.el.toLowerCase()}.jpg` : 'astroqi.jpg';
    const shareCepat = () => shareImage(cepatBlob, cepatNama(), cepatInfo ? `Aku ${cepatInfo.h} ${cepatInfo.el}, intiku ${cepatInfo.hari.nama}. Kamu apa?` : 'AstroQi', downloadCepat);
    function downloadCepat() { saveImage(cepatBlob, cepatUrl, cepatNama()); }
    // Tanggal yang sudah diisi cukup ditampilkan, tidak perlu diisi ulang
    function ringkasTanggal(ya) {
      const v = document.getElementById('inputTanggal').value; ya = ya && !!v;
      document.getElementById('tglRingkas').classList.toggle('hidden', !ya); document.getElementById('tglLengkap').classList.toggle('hidden', ya);
      if (ya) document.getElementById('tglRingkasTeks').textContent = tanggalPanjang(v);
    }
    function lanjutLengkap() {
      isiTanggal('inputTanggal', tglCepat);
      document.getElementById('formPengantar').textContent = 'Tinggal nama dan kota lahirmu.';
      ringkasTanggal(true);
      goToFormStep();
    }

    // ===== Ajakan kecocokan =====
    // Link hanya membawa nama, shio, dan lambang hari lahir. Unsur lain sengaja tidak ikut,
    // karena gabungannya bisa dipakai menebak tanggal lahir
    const JENIS_URUT = ['pasangan', 'teman', 'keluarga', 'rekan'];
    const namaBersih = t => String(t).replace(/[^\p{L}\p{M} .'’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 30);
    let bondMode = 'link', pengajak = null, linkAjak = '';
    function kodeAjak(A, jenis) {
      const b = A.bazi;
      return [b.dayPillar.stem.id, b.dayPillar.branch.id, A.shio.yearPillar.branch.id, JENIS_URUT.indexOf(jenis)].map(n => n.toString(36)).join('') + '-' + encodeURIComponent(namaBersih(A.input.nama) || 'Teman').replace(/'/g, '%27').replace(/\./g, '%2E');
    }
    function bacaAjak(hash) {
      const c = /^#ajak=([0-9a-b]{4})-(.+)$/.exec(hash || '');
      if (!c) return null;
      const [st, hr, th, je] = [...c[1]].map(x => parseInt(x, 36));
      let nama = ''; try { nama = namaBersih(decodeURIComponent(c[2])); } catch (_) {}
      if (!nama || st > 9 || st % 2 !== hr % 2 || je > 3) return null;
      return { jenis: JENIS_URUT[je], data: { input: { nama }, shio: { yearPillar: { branch: BRANCHES[th] } }, bazi: { dayPillar: { stem: STEMS[st], branch: BRANCHES[hr] }, dayMaster: DAY_MASTER[STEMS[st].char] } } };
    }
    function aturBond(mode) {
      bondMode = mode;
      const el = id => document.getElementById(id), terima = mode === 'terima', berdua = mode === 'berdua';
      el('bondResult').innerHTML = '';
      el('bondDia').classList.toggle('hidden', !berdua); el('bondDia').disabled = !berdua;
      el('bondOrang').classList.toggle('sm:grid-cols-2', berdua);
      el('bondJenis').classList.toggle('hidden', terima); el('bondPilih').classList.toggle('hidden', terima);
      document.querySelectorAll('input[name="caraBond"]').forEach(r => { r.checked = r.value === mode; });
      el('bondJudul').textContent = terima ? `${pengajak.data.input.nama} ingin tahu kecocokan kalian` : 'Kamu dan dia';
      el('bondTeks').textContent = terima ? `Bagian ${pengajak.data.input.nama} sudah terisi. Isi tanggal lahirmu, dan hasilnya langsung keluar. Tanggal lahirmu tidak dikirim ke mana pun, termasuk kepada ${pengajak.data.input.nama}.` : 'Lihat apa yang mendekatkan kalian dan apa yang perlu dijaga.';
      el('bondKirim').textContent = terima ? 'Lihat kecocokan kami' : berdua ? 'Lihat kecocokan' : 'Buat link untuk dia';
      el('bondAman').textContent = berdua ? 'Data kalian berdua tidak dikirim ke mana pun.' : 'Link memuat namamu, shio, dan lambang hari lahirmu. Tanggal dan jam lahir tidak ditulis di dalamnya.';
      el('bondAman').classList.toggle('hidden', terima); if (el('bondShioLink')) el('bondShioLink').classList.toggle('hidden', terima); el('bondOrang').style.marginTop = terima ? '0' : '';
    }
    function bukaAjakan() {
      const a = bacaAjak(location.hash);
      if (!a) return false;
      pengajak = a; aturBond('terima'); showView('bondView', false); history.replaceState({ layar: 'bondView' }, '');
      return true;
    }
    function lupakanAjakan() { if (/^#ajak=/.test(location.hash)) history.replaceState(history.state, '', location.pathname); pengajak = null; }
    const pesanAjak = () => `Aku penasaran seberapa cocok kita. Bagianku sudah kuisi, sekarang giliranmu. Cukup isi tanggal lahirmu:`;
    function buatLink(A, jenis) {
      linkAjak = `${SITE_URL}ajak.html#ajak=${kodeAjak(A, jenis)}`;
      const btn = 'inline-flex items-center justify-center text-center w-full px-5 min-h-[48px] rounded-xl text-base font-semibold transition', dua = 'border border-gold/50 bg-ivory text-ink hover:bg-gold-soft', el = document.getElementById('bondResult');
      el.innerHTML = `
        <div class="max-w-3xl mx-auto zen-card rounded-3xl p-6 sm:p-8 fade-in">
          <h3 class="font-serif text-2xl font-bold text-ink">Linkmu sudah siap</h3>
          <p class="text-base text-muted mt-2 leading-relaxed">Kirim ke dia. Begitu dia mengisi tanggal lahirnya, kecocokan kalian langsung terbuka di layarnya. Minta dia membagikan hasilnya kepadamu.</p>
          <div class="p-5 rounded-2xl bg-jade-soft mt-5"><p class="text-base text-ink leading-relaxed">${pesanAjak()}</p><p class="text-sm text-jade mt-2 break-all">${esc(linkAjak)}</p></div>
          <div class="grid grid-cols-1 sm:grid-cols-${navigator.share ? 3 : 2} gap-3 mt-5">
            <a href="https://wa.me/?text=${encodeURIComponent(`${pesanAjak()} ${linkAjak}`)}" target="_blank" rel="noopener" data-hitung="link-ajakan-wa" class="${btn} bg-jade text-ivory hover:bg-jade/90">Kirim lewat WhatsApp</a>
            ${navigator.share ? `<button type="button" onclick="bagikanAjak()" data-hitung="link-ajakan-lain" class="${btn} ${dua}">Aplikasi lain</button>` : ''}
            <button type="button" onclick="salinAjak()" data-hitung="link-ajakan-salin" class="${btn} ${dua}">Salin link</button>
          </div>
        </div>`;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function bagikanAjak() { navigator.share({ text: pesanAjak(), url: linkAjak }).catch(() => {}); }
    async function salinAjak() {
      try { await navigator.clipboard.writeText(`${pesanAjak()} ${linkAjak}`); showToast('Pesan dan link disalin.'); }
      catch (_) { showToast('Belum bisa menyalin otomatis. Tekan lama pada link untuk menyalin.'); }
    }
    function giliranku() {
      const n = document.getElementById('bNamaA').value, t = document.getElementById('bTglA').value, j = document.getElementById('bJamA').value;
      lupakanAjakan(); isiCepat(t); document.getElementById('inputNama').value = n; isiJam('inputJam', j); showView('cepatView');
    }
    function ajakLagi() { lupakanAjakan(); aturBond('link'); window.scrollTo({ top: 0, behavior: 'smooth' }); }

    function kembali() { if (pengajak && layar === 'bondView') { lupakanAjakan(); showView('introView'); } else history.back(); }

    function showToast(msg) {
      const toast = document.getElementById('astroqiToast');
      toast.textContent = msg;
      toast.classList.remove('opacity-0');
      clearTimeout(toast._t);
      toast._t = setTimeout(() => toast.classList.add('opacity-0'), 2400);
    }

    const TAB_SEMUA = ['ringkasan', 'shio', 'bazi', 'ziwei', 'wuge', 'tahunan', 'taisui'];
    const TAB_ORDER = TAB_SEMUA;
    let currentTabIndex = 0;

    function activateTab(tabKey) {
      const idx = TAB_ORDER.indexOf(tabKey);
      if (idx === -1) return;
      currentTabIndex = idx;
      ingat('tab', tabKey);
      document.querySelectorAll('.tab-btn').forEach(b => {
        const isActive = b.getAttribute('data-tab') === tabKey;
        b.classList.toggle('active', isActive);
        if (isActive && b.scrollIntoView) {
          b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.toggle('hidden', p.id !== `panel-${tabKey}`);
      });
      document.getElementById('bagikanAtas').classList.toggle('hidden', tabKey === 'ringkasan');
      const label = document.getElementById('tabStepLabel');
      const prevBtn = document.getElementById('prevTabBtn');
      const nextBtn = document.getElementById('nextTabBtn');
      if (label) label.textContent = `${idx + 1} / ${TAB_ORDER.length}`;
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx === TAB_ORDER.length - 1;
    }

    const THEME_KEY = 'astroqi_night_zen';

    function applyNightZen(enabled) {
      document.body.classList.toggle('night-zen', enabled);
      const icon = document.getElementById('themeIcon');
      if (icon) icon.textContent = enabled ? '☀️' : '🌙';
    }

    function toggleNightZen() {
      const next = !document.body.classList.contains('night-zen');
      applyNightZen(next);
      try { localStorage.setItem(THEME_KEY, next ? '1' : '0'); } catch (_) {}
      showToast(next ? 'Mode gelap aktif.' : 'Mode terang aktif.');
    }

    try { if (localStorage.getItem(THEME_KEY) === '1') applyNightZen(true); } catch (_) {}

    // Setelah berganti tab, tampilkan awal isinya, bukan bagian tengah
    function keAwalIsi(paksa = false) {
      const nav = document.querySelector('.sticky-tabs');
      const atas = Math.round(nav.nextElementSibling.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 72);
      if (paksa || window.scrollY > atas) window.scrollTo({ top: atas, behavior: 'instant' });
    }

    function stepTab(dir) {
      const nextIdx = Math.max(0, Math.min(TAB_ORDER.length - 1, currentTabIndex + dir));
      activateTab(TAB_ORDER[nextIdx]);
      keAwalIsi(true);
    }

    // ===== Tanggal lahir: satu kolom ketik, otomatis jadi DD / MM / YYYY =====
    const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const NAMA_HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const HARI_INI = (t => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`)(new Date());
    // Ubah isian bebas (ketik, tempel 12/3/1995 atau 1995-03-12) jadi deretan angka DDMMYYYY
    function angkaTanggal(raw, hapus) {
      const bag = raw.split(/\D+/);
      if (bag.length >= 3 && /^\d{4}$/.test(bag[0]) && bag[1] && bag[2]) return bag[2].padStart(2, '0').slice(0, 2) + bag[1].padStart(2, '0').slice(0, 2) + bag[0];
      let dg = '';
      bag.forEach((x, i) => { if (!hapus && i < bag.length - 1 && x.length === 1 && dg.length < 4) x = '0' + x; dg += x; });
      if (!hapus) {
        if (/^[4-9]/.test(dg)) dg = '0' + dg;
        if (dg.length >= 3 && /[2-9]/.test(dg[2])) dg = dg.slice(0, 2) + '0' + dg.slice(2);
      }
      return dg.slice(0, 8);
    }
    function bentukTanggal(dg, hapus) {
      const s = [dg.slice(0, 2), dg.slice(2, 4), dg.slice(4, 8)].filter(Boolean).join(' / ');
      return !hapus && (dg.length === 2 || dg.length === 4) ? s + ' / ' : s;
    }
    document.querySelectorAll('input[type="date"]').forEach(inp => {
      const wajib = inp.required, label = document.querySelector(`label[for="${inp.id}"]`);
      const t = document.createElement('input');
      t.id = `${inp.id}Ketik`; t.type = 'text'; t.inputMode = 'numeric'; t.autocomplete = 'bday';
      t.placeholder = 'tgl / bln / tahun'; t.required = wajib;
      t.className = inp.className.replace(/\btransition\b/, '') + ' tglketik';
      // Kolom dan baris konfirmasinya dibungkus, supaya keduanya tetap berdampingan di sebelah tombol
      const bungkus = document.createElement('div');
      if (inp.parentElement.classList.contains('flex')) { bungkus.className = 'w-full sm:flex-1 min-w-0'; inp.parentElement.classList.add('tglbaris'); }
      inp.required = false; inp.type = 'hidden'; inp.className = ''; inp.after(bungkus); bungkus.append(t);
      if (label) label.htmlFor = t.id;
      const konf = document.createElement('p');
      konf.id = `${inp.id}Konf`; konf.className = 'tglkonf text-sm text-muted mt-1.5'; konf.setAttribute('aria-live', 'polite');
      bungkus.append(konf);
      t.setAttribute('aria-describedby', konf.id);
      let sentuh = false;
      const gabung = (hapus = false) => {
        const dg = t.value.replace(/\D/g, '');
        t.setCustomValidity('');
        const d = +dg.slice(0, 2), m = +dg.slice(2, 4), y = +dg.slice(4, 8);
        const iso = `${dg.slice(4, 8)}-${dg.slice(2, 4)}-${dg.slice(0, 2)}`;
        let ok = false, teks = '';
        if (dg.length && dg.length < 8) {
          t.setCustomValidity('Lengkapi tanggal lahirnya: tanggal, bulan, dan 4 angka tahun. Contoh: 12 / 03 / 1995');
          if (dg.length >= 4 && m >= 1 && m <= 12 && d >= 1 && d <= 31) teks = `${d} ${BULAN[m - 1]} …`;
        } else if (dg.length === 8) {
          if (m < 1 || m > 12) t.setCustomValidity('Bulannya antara 01 dan 12. Urutannya tanggal, bulan, tahun.');
          else if (d < 1) t.setCustomValidity('Tanggalnya antara 01 dan 31.');
          else if (y < 1901) t.setCustomValidity('Periksa lagi tahunnya: 4 angka, paling awal 1901. Contoh: 1994');
          else if (iso > HARI_INI) t.setCustomValidity('Tanggal ini belum lewat. Periksa lagi tanggal lahirnya.');
          else if (d > new Date(Date.UTC(y, m, 0)).getUTCDate()) t.setCustomValidity(`${BULAN[m - 1]} ${y} tidak punya tanggal ${d}.`);
          else {
            ok = true;
            let shio = '';
            try { shio = ' · Shio ' + getYearPillar(solarToLunar(y, m, d).year).branch.animal; } catch (_) {}
            teks = `${NAMA_HARI[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${d} ${BULAN[m - 1]} ${y}${shio}`;
          }
        }
        // Tanggal lengkap tapi salah: langsung beri tahu di bawah kolom
        if (dg.length === 8 && !ok) tampilGalat(t, t.validationMessage);
        else if (ok || !dg.length) tampilGalat(t, '');
        konf.textContent = teks;
        konf.classList.toggle('text-jade', ok); konf.classList.toggle('font-medium', ok); konf.classList.toggle('text-muted', !ok);
        konf.hidden = !teks;
        const nilai = ok ? iso : '';
        if (nilai !== inp.value) { inp.value = nilai; inp.dispatchEvent(new Event('input')); }
      };
      t.addEventListener('input', e => {
        const hapus = /^delete/.test(e.inputType || ''), raw = t.value, pos = t.selectionStart ?? raw.length;
        const diAkhir = pos >= raw.length, angkaSebelum = raw.slice(0, pos).replace(/\D/g, '').length;
        const v = bentukTanggal(angkaTanggal(raw, hapus), hapus);
        if (v !== raw) {
          t.value = v;
          if (!diAkhir && document.activeElement === t) { let i = 0, n = 0; while (i < v.length && n < angkaSebelum) { if (/\d/.test(v[i])) n++; i++; } t.setSelectionRange(i, i); }
        }
        gabung(hapus);
      });
      t.addEventListener('blur', () => { t.value = t.value.replace(/ \/ $/, ''); });
      inp.isiTanggal = v => { const p = /^\d{4}-\d\d-\d\d$/.test(v || '') ? v.split('-') : null; t.value = p ? `${p[2]} / ${p[1]} / ${p[0]}` : ''; gabung(); };
      gabung();
    });
    document.querySelectorAll('input[type="time"]').forEach(inp => {
      const label = document.querySelector(`label[for="${inp.id}"]`), kelas = 'w-full px-4 py-3 rounded-xl bg-ivory border border-gold/40 text-ink focus:outline-none focus:ring-2 focus:ring-jade/40 focus:border-jade min-w-0 tgl', dua = n => String(n).padStart(2, '0');
      const box = document.createElement('div');
      box.className = 'grid grid-cols-2 gap-2'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Jam lahir, format 24 jam');
      const pilih = (nama, n) => `<select id="${inp.id}${nama}" aria-label="${nama}" class="${kelas}"><option value="">${nama}</option>${Array.from({ length: n }, (_, i) => `<option>${dua(i)}</option>`).join('')}</select>`;
      box.innerHTML = pilih('Jam', 24) + pilih('Menit', 60);
      inp.type = 'hidden'; inp.after(box);
      if (label) label.htmlFor = `${inp.id}Jam`;
      const [j, m] = box.children;
      const gabung = () => { inp.value = j.value && m.value ? `${j.value}:${m.value}` : ''; };
      j.addEventListener('input', () => { if (!j.value) m.value = ''; else if (!m.value) m.value = '00'; gabung(); });
      m.addEventListener('input', () => { j.setCustomValidity(m.value && !j.value ? 'Pilih jamnya juga, atau kosongkan menitnya.' : ''); gabung(); });
      j.addEventListener('input', () => j.setCustomValidity(''));
      inp.isiJam = v => { const p = v ? v.split(':') : ['', '']; j.value = p[0] && dua(+p[0]); m.value = p[1] || ''; j.setCustomValidity(''); gabung(); };
    });
    const isiJam = (id, v) => document.getElementById(id).isiJam(v);
    const isiTanggal = (id, v) => document.getElementById(id).isiTanggal(v);

    // ===== Pesan galat di bawah kolom, dalam bahasa Indonesia =====
    const PESAN_KOSONG = { inputNama: 'Isi namamu dulu. Nama panggilan juga boleh.', inputTempat: 'Isi kota lahirmu, misalnya Surabaya. Dipakai untuk menyesuaikan zona waktu.', bNamaA: 'Isi namamu dulu.', bNamaB: 'Isi namanya dulu.', bTglBKetik: 'Isi tanggal lahirnya, misalnya 12 / 03 / 1995.' };
    function tempatGalat(el) {
      let host = el.closest('[role="group"]') || el;
      if (host.parentElement && host.parentElement.classList.contains('flex')) host = host.parentElement;
      return host;
    }
    function tampilGalat(el, pesan) {
      const host = tempatGalat(el);
      if (!pesan && !host.galat) return;
      if (!host.galat) {
        const p = document.createElement('p');
        p.id = 'galat' + Math.random().toString(36).slice(2, 8);
        p.className = 'galat text-sm text-cinnabar mt-1.5 leading-relaxed';
        p.setAttribute('role', 'alert');
        host.after(p); host.galat = p;
      }
      host.galat.textContent = pesan;
      host.galat.hidden = !pesan;
      const anggota = host === el ? [el] : [...host.querySelectorAll('input, select')];
      anggota.forEach(x => {
        if (pesan) { x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', host.galat.id); }
        else { x.removeAttribute('aria-invalid'); if (x.getAttribute('aria-describedby') === host.galat.id) x.removeAttribute('aria-describedby'); }
      });
    }
    function pesanUntuk(el) {
      if (el.validity.customError) return el.validationMessage;
      if (el.validity.valueMissing) return PESAN_KOSONG[el.id] || (el.classList.contains('tglketik') ? 'Isi tanggal lahirmu, misalnya 12 / 03 / 1995.' : el.closest('[role="group"]') ? 'Isi tanggal lahirmu: tanggal, bulan, dan tahun.' : 'Bagian ini perlu diisi.');
      return el.validationMessage || 'Periksa lagi isian ini.';
    }
    function periksaForm(form) {
      const tuan = new Map();
      [...form.elements].forEach(el => { if (el.willValidate && /^(INPUT|SELECT)$/.test(el.tagName)) { const h = tempatGalat(el); if (!tuan.has(h)) tuan.set(h, []); tuan.get(h).push(el); } });
      let pertama = null;
      tuan.forEach((els, host) => {
        const salah = els.find(el => !el.checkValidity());
        tampilGalat(els[0], salah ? pesanUntuk(salah) : '');
        if (salah && !pertama) pertama = salah;
      });
      if (pertama) pertama.focus();
      return !pertama;
    }
    ['heroForm', 'shioForm', 'astroForm', 'bondForm'].forEach(id => {
      const form = document.getElementById(id);
      form.addEventListener('submit', e => { if (!periksaForm(form)) { e.preventDefault(); e.stopImmediatePropagation(); } });
      // Pesan hilang begitu kolomnya diperbaiki
      const segarkan = e => { const el = e.target, host = tempatGalat(el); if (!host.galat || host.galat.hidden) return; const els = host === el ? [el] : [...host.querySelectorAll('input, select')]; const salah = els.find(x => x.willValidate && !x.checkValidity() && (x.value || e.type === 'change')); tampilGalat(el, salah && salah.validity.customError ? salah.validationMessage : ''); };
      form.addEventListener('input', segarkan); form.addEventListener('change', segarkan);
    });

    siapkanHeroSheet();
    document.getElementById('cityList').innerHTML = CITY_NAMES.map(n => `<option value="${esc(n)}"></option>`).join('');
    document.getElementById('inputTempat').addEventListener('change', e => {
      const h = document.getElementById('cityHint'), v = e.target.value.trim(), c = v && resolveCity(v, 2000);
      h.textContent = !v ? 'Pilih dari 514 kabupaten/kota, atau ketik nama ibu kotanya.' : c.isFallback ? 'Belum dikenal. Coba nama kabupaten atau kotanya. Kalau dibiarkan, zona waktunya diperkirakan.' : `Dikenali: ${c.label}, ${c.tz}`;
      h.classList.toggle('text-cinnabar', !!(c && c.isFallback)); h.classList.toggle('text-muted', !(c && c.isFallback));
    });
    document.getElementById('homeYear').textContent = FOCUS_YEAR;

    // Lambang di halaman depan: hari ini, lalu berganti saat tanggal lahir diisi
    const heroDate = document.getElementById('heroDate');
    const heroValid = v => /^\d{4}-\d\d-\d\d$/.test(v) && v >= heroDate.min && v <= heroDate.max;
    function paintHero(v, milikmu) {
      const stem = getDayPillar(...v.split('-').map(Number)).stem.char, m = DAY_MASTER[stem];
      const el = id => document.getElementById(id);
      el('heroHanzi').textContent = stem;
      el('heroHanzi').style.color = ({ 甲: '#2E5E4E', 乙: '#2E5E4E', 丙: '#9C3A2E', 丁: '#9C3A2E', 戊: '#7A5B22', 己: '#7A5B22', 庚: '#4A524E', 辛: '#4A524E', 壬: '#22394A', 癸: '#22394A' })[stem];
      el('heroLabel').textContent = milikmu ? 'Lambang harimu' : 'Lambang hari ini';
      el('heroNama').textContent = m.nama;
      el('heroInti').textContent = milikmu ? m.inti.replace(/-/g, '\u2011') : 'Isi tanggal lahirmu untuk melihat lambangmu sendiri.';
    }
    {
      heroDate.max = HARI_INI; paintHero(HARI_INI, false);
      let shown = '', timer;
      heroDate.addEventListener('input', () => {
        const v = heroDate.value;
        if (!heroValid(v) || v === shown) return;
        shown = v;
        const box = document.getElementById('heroSign');
        box.classList.add('ganti'); clearTimeout(timer);
        timer = setTimeout(() => { paintHero(v, true); box.classList.remove('ganti'); }, 220);
      });
      document.getElementById('heroForm').addEventListener('submit', e => {
        e.preventDefault();
        if (!tanggalLengkap('heroDate')) return;
        isiCepat(heroDate.value); showView('cepatView');
      });
    }
    document.getElementById('bondForm').addEventListener('submit', submitBond);

    document.getElementById('astroForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const nama = document.getElementById('inputNama').value.trim();
      const hanzi = document.getElementById('inputHanzi').value.trim();
      const tanggal = document.getElementById('inputTanggal').value;
      const tempat = document.getElementById('inputTempat').value.trim();
      if (!nama || !tanggal || !tempat) return;
      const result = computeAstroQi(nama, hanzi, tanggal, tempat, document.getElementById('inputJam').value, document.getElementById('inputTopik').value, document.getElementById('inputGender').value);
      renderDashboard(result);
      activateTab(wantForecast ? 'taisui' : 'ringkasan');
      wantForecast = false;
      const setuju = document.getElementById('inputSetuju');
      if (setuju.checked) saveWithConsent(result);
      setuju.checked = false;
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => { activateTab(btn.getAttribute('data-tab')); keAwalIsi(); });
    });

    aturBond('link');
    document.getElementById('shioDate').max = HARI_INI;
    document.getElementById('shioForm').addEventListener('submit', e => {
      e.preventDefault();
      const v = tanggalLengkap('shioDate'); if (!v) return;
      const [y, m, d] = v.split('-').map(Number), p = getYearPillar(solarToLunar(y, m, d).year);
      ingat('tgl', JSON.stringify({ y, m, d }));
      location.href = `/ramalan-2027-shio-${p.branch.animal.toLowerCase()}.html#elemen-${p.stem.element.toLowerCase()}`;
    });
    { const t = ambilIngatan('cepat'); if (/^\d{4}-\d\d-\d\d$/.test(t)) { isiCepat(t); isiTanggal('heroDate', t); isiTanggal('shioDate', t); } }
    // Halaman di-refresh: kembalikan hasil dan layar terakhir
    if (layarAwal) {
      const tab = ambilIngatan('tab'), catatan = ambilIngatan('catatan');
      let sesi = null;
      try { sesi = JSON.parse(ambilIngatan('sesi')); } catch (_) {}
      if (sesi && sesi.input) {
        const n = sesi.input;
        layar = 'dashboardView';
        renderDashboard(computeAstroQi(n.nama, n.hanzi, n.dateStr, n.tempat, n.jam, n.topik, n.gender), sesi.contoh);
        activateTab(TAB_ORDER.includes(tab) ? tab : 'ringkasan');
        document.getElementById('storageNote').textContent = catatan; ingat('catatan', catatan);
        if (!sesi.contoh) {
          [['inputNama', n.nama], ['inputHanzi', n.hanzi], ['inputTempat', n.tempat], ['inputTopik', n.topik], ['inputGender', n.gender]].forEach(([k, v]) => { document.getElementById(k).value = v || ''; });
          isiTanggal('inputTanggal', n.dateStr); isiJam('inputJam', n.jam);
        }
      }
      showView((layarAwal === 'dashboardView' && !currentData) || (layarAwal === 'cepatView' && !tglCepat) ? 'introView' : layarAwal, false);
    }

    // Datang dari halaman ramalan shio: langsung ke formulir ramalan
    if (!layarAwal && location.hash === '#ramalan') {
      openForecast();
      // Tanggal yang sudah diisi di halaman shio tidak perlu diketik ulang
      try { const g = JSON.parse(ambilIngatan('tgl')); if (g) isiTanggal('inputTanggal', [g.y, g.m, g.d].map(n => String(n).padStart(2, '0')).join('-')); } catch (_) {}
    }

    if (location.hash === '#shio' && !layarAwal) showView('shioView', false);
    // Datang dari halaman kecocokan shio: langsung ke formulir kecocokan berdua
    if (location.hash === '#kecocokan' && !layarAwal) { openBond(); aturBond('berdua'); }
    // Datang dari link ajakan kecocokan
    if (!layarAwal || layarAwal === 'bondView') bukaAjakan();
    window.addEventListener('hashchange', bukaAjakan);

  

    // Tanda siap: jalankan ketukan yang terjadi sebelum skrip ini selesai dimuat
    document.documentElement.classList.remove('memuat');
    window.__siap = true;
    if (window.__antre) { const a = window.__antre; window.__antre = null; if (a.tagName === 'FORM') a.requestSubmit(); else a.click(); }
