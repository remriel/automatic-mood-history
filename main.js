/* Automatic Mood History — bundled for Obsidian Desktop. */
/* Source files: src/main.js + src/sentiment-core.js */
/* VADER Sentiment JS third-party Apache-2.0 license (full text)
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

*/
/* Morning Pages Analytics MIT license
MIT License

Copyright (c) 2026 Remriel

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const vaderSentimentModule = { exports: {} };
(function (exports) {
/*
 * VADER Sentiment JS, JavaScript port of VADER by Hutto & Gilbert (2014).
 * Copyright 2018 Comcast Cable Communications Management, LLC.
 * SPDX-License-Identifier: Apache-2.0
 * Upstream: https://github.com/vaderSentiment/vaderSentiment-js
 * Full license: src/vendor/APACHE-2.0.txt
 */
exports.SentimentIntensityAnalyzer=function(e){var s={};function i(r){if(s[r])return s[r].exports;var t=s[r]={i:r,l:!1,exports:{}};return e[r].call(t.exports,t,t.exports,i),t.l=!0,t.exports}return i.m=e,i.c=s,i.d=function(e,s,r){i.o(e,s)||Object.defineProperty(e,s,{configurable:!1,enumerable:!0,get:r})},i.r=function(e){Object.defineProperty(e,"__esModule",{value:!0})},i.n=function(e){var s=e&&e.__esModule?function(){return e.default}:function(){return e};return i.d(s,"a",s),s},i.o=function(e,s){return Object.prototype.hasOwnProperty.call(e,s)},i.p="",i(i.s=2)}([function(e,s,i){"use strict";Object.defineProperty(s,"__esModule",{value:!0});s.lexicon={"$:":-1.5,"%)":-.4,"%-)":-1.5,"&-:":-.4,"&:":-.7,"( '}{' )":1.6,"(%":-.9,"('-:":2.2,"(':":2.3,"((-:":2.1,"(*":1.1,"(-%":-.7,"(-*":1.3,"(-:":1.6,"(-:0":2.8,"(-:<":-.4,"(-:o":1.5,"(-:O":1.5,"(-:{":-.1,"(-:|>*":1.9,"(-;":1.3,"(-;|":2.1,"(8":2.6,"(:":2.2,"(:0":2.4,"(:<":-.2,"(:o":2.5,"(:O":2.5,"(;":1.1,"(;<":.3,"(=":2.2,"(?:":2.1,"(^:":1.5,"(^;":1.5,"(^;0":2,"(^;o":1.9,"(o:":1.6,")':":-2,")-':":-2.1,")-:":-2.1,")-:<":-2.2,")-:{":-2.1,"):":-1.8,"):<":-1.9,"):{":-2.3,");<":-2.6,"*)":.6,"*-)":.3,"*-:":2.1,"*-;":2.4,"*:":1.9,"*<|:-)":1.6,"*\\0/*":2.3,"*^:":1.6,",-:":1.2,"---'-;-{@":2.3,"--<--<@":2.2,".-:":-1.2,"..###-:":-1.7,"..###:":-1.9,"/-:":-1.3,"/:":-1.3,"/:<":-1.4,"/=":-.9,"/^:":-1,"/o:":-1.4,"0-8":.1,"0-|":-1.2,"0:)":1.9,"0:-)":1.4,"0:-3":1.5,"0:03":1.9,"0;^)":1.6,"0_o":-.3,"10q":2.1,1337:2.1,143:3.2,1432:2.6,"14aa41":2.4,182:-2.9,187:-3.1,"2g2b4g":2.8,"2g2bt":-.1,"2qt":2.1,"3:(":-2.2,"3:)":.5,"3:-(":-2.3,"3:-)":-1.4,"4col":-2.2,"4q":-3.1,"5fs":1.5,"8)":1.9,"8-d":1.7,"8-o":-.3,86:-1.6,"8d":2.9,":###..":-2.4,":$":-.2,":&":-.6,":'(":-2.2,":')":2.3,":'-(":-2.4,":'-)":2.7,":(":-1.9,":)":2,":*":2.5,":-###..":-2.5,":-&":-.5,":-(":-1.5,":-)":1.3,":-))":2.8,":-*":1.7,":-,":1.1,":-.":-.9,":-/":-1.2,":-<":-1.5,":-d":2.3,":-D":2.3,":-o":.1,":-[":-1.6,":-\\":-.9,":-c":-1.3,":-p":1.5,":-|":-.7,":-||":-2.5,":-Þ":.9,":/":-1.4,":3":2.3,":<":-2.1,":>":2.1,":?)":1.3,":?c":-1.6,":@":-2.5,":d":2.3,":D":2.3,":l":-1.7,":o":-.4,":p":1,":s":-1.2,":[":-2,":\\":-1.3,":]":2.2,":^)":2.1,":^*":2.6,":^/":-1.2,":^\\":-1,":^|":-1,":c":-2.1,":c)":2,":o)":2.1,":o/":-1.4,":o\\":-1.1,":o|":-.6,":P":1.4,":{":-1.9,":|":-.4,":}":2.1,":Þ":1.1,";)":.9,";-)":1,";-*":2.2,";-]":.7,";d":.8,";D":.8,";]":.6,";^)":1.4,"</3":-3,"<3":1.9,"<:":2.1,"<:-|":-1.4,"=)":2.2,"=-3":2,"=-d":2.4,"=-D":2.4,"=/":-1.4,"=3":2.1,"=d":2.3,"=D":2.3,"=l":-1.2,"=\\":-1.2,"=]":1.6,"=p":1.3,"=|":-.8,">-:":-2,">.<":-1.3,">:":-2.1,">:(":-2.7,">:)":.4,">:-(":-2.7,">:-)":-.4,">:/":-1.6,">:o":-1.2,">:p":1,">:[":-2.1,">:\\":-1.7,">;(":-2.9,">;)":.1,">_>^":2.1,"@:":-2.1,"@>--\x3e--":2.1,"@}-;-'---":2.2,aas:2.5,aayf:2.7,afu:-2.9,alol:2.8,ambw:2.9,aml:3.4,atab:-1.9,awol:-1.3,ayc:.2,ayor:-1.2,"aug-00":.3,bfd:-2.7,bfe:-2.6,bff:2.9,bffn:1,bl:2.3,bsod:-2.2,btd:-2.1,btdt:-.1,bz:.4,"b^d":2.6,cwot:-2.3,"d-':":-2.5,d8:-3.2,"d:<":-3.2,"d;":-2.9,doa:-2.3,dx:-3,ez:1.5,fcol:-1.8,ff:1.8,ffs:-2.8,fkm:-2.4,foaf:1.8,ftw:2,fu:-3.7,fubar:-3,fwb:2.5,fyi:.8,fysa:.4,g1:1.4,gg:1.2,gga:1.7,gigo:-.6,gj:2,gl:1.3,gla:2.5,gn:1.2,gr8:2.7,grrr:-.4,gt:1.1,"h&k":2.3,hagd:2.2,hagn:2.2,hago:1.2,hak:1.9,hand:2.2,"hho1/2k":1.4,hhoj:2,hhok:.9,hugz:2,hi5:1.9,idk:-.4,ijs:.7,ilu:3.4,iluaaf:2.7,ily:3.4,ily2:2.6,iou:.7,iyq:2.3,"j/j":2,"j/k":1.6,"j/p":1.4,"j/t":-.2,"j/w":1,j4f:1.4,j4g:1.7,jho:.8,jhomf:1,jj:1,jk:.9,jp:.8,jt:.9,jw:1.6,jealz:-1.2,k4y:2.3,kfy:2.3,kia:-3.2,kk:1.5,kmuf:2.2,l:2,"l&r":2.2,laoj:1.3,lmbao:1.8,lmfao:2.5,lmso:2.7,lolz:2.7,lts:1.6,ly:2.6,ly4e:2.7,lya:3.3,lyb:3,lyl:3.1,lylab:2.7,lylas:2.6,lylb:1.6,m8:1.4,mia:-1.2,mml:2,mofo:-2.4,mubar:-1,musm:.9,mwah:2.5,n1:1.9,nbd:1.3,nbif:-.5,nfc:-2.7,nfw:-2.4,nh:2.2,nimby:-.8,nimjd:-.7,nimq:-.2,nimy:-1.4,nitl:-1.5,nme:-2.1,noyb:-.7,np:1.4,ntmu:1.4,"o-8":-.5,"o-:":-.3,"o-|":-1.1,"O.o":-.6,"o.O":-.6,"o:":-.2,"o:)":1.5,"o:-)":2,"o:-3":2.2,"o:3":2.3,"o:<":-.3,"o;^)":1.6,o_o:-.5,O_o:-.5,o_O:-.5,pita:-2.4,pls:.3,plz:.3,pmbi:.8,pmfji:.3,pmji:.7,po:-2.6,ptl:2.6,pu:-1.1,qq:-2.2,qt:1.8,"r&r":2.4,rofl:2.7,roflmao:2.5,rotfl:2.6,rotflmao:2.8,rotflmfao:2.5,rotflol:3,rotgl:2.9,rotglmao:1.8,"s:":-1.1,sapfu:-1.1,sete:2.8,sfete:2.7,sgtm:2.4,slap:.6,slaw:2.1,smh:-1.3,snafu:-2.5,swak:2.3,tgif:2.3,thks:1.4,thx:1.5,tia:2.3,tmi:-.3,tnx:1.1,true:1.8,tx:1.5,txs:1.1,ty:1.6,tyvm:2.5,urw:1.9,vbg:2.1,vbs:3.1,vip:2.3,vwd:2.6,vwp:2.1,wag:-.2,wd:2.7,wilco:.9,wp:1,wtf:-2.8,wtg:2.1,wth:-2.4,xlnt:3,xoxo:3,xoxozzz:2.3,xqzt:1.6,xtc:.8,yolo:1.1,yoyo:.4,yvw:1.6,yw:1.8,ywia:2.5,zzz:-1.2,"[-;":.5,"[:":1.3,"[;":1,"[=":1.7,"\\-:":-1,"\\:":-1,"\\:<":-1.7,"\\=":-1.1,"\\^:":-1.3,"\\o/":2.2,"\\o:":-1.2,"]-:":-2.1,"]:":-1.6,"]:<":-2.5,"^<_<":1.4,"^urs":-2.8,abandon:-1.9,abandoned:-2,abandoner:-1.9,abandoners:-1.9,abandoning:-1.6,abandonment:-2.4,abandonments:-1.7,abandons:-1.3,abducted:-2.3,abduction:-2.8,abductions:-2,abhor:-2,abhorred:-2.4,abhorrent:-3.1,abhors:-2.9,abilities:1,ability:1.3,aboard:.1,absentee:-1.1,absentees:-.8,absolve:1.2,absolved:1.5,absolves:1.3,absolving:1.6,abuse:-3.2,abused:-2.3,abuser:-2.6,abusers:-2.6,abuses:-2.6,abusing:-2,abusive:-3.2,abusively:-2.8,abusiveness:-2.5,abusivenesses:-3,accept:1.6,acceptabilities:1.6,acceptability:1.1,acceptable:1.3,acceptableness:1.3,acceptably:1.5,acceptance:2,acceptances:1.7,acceptant:1.6,acceptation:1.3,acceptations:.9,accepted:1.1,accepting:1.6,accepts:1.3,accident:-2.1,accidental:-.3,accidentally:-1.4,accidents:-1.3,accomplish:1.8,accomplished:1.9,accomplishes:1.7,accusation:-1,accusations:-1.3,accuse:-.8,accused:-1.2,accuses:-1.4,accusing:-.7,ache:-1.6,ached:-1.6,aches:-1,achievable:1.3,aching:-2.2,acquit:.8,acquits:.1,acquitted:1,acquitting:1.3,acrimonious:-1.7,active:1.7,actively:1.3,activeness:.6,activenesses:.8,actives:1.1,adequate:.9,admirability:2.4,admirable:2.6,admirableness:2.2,admirably:2.5,admiral:1.3,admirals:1.5,admiralties:1.6,admiralty:1.2,admiration:2.5,admirations:1.6,admire:2.1,admired:2.3,admirer:1.8,admirers:1.7,admires:1.5,admiring:1.6,admiringly:2.3,admit:.8,admits:1.2,admitted:.4,admonished:-1.9,adopt:.7,adopts:.7,adorability:2.2,adorable:2.2,adorableness:2.5,adorably:2.1,adoration:2.9,adorations:2.2,adore:2.6,adored:1.8,adorer:1.7,adorers:2.1,adores:1.6,adoring:2.6,adoringly:2.4,adorn:.9,adorned:.8,adorner:1.3,adorners:.9,adorning:1,adornment:1.3,adornments:.8,adorns:.5,advanced:1,advantage:1,advantaged:1.4,advantageous:1.5,advantageously:1.9,advantageousness:1.6,advantages:1.5,advantaging:1.6,adventure:1.3,adventured:1.3,adventurer:1.2,adventurers:.9,adventures:1.4,adventuresome:1.7,adventuresomeness:1.3,adventuress:.8,adventuresses:1.4,adventuring:2.3,adventurism:1.5,adventurist:1.4,adventuristic:1.7,adventurists:1.2,adventurous:1.4,adventurously:1.3,adventurousness:1.8,adversarial:-1.5,adversaries:-1,adversary:-.8,adversative:-1.2,adversatively:-.1,adversatives:-1,adverse:-1.5,adversely:-.8,adverseness:-.6,adversities:-1.5,adversity:-1.8,affected:-.6,affection:2.4,affectional:1.9,affectionally:1.5,affectionate:1.9,affectionately:2.2,affectioned:1.8,affectionless:-2,affections:1.5,afflicted:-1.5,affronted:.2,aggravate:-2.5,aggravated:-1.9,aggravates:-1.9,aggravating:-1.2,aggress:-1.3,aggressed:-1.4,aggresses:-.5,aggressing:-.6,aggression:-1.2,aggressions:-1.3,aggressive:-.6,aggressively:-1.3,aggressiveness:-1.8,aggressivities:-1.4,aggressivity:-.6,aggressor:-.8,aggressors:-.9,aghast:-1.9,agitate:-1.7,agitated:-2,agitatedly:-1.6,agitates:-1.4,agitating:-1.8,agitation:-1,agitational:-1.2,agitations:-1.3,agitative:-1.3,agitato:-.1,agitator:-1.4,agitators:-2.1,agog:1.9,agonise:-2.1,agonised:-2.3,agonises:-2.4,agonising:-1.5,agonize:-2.3,agonized:-2.2,agonizes:-2.3,agonizing:-2.7,agonizingly:-2.3,agony:-1.8,agree:1.5,agreeability:1.9,agreeable:1.8,agreeableness:1.8,agreeablenesses:1.3,agreeably:1.6,agreed:1.1,agreeing:1.4,agreement:2.2,agreements:1.1,agrees:.8,alarm:-1.4,alarmed:-1.4,alarming:-.5,alarmingly:-2.6,alarmism:-.3,alarmists:-1.1,alarms:-1.1,alas:-1.1,alert:1.2,alienation:-1.1,alive:1.6,allergic:-1.2,allow:.9,alone:-1,alright:1,amaze:2.5,amazed:2.2,amazedly:2.1,amazement:2.5,amazements:2.2,amazes:2.2,amazing:2.8,amazon:.7,amazonite:.2,amazons:-.1,amazonstone:1,amazonstones:.2,ambitious:2.1,ambivalent:.5,amor:3,amoral:-1.6,amoralism:-.7,amoralisms:-.7,amoralities:-1.2,amorality:-1.5,amorally:-1,amoretti:.2,amoretto:.6,amorettos:.3,amorino:1.2,amorist:1.6,amoristic:1,amorists:.1,amoroso:2.3,amorous:1.8,amorously:2.3,amorousness:2,amorphous:-.2,amorphously:.1,amorphousness:.3,amort:-2.1,amortise:.5,amortised:-.2,amortises:.1,amortizable:.5,amortization:.6,amortizations:.2,amortize:-.1,amortized:.8,amortizes:.6,amortizing:.8,amusable:.7,amuse:1.7,amused:1.8,amusedly:2.2,amusement:1.5,amusements:1.5,amuser:1.1,amusers:1.3,amuses:1.7,amusia:.3,amusias:-.4,amusing:1.6,amusingly:.8,amusingness:1.8,amusive:1.7,anger:-2.7,angered:-2.3,angering:-2.2,angerly:-1.9,angers:-2.3,angrier:-2.3,angriest:-3.1,angrily:-1.8,angriness:-1.7,angry:-2.3,anguish:-2.9,anguished:-1.8,anguishes:-2.1,anguishing:-2.7,animosity:-1.9,annoy:-1.9,annoyance:-1.3,annoyances:-1.8,annoyed:-1.6,annoyer:-2.2,annoyers:-1.5,annoying:-1.7,annoys:-1.8,antagonism:-1.9,antagonisms:-1.2,antagonist:-1.9,antagonistic:-1.7,antagonistically:-2.2,antagonists:-1.7,antagonize:-2,antagonized:-1.4,antagonizes:-.5,antagonizing:-2.7,anti:-1.3,anticipation:.4,anxieties:-.6,anxiety:-.7,anxious:-1,anxiously:-.9,anxiousness:-1,aok:2,apathetic:-1.2,apathetically:-.4,apathies:-.6,apathy:-1.2,apeshit:-.9,apocalyptic:-3.4,apologise:1.6,apologised:.4,apologises:.8,apologising:.2,apologize:.4,apologized:1.3,apologizes:1.5,apologizing:-.3,apology:.2,appall:-2.4,appalled:-2,appalling:-1.5,appallingly:-2,appalls:-1.9,appease:1.1,appeased:.9,appeases:.9,appeasing:1,applaud:2,applauded:1.5,applauding:2.1,applauds:1.4,applause:1.8,appreciate:1.7,appreciated:2.3,appreciates:2.3,appreciating:1.9,appreciation:2.3,appreciations:1.7,appreciative:2.6,appreciatively:1.8,appreciativeness:1.6,appreciator:2.6,appreciators:1.5,appreciatory:1.7,apprehensible:1.1,apprehensibly:-.2,apprehension:-2.1,apprehensions:-.9,apprehensively:-.3,apprehensiveness:-.7,approval:2.1,approved:1.8,approves:1.7,ardent:2.1,arguable:-1,arguably:-1,argue:-1.4,argued:-1.5,arguer:-1.6,arguers:-1.4,argues:-1.6,arguing:-2,argument:-1.5,argumentative:-1.5,argumentatively:-1.8,argumentive:-1.5,arguments:-1.7,arrest:-1.4,arrested:-2.1,arrests:-1.9,arrogance:-2.4,arrogances:-1.9,arrogant:-2.2,arrogantly:-1.8,ashamed:-2.1,ashamedly:-1.7,ass:-2.5,assassination:-2.9,assassinations:-2.7,assault:-2.8,assaulted:-2.4,assaulting:-2.3,assaultive:-2.8,assaults:-2.5,asset:1.5,assets:.7,assfucking:-2.5,assholes:-2.8,assurance:1.4,assurances:1.4,assure:1.4,assured:1.5,assuredly:1.6,assuredness:1.4,assurer:.9,assurers:1.1,assures:1.3,assurgent:1.3,assuring:1.6,assuror:.5,assurors:.7,astonished:1.6,astound:1.7,astounded:1.8,astounding:1.8,astoundingly:2.1,astounds:2.1,attachment:1.2,attachments:1.1,attack:-2.1,attacked:-2,attacker:-2.7,attackers:-2.7,attacking:-2,attacks:-1.9,attract:1.5,attractancy:.9,attractant:1.3,attractants:1.4,attracted:1.8,attracting:2.1,attraction:2,attractions:1.8,attractive:1.9,attractively:2.2,attractiveness:1.8,attractivenesses:2.1,attractor:1.2,attractors:1.2,attracts:1.7,audacious:.9,authority:.3,aversion:-1.9,aversions:-1.1,aversive:-1.6,aversively:-.8,avert:-.7,averted:-.3,averts:-.4,avid:1.2,avoid:-1.2,avoidance:-1.7,avoidances:-1.1,avoided:-1.4,avoider:-1.8,avoiders:-1.4,avoiding:-1.4,avoids:-.7,await:.4,awaited:-.1,awaits:.3,award:2.5,awardable:2.4,awarded:1.7,awardee:1.8,awardees:1.2,awarder:.9,awarders:1.3,awarding:1.9,awards:2,awesome:3.1,awful:-2,awkward:-.6,awkwardly:-1.3,awkwardness:-.7,axe:-.4,axed:-1.3,backed:.1,backing:.1,backs:-.2,bad:-2.5,badass:-.6,badly:-2.1,bailout:-.4,bamboozle:-1.5,bamboozled:-1.5,bamboozles:-1.5,ban:-2.6,banish:-1.9,bankrupt:-2.6,bankster:-2.1,banned:-2,bargain:.8,barrier:-.5,bashful:-.1,bashfully:.2,bashfulness:-.8,bastard:-2.5,bastardies:-1.8,bastardise:-2.1,bastardised:-2.3,bastardises:-2.3,bastardising:-2.6,bastardization:-2.4,bastardizations:-2.1,bastardize:-2.4,bastardized:-2,bastardizes:-1.8,bastardizing:-2.3,bastardly:-2.7,bastards:-3,bastardy:-2.7,battle:-1.6,battled:-1.2,battlefield:-1.6,battlefields:-.9,battlefront:-1.2,battlefronts:-.8,battleground:-1.7,battlegrounds:-.6,battlement:-.4,battlements:-.4,battler:-.8,battlers:-.2,battles:-1.6,battleship:-.1,battleships:-.5,battlewagon:-.3,battlewagons:-.5,battling:-1.1,beaten:-1.8,beatific:1.8,beating:-2,beaut:1.6,beauteous:2.5,beauteously:2.6,beauteousness:2.7,beautician:1.2,beauticians:.4,beauties:2.4,beautification:1.9,beautifications:2.4,beautified:2.1,beautifier:1.7,beautifiers:1.7,beautifies:1.8,beautiful:2.9,beautifuler:2.1,beautifulest:2.6,beautifully:2.7,beautifulness:2.6,beautify:2.3,beautifying:2.3,beauts:1.7,beauty:2.8,belittle:-1.9,belittled:-2,beloved:2.3,benefic:1.4,benefice:.4,beneficed:1.1,beneficence:2.8,beneficences:1.5,beneficent:2.3,beneficently:2.2,benefices:1.1,beneficial:1.9,beneficially:2.4,beneficialness:1.7,beneficiaries:1.8,beneficiary:2.1,beneficiate:1,beneficiation:.4,benefit:2,benefits:1.6,benefitted:1.7,benefitting:1.9,benevolence:1.7,benevolences:1.9,benevolent:2.7,benevolently:1.4,benevolentness:1.2,benign:1.3,benignancy:.6,benignant:2.2,benignantly:1.1,benignities:.9,benignity:1.3,benignly:.2,bereave:-2.1,bereaved:-2.1,bereaves:-1.9,bereaving:-1.3,best:3.2,betray:-3.2,betrayal:-2.8,betrayed:-3,betraying:-2.5,betrays:-2.5,better:1.9,bias:-.4,biased:-1.1,bitch:-2.8,bitched:-2.6,bitcheries:-2.3,bitchery:-2.7,bitches:-2.9,bitchier:-2,bitchiest:-3,bitchily:-2.6,bitchiness:-2.6,bitching:-1.1,bitchy:-2.3,bitter:-1.8,bitterbrush:-.2,bitterbrushes:-.6,bittered:-1.8,bitterer:-1.9,bitterest:-2.3,bittering:-1.2,bitterish:-1.6,bitterly:-2,bittern:-.2,bitterness:-1.7,bitterns:-.4,bitterroots:-.2,bitters:-.4,bittersweet:-.3,bittersweetness:-.6,bittersweets:-.2,bitterweeds:-.5,bizarre:-1.3,blah:-.4,blam:-.2,blamable:-1.8,blamably:-1.8,blame:-1.4,blamed:-2.1,blameful:-1.7,blamefully:-1.6,blameless:.7,blamelessly:.9,blamelessness:.6,blamer:-2.1,blamers:-2,blames:-1.7,blameworthiness:-1.6,blameworthy:-2.3,blaming:-2.2,bless:1.8,blessed:2.9,blesseder:2,blessedest:2.8,blessedly:1.7,blessedness:1.6,blesser:2.6,blessers:1.9,blesses:2.6,blessing:2.2,blessings:2.5,blind:-1.7,bliss:2.7,blissful:2.9,blithe:1.2,block:-1.9,blockbuster:2.9,blocked:-1.1,blocking:-1.6,blocks:-.9,bloody:-1.9,blurry:-.4,bold:1.6,bolder:1.2,boldest:1.6,boldface:.3,boldfaced:-.1,boldfaces:.1,boldfacing:.1,boldly:1.5,boldness:1.5,boldnesses:.9,bolds:1.3,bomb:-2.2,bonus:2.5,bonuses:2.6,boost:1.7,boosted:1.5,boosting:1.4,boosts:1.3,bore:-1,boreal:-.3,borecole:-.2,borecoles:-.3,bored:-1.1,boredom:-1.3,boredoms:-1.1,boreen:.1,boreens:.2,boreholes:-.2,borer:-.4,borers:-1.2,bores:-1.3,borescopes:-.1,boresome:-1.3,boring:-1.3,bother:-1.4,botheration:-1.7,botherations:-1.3,bothered:-1.3,bothering:-1.6,bothers:-.8,bothersome:-1.3,boycott:-1.3,boycotted:-1.7,boycotting:-1.7,boycotts:-1.4,brainwashing:-1.5,brave:2.4,braved:1.9,bravely:2.3,braver:2.4,braveries:2,bravery:2.2,braves:1.9,bravest:2.3,breathtaking:2,bribe:-.8,bright:1.9,brighten:1.9,brightened:2.1,brightener:1,brighteners:1,brightening:2.5,brightens:1.5,brighter:1.6,brightest:3,brightly:1.5,brightness:1.6,brightnesses:1.4,brights:.4,brightwork:1.1,brilliance:2.9,brilliances:2.9,brilliancies:2.3,brilliancy:2.6,brilliant:2.8,brilliantine:.8,brilliantines:2,brilliantly:3,brilliants:1.9,brisk:.6,broke:-1.8,broken:-2.1,brooding:.1,brutal:-3.1,brutalise:-2.7,brutalised:-2.9,brutalises:-3.2,brutalising:-2.8,brutalities:-2.6,brutality:-3,brutalization:-2.1,brutalizations:-2.3,brutalize:-2.9,brutalized:-2.4,brutalizes:-3.2,brutalizing:-3.4,brutally:-3,bullied:-3.1,bullshit:-2.8,bully:-2.2,bullying:-2.9,bummer:-1.6,buoyant:.9,burden:-1.9,burdened:-1.7,burdener:-1.3,burdeners:-1.7,burdening:-1.4,burdens:-1.5,burdensome:-1.8,bwahaha:.4,bwahahah:2.5,calm:1.3,calmative:1.1,calmatives:.5,calmed:1.6,calmer:1.5,calmest:1.6,calming:1.7,calmly:1.3,calmness:1.7,calmnesses:1.6,calmodulin:.2,calms:1.3,"can't stand":-2,cancel:-1,cancelled:-1,cancelling:-.8,cancels:-.9,cancer:-3.4,capable:1.6,captivated:1.6,care:2.2,cared:1.8,carefree:1.7,careful:.6,carefully:.5,carefulness:2,careless:-1.5,carelessly:-1,carelessness:-1.4,carelessnesses:-1.6,cares:2,caring:2.2,casual:.8,casually:.7,casualty:-2.4,catastrophe:-3.4,catastrophic:-2.2,cautious:-.4,celebrate:2.7,celebrated:2.7,celebrates:2.7,celebrating:2.7,censor:-2,censored:-.6,censors:-1.2,certain:1.1,certainly:1.4,certainties:.9,certainty:1,chagrin:-1.9,chagrined:-1.4,challenge:.3,challenged:-.4,challenger:.5,challengers:.4,challenges:.3,challenging:.6,challengingly:-.6,champ:2.1,champac:-.2,champagne:1.2,champagnes:.5,champaign:.2,champaigns:.5,champaks:-.2,champed:1,champer:-.1,champers:.5,champerties:-.1,champertous:.3,champerty:-.2,champignon:.4,champignons:.2,champing:.7,champion:2.9,championed:1.2,championing:1.8,champions:2.4,championship:1.9,championships:2.2,champs:1.8,champy:1,chance:1,chances:.8,chaos:-2.7,chaotic:-2.2,charged:-.8,charges:-1.1,charitable:1.7,charitableness:1.9,charitablenesses:1.6,charitably:1.4,charities:2.2,charity:1.8,charm:1.7,charmed:2,charmer:1.9,charmers:2.1,charmeuse:.3,charmeuses:.4,charming:2.8,charminger:1.5,charmingest:2.4,charmingly:2.2,charmless:-1.8,charms:1.9,chastise:-2.5,chastised:-2.2,chastises:-1.7,chastising:-1.7,cheat:-2,cheated:-2.3,cheater:-2.5,cheaters:-1.9,cheating:-2.6,cheats:-1.8,cheer:2.3,cheered:2.3,cheerer:1.7,cheerers:1.8,cheerful:2.5,cheerfuller:1.9,cheerfullest:3.2,cheerfully:2.1,cheerfulness:2.1,cheerier:2.6,cheeriest:2.2,cheerily:2.5,cheeriness:2.5,cheering:2.3,cheerio:1.2,cheerlead:1.7,cheerleader:.9,cheerleaders:1.2,cheerleading:1.2,cheerleads:1.2,cheerled:1.5,cheerless:-1.7,cheerlessly:-.8,cheerlessness:-1.7,cheerly:2.4,cheers:2.1,cheery:2.6,cherish:1.6,cherishable:2,cherished:2.3,cherisher:2.2,cherishers:1.9,cherishes:2.2,cherishing:2,chic:1.1,childish:-1.2,chilling:-.1,choke:-2.5,choked:-2.1,chokes:-2,choking:-2,chuckle:1.7,chuckled:1.2,chucklehead:-1.9,chuckleheaded:-1.3,chuckleheads:-1.1,chuckler:.8,chucklers:1.2,chuckles:1.1,chucklesome:1.1,chuckling:1.4,chucklingly:1.2,clarifies:.9,clarity:1.7,classy:1.9,clean:1.7,cleaner:.7,clear:1.6,cleared:.4,clearly:1.7,clears:.3,clever:2,cleverer:2,cleverest:2.6,cleverish:1,cleverly:2.3,cleverness:2.3,clevernesses:1.4,clouded:-.2,clueless:-1.5,cock:-.6,cocksucker:-3.1,cocksuckers:-2.6,cocky:-.5,coerced:-1.5,collapse:-2.2,collapsed:-1.1,collapses:-1.2,collapsing:-1.2,collide:-.3,collides:-1.1,colliding:-.5,collision:-1.5,collisions:-1.1,colluding:-1.2,combat:-1.4,combats:-.8,comedian:1.6,comedians:1.2,comedic:1.7,comedically:2.1,comedienne:.6,comediennes:1.6,comedies:1.7,comedo:.3,comedones:-.8,comedown:-.8,comedowns:-.9,comedy:1.5,comfort:1.5,comfortable:2.3,comfortableness:1.3,comfortably:1.8,comforted:1.8,comforter:1.9,comforters:1.2,comforting:1.7,comfortingly:1.7,comfortless:-1.8,comforts:2.1,commend:1.9,commended:1.9,commit:1.2,commitment:1.6,commitments:.5,commits:.1,committed:1.1,committing:.3,compassion:2,compassionate:2.2,compassionated:1.6,compassionately:1.7,compassionateness:.9,compassionates:1.6,compassionating:1.6,compassionless:-2.6,compelled:.2,compelling:.9,competent:1.3,competitive:.7,complacent:-.3,complain:-1.5,complainant:-.7,complainants:-1.1,complained:-1.7,complainer:-1.8,complainers:-1.3,complaining:-.8,complainingly:-1.7,complains:-1.6,complaint:-1.2,complaints:-1.7,compliment:2.1,complimentarily:1.7,complimentary:1.9,complimented:1.8,complimenting:2.3,compliments:1.7,comprehensive:1,conciliate:1,conciliated:1.1,conciliates:1.1,conciliating:1.3,condemn:-1.6,condemnation:-2.8,condemned:-1.9,condemns:-2.3,confidence:2.3,confident:2.2,confidently:2.1,conflict:-1.3,conflicting:-1.7,conflictive:-1.8,conflicts:-1.6,confront:-.7,confrontation:-1.3,confrontational:-1.6,confrontationist:-1,confrontationists:-1.2,confrontations:-1.5,confronted:-.8,confronter:-.3,confronters:-1.3,confronting:-.6,confronts:-.9,confuse:-.9,confused:-1.3,confusedly:-.6,confusedness:-1.5,confuses:-1.3,confusing:-.9,confusingly:-1.4,confusion:-1.2,confusional:-1.2,confusions:-.9,congrats:2.4,congratulate:2.2,congratulation:2.9,congratulations:2.9,consent:.9,consents:1,considerate:1.9,consolable:1.1,conspiracy:-2.4,constrained:-.4,contagion:-2,contagions:-1.5,contagious:-1.4,contempt:-2.8,contemptibilities:-2,contemptibility:-.9,contemptible:-1.6,contemptibleness:-1.9,contemptibly:-1.4,contempts:-1,contemptuous:-2.2,contemptuously:-2.4,contemptuousness:-1.1,contend:.2,contender:.5,contented:1.4,contentedly:1.9,contentedness:1.4,contentious:-1.2,contentment:1.5,contestable:.6,contradict:-1.3,contradictable:-1,contradicted:-1.3,contradicting:-1.3,contradiction:-1,contradictions:-1.3,contradictious:-1.9,contradictor:-1,contradictories:-.5,contradictorily:-.9,contradictoriness:-1.4,contradictors:-1.6,contradictory:-1.4,contradicts:-1.4,controversial:-.8,controversially:-1.1,convince:1,convinced:1.7,convincer:.6,convincers:.3,convinces:.7,convincing:1.7,convincingly:1.6,convincingness:.7,convivial:1.2,cool:1.3,cornered:-1.1,corpse:-2.7,costly:-.4,courage:2.2,courageous:2.4,courageously:2.3,courageousness:2.1,courteous:2.3,courtesy:1.5,"cover-up":-1.2,coward:-2,cowardly:-1.6,coziness:1.5,cramp:-.8,crap:-1.6,crappy:-2.6,crash:-1.7,craze:-.6,crazed:-.5,crazes:.2,crazier:-.1,craziest:-.2,crazily:-1.5,craziness:-1.6,crazinesses:-1,crazing:-.5,crazy:-1.4,crazyweed:.8,create:1.1,created:1,creates:1.1,creatin:.1,creatine:.2,creating:1.2,creatinine:.4,creation:1.1,creationism:.7,creationisms:1.1,creationist:.8,creationists:.5,creations:1.6,creative:1.9,creatively:1.5,creativeness:1.8,creativities:1.7,creativity:1.6,credit:1.6,creditabilities:1.4,creditability:1.9,creditable:1.8,creditableness:1.2,creditably:1.7,credited:1.5,crediting:.6,creditor:-.1,credits:1.5,creditworthiness:1.9,creditworthy:2.4,crestfallen:-2.5,cried:-1.6,cries:-1.7,crime:-2.5,criminal:-2.4,criminals:-2.7,crisis:-3.1,critic:-1.1,critical:-1.3,criticise:-1.9,criticised:-1.8,criticises:-1.3,criticising:-1.7,criticism:-1.9,criticisms:-.9,criticizable:-1,criticize:-1.6,criticized:-1.5,criticizer:-1.5,criticizers:-1.6,criticizes:-1.4,criticizing:-1.5,critics:-1.2,crude:-2.7,crudely:-1.2,crudeness:-2,crudenesses:-2,cruder:-2,crudes:-1.1,crudest:-2.4,cruel:-2.8,crueler:-2.3,cruelest:-2.6,crueller:-2.4,cruellest:-2.9,cruelly:-2.8,cruelness:-2.9,cruelties:-2.3,cruelty:-2.9,crush:-.6,crushed:-1.8,crushes:-1.9,crushing:-1.5,cry:-2.1,crying:-2.1,cunt:-2.2,cunts:-2.9,curious:1.3,curse:-2.5,cut:-1.1,cute:2,cutely:1.3,cuteness:2.3,cutenesses:1.9,cuter:2.3,cutes:1.8,cutesie:1,cutesier:1.5,cutesiest:2.2,cutest:2.8,cutesy:2.1,cutey:2.1,cuteys:1.5,cutie:1.5,cutiepie:2,cuties:2.2,cuts:-1.2,cutting:-.5,cynic:-1.4,cynical:-1.6,cynically:-1.3,cynicism:-1.7,cynicisms:-1.7,cynics:-.3,"d-:":1.6,"d:":1.2,"d=":1.5,damage:-2.2,damaged:-1.9,damager:-1.9,damagers:-2,damages:-1.9,damaging:-2.3,damagingly:-2,damn:-1.7,damnable:-1.7,damnableness:-1.8,damnably:-1.7,damnation:-2.6,damnations:-1.4,damnatory:-2.6,damned:-1.6,damnedest:-.5,damnified:-2.8,damnifies:-1.8,damnify:-2.2,damnifying:-2.4,damning:-1.4,damningly:-2,damnit:-2.4,damns:-2.2,danger:-2.4,dangered:-2.4,dangering:-2.5,dangerous:-2.1,dangerously:-2,dangerousness:-2,dangers:-2.2,daredevil:.5,daring:1.5,daringly:2.1,daringness:1.4,darings:.4,darkest:-2.2,darkness:-1,darling:2.8,darlingly:1.6,darlingness:2.3,darlings:2.2,dauntless:2.3,daze:-.7,dazed:-.7,dazedly:-.4,dazedness:-.5,dazes:-.3,dead:-3.3,deadlock:-1.4,deafening:-1.2,dear:1.6,dearer:1.9,dearest:2.6,dearie:2.2,dearies:1,dearly:1.8,dearness:2,dears:1.9,dearth:-2.3,dearths:-.9,deary:1.9,death:-2.9,debonair:.8,debt:-1.5,decay:-1.7,decayed:-1.6,decayer:-1.6,decayers:-1.6,decaying:-1.7,decays:-1.7,deceit:-2,deceitful:-1.9,deceive:-1.7,deceived:-1.9,deceives:-1.6,deceiving:-1.4,deception:-1.9,decisive:.9,dedicated:2,defeat:-2,defeated:-2.1,defeater:-1.4,defeaters:-.9,defeating:-1.6,defeatism:-1.3,defeatist:-1.7,defeatists:-2.1,defeats:-1.3,defeature:-1.9,defeatures:-1.5,defect:-1.4,defected:-1.7,defecting:-1.8,defection:-1.4,defections:-1.5,defective:-1.9,defectively:-2.1,defectiveness:-1.8,defectives:-1.8,defector:-1.9,defectors:-1.3,defects:-1.7,defence:.4,defenceman:.4,defencemen:.6,defences:-.2,defender:.4,defenders:.3,defense:.5,defenseless:-1.4,defenselessly:-1.1,defenselessness:-1.3,defenseman:.1,defensemen:-.4,defenses:.7,defensibility:.4,defensible:.8,defensibly:.1,defensive:.1,defensively:-.6,defensiveness:-.4,defensives:-.3,defer:-1.2,deferring:-.7,defiant:-.9,deficit:-1.7,definite:1.1,definitely:1.7,degradable:-1,degradation:-2.4,degradations:-1.5,degradative:-2,degrade:-1.9,degraded:-1.8,degrader:-2,degraders:-2,degrades:-2.1,degrading:-2.8,degradingly:-2.7,dehumanize:-1.8,dehumanized:-1.9,dehumanizes:-1.5,dehumanizing:-2.4,deject:-2.2,dejected:-2.2,dejecting:-2.3,dejects:-2,delay:-1.3,delayed:-.9,delectable:2.9,delectables:1.4,delectably:2.8,delicate:.2,delicately:1,delicates:.6,delicatessen:.4,delicatessens:.4,delicious:2.7,deliciously:1.9,deliciousness:1.8,delight:2.9,delighted:2.3,delightedly:2.4,delightedness:2.1,delighter:2,delighters:2.6,delightful:2.8,delightfully:2.7,delightfulness:2.1,delighting:1.6,delights:2,delightsome:2.3,demand:-.5,demanded:-.9,demanding:-.9,demonstration:.4,demoralized:-1.6,denied:-1.9,denier:-1.5,deniers:-1.1,denies:-1.8,denounce:-1.4,denounces:-1.9,deny:-1.4,denying:-1.4,depress:-2.2,depressant:-1.6,depressants:-1.6,depressed:-2.3,depresses:-2.2,depressible:-1.7,depressing:-1.6,depressingly:-2.3,depression:-2.7,depressions:-2.2,depressive:-1.6,depressively:-2.1,depressives:-1.5,depressor:-1.8,depressors:-1.7,depressurization:-.3,depressurizations:-.4,depressurize:-.5,depressurized:-.3,depressurizes:-.3,depressurizing:-.7,deprival:-2.1,deprivals:-1.2,deprivation:-1.8,deprivations:-1.8,deprive:-2.1,deprived:-2.1,depriver:-1.6,deprivers:-1.4,deprives:-1.7,depriving:-2,derail:-1.2,derailed:-1.4,derails:-1.3,deride:-1.1,derided:-.8,derides:-1,deriding:-1.5,derision:-1.2,desirable:1.3,desire:1.7,desired:1.1,desirous:1.3,despair:-1.3,despaired:-2.7,despairer:-1.3,despairers:-1.3,despairing:-2.3,despairingly:-2.2,despairs:-2.7,desperate:-1.3,desperately:-1.6,desperateness:-1.5,desperation:-2,desperations:-2.2,despise:-1.4,despised:-1.7,despisement:-2.4,despisements:-2.5,despiser:-1.8,despisers:-1.6,despises:-2,despising:-2.7,despondent:-2.1,destroy:-2.5,destroyed:-2.2,destroyer:-2,destroyers:-2.3,destroying:-2.6,destroys:-2.6,destruct:-2.4,destructed:-1.9,destructibility:-1.8,destructible:-1.5,destructing:-2.5,destruction:-2.7,destructionist:-2.6,destructionists:-2.1,destructions:-2.3,destructive:-3,destructively:-2.4,destructiveness:-2.4,destructivity:-2.2,destructs:-2.4,detached:-.5,detain:-1.8,detained:-1.7,detention:-1.5,determinable:.9,determinableness:.2,determinably:.9,determinacy:1,determinant:.2,determinantal:-.3,determinate:.8,determinately:1.2,determinateness:1.1,determination:1.7,determinations:.8,determinative:1.1,determinatives:.9,determinator:1.1,determined:1.4,devastate:-3.1,devastated:-3,devastates:-2.8,devastating:-3.3,devastatingly:-2.4,devastation:-1.8,devastations:-1.9,devastative:-3.2,devastator:-2.8,devastators:-2.9,devil:-3.4,deviled:-1.6,devilfish:-.8,devilfishes:-.6,deviling:-2.2,devilish:-2.1,devilishly:-1.6,devilishness:-2.3,devilkin:-2.4,devilled:-2.3,devilling:-1.8,devilment:-1.9,devilments:-1.1,devilries:-1.6,devilry:-2.8,devils:-2.7,deviltries:-1.5,deviltry:-2.8,devilwood:-.8,devilwoods:-1,devote:1.4,devoted:1.7,devotedly:1.6,devotedness:2,devotee:1.6,devotees:.5,devotement:1.5,devotements:1.1,devotes:1.6,devoting:2.1,devotion:2,devotional:1.2,devotionally:2.2,devotionals:1.2,devotions:1.8,diamond:1.4,dick:-2.3,dickhead:-3.1,die:-2.9,died:-2.6,difficult:-1.5,difficulties:-1.2,difficultly:-1.7,difficulty:-1.4,diffident:-1,dignified:2.2,dignifies:2,dignify:1.8,dignifying:2.1,dignitaries:.6,dignitary:1.9,dignities:1.4,dignity:1.7,dilemma:-.7,dipshit:-2.1,dire:-2,direful:-3.1,dirt:-1.4,dirtier:-1.4,dirtiest:-2.4,dirty:-1.9,disabling:-2.1,disadvantage:-1.8,disadvantaged:-1.7,disadvantageous:-1.8,disadvantageously:-2.1,disadvantageousness:-1.6,disadvantages:-1.7,disagree:-1.6,disagreeable:-1.7,disagreeableness:-1.7,disagreeablenesses:-1.9,disagreeably:-1.5,disagreed:-1.3,disagreeing:-1.4,disagreement:-1.5,disagreements:-1.8,disagrees:-1.3,disappear:-.9,disappeared:-.9,disappears:-1.4,disappoint:-1.7,disappointed:-2.1,disappointedly:-1.7,disappointing:-2.2,disappointingly:-1.9,disappointment:-2.3,disappointments:-2,disappoints:-1.6,disaster:-3.1,disasters:-2.6,disastrous:-2.9,disbelieve:-1.2,discard:-1,discarded:-1.4,discarding:-.7,discards:-1,discomfort:-1.8,discomfortable:-1.6,discomforted:-1.6,discomforting:-1.6,discomforts:-1.3,disconsolate:-2.3,disconsolation:-1.7,discontented:-1.8,discord:-1.7,discounted:.2,discourage:-1.8,discourageable:-1.2,discouraged:-1.7,discouragement:-2,discouragements:-1.8,discourager:-1.7,discouragers:-1.9,discourages:-1.9,discouraging:-1.9,discouragingly:-1.8,discredited:-1.9,disdain:-2.1,disgrace:-2.2,disgraced:-2,disguise:-1,disguised:-1.1,disguises:-1,disguising:-1.3,disgust:-2.9,disgusted:-2.4,disgustedly:-3,disgustful:-2.6,disgusting:-2.4,disgustingly:-2.9,disgusts:-2.1,dishearten:-2,disheartened:-2.2,disheartening:-1.8,dishearteningly:-2,disheartenment:-2.3,disheartenments:-2.2,disheartens:-2.2,dishonest:-2.7,disillusion:-1,disillusioned:-1.9,disillusioning:-1.3,disillusionment:-1.7,disillusionments:-1.5,disillusions:-1.6,disinclined:-1.1,disjointed:-1.3,dislike:-1.6,disliked:-1.7,dislikes:-1.7,disliking:-1.3,dismal:-3,dismay:-1.8,dismayed:-1.9,dismaying:-2.2,dismayingly:-1.9,dismays:-1.8,disorder:-1.7,disorganized:-1.2,disoriented:-1.5,disparage:-2,disparaged:-1.4,disparages:-1.6,disparaging:-2.2,displeased:-1.9,dispute:-1.7,disputed:-1.4,disputes:-1.1,disputing:-1.7,disqualified:-1.8,disquiet:-1.3,disregard:-1.1,disregarded:-1.6,disregarding:-.9,disregards:-1.4,disrespect:-1.8,disrespected:-2,disruption:-1.5,disruptions:-1.4,disruptive:-1.3,dissatisfaction:-2.2,dissatisfactions:-1.9,dissatisfactory:-2,dissatisfied:-1.6,dissatisfies:-1.8,dissatisfy:-2.2,dissatisfying:-2.4,distort:-1.3,distorted:-1.7,distorting:-1.1,distorts:-1.4,distract:-1.2,distractable:-1.3,distracted:-1.4,distractedly:-.9,distractibility:-1.3,distractible:-1.5,distracting:-1.2,distractingly:-1.4,distraction:-1.6,distractions:-1,distractive:-1.6,distracts:-1.3,distraught:-2.6,distress:-2.4,distressed:-1.8,distresses:-1.6,distressful:-2.2,distressfully:-1.7,distressfulness:-2.4,distressing:-1.7,distressingly:-2.2,distrust:-1.8,distrusted:-2.4,distrustful:-2.1,distrustfully:-1.8,distrustfulness:-1.6,distrusting:-2.1,distrusts:-1.3,disturb:-1.7,disturbance:-1.6,disturbances:-1.4,disturbed:-1.6,disturber:-1.4,disturbers:-2.1,disturbing:-2.3,disturbingly:-2.3,disturbs:-1.9,dithering:-.5,divination:1.7,divinations:1.1,divinatory:1.6,divine:2.6,divined:.8,divinely:2.9,diviner:.3,diviners:1.2,divines:.8,divinest:2.7,diving:.3,divining:.9,divinise:.5,divinities:1.8,divinity:2.7,divinize:2.3,dizzy:-.9,dodging:-.4,dodgy:-.9,dolorous:-2.2,dominance:.8,dominances:-.1,dominantly:.2,dominants:.2,dominate:-.5,dominates:.2,dominating:-1.2,domination:-.2,dominations:-.3,dominative:-.7,dominators:-.4,dominatrices:-.2,dominatrix:-.5,dominatrixes:.6,doom:-1.7,doomed:-3.2,doomful:-2.1,dooming:-2.8,dooms:-1.1,doomsayer:-.7,doomsayers:-1.7,doomsaying:-1.5,doomsayings:-1.5,doomsday:-2.8,doomsdayer:-2.2,doomsdays:-2.4,doomster:-2.2,doomsters:-1.6,doomy:-1.1,dork:-1.4,dorkier:-1.1,dorkiest:-1.2,dorks:-.5,dorky:-1.1,doubt:-1.5,doubtable:-1.5,doubted:-1.1,doubter:-1.6,doubters:-1.3,doubtful:-1.4,doubtfully:-1.2,doubtfulness:-1.2,doubting:-1.4,doubtingly:-1.4,doubtless:.9,doubtlessly:1.2,doubtlessness:.8,doubts:-1.2,douche:-1.5,douchebag:-3,downcast:-1.8,downhearted:-2.3,downside:-1,drag:-.9,dragged:-.2,drags:-.7,drained:-1.5,dread:-2,dreaded:-2.7,dreadful:-1.9,dreadfully:-2.7,dreadfulness:-3.2,dreadfuls:-2.4,dreading:-2.4,dreadlock:-.4,dreadlocks:-.2,dreadnought:-.6,dreadnoughts:-.4,dreads:-1.4,dream:1,dreams:1.7,dreary:-1.4,droopy:-.8,drop:-1.1,drown:-2.7,drowned:-2.9,drowns:-2.2,drunk:-1.4,dubious:-1.5,dud:-1,dull:-1.7,dullard:-1.6,dullards:-1.8,dulled:-1.5,duller:-1.7,dullest:-1.7,dulling:-1.1,dullish:-1.1,dullness:-1.4,dullnesses:-1.9,dulls:-1,dullsville:-2.4,dully:-1.1,dumb:-2.3,dumbass:-2.6,dumbbell:-.8,dumbbells:-.2,dumbcane:-.3,dumbcanes:-.6,dumbed:-1.4,dumber:-1.5,dumbest:-2.3,dumbfound:-.1,dumbfounded:-1.6,dumbfounder:-1,dumbfounders:-1,dumbfounding:-.8,dumbfounds:-.3,dumbhead:-2.6,dumbheads:-1.9,dumbing:-.5,dumbly:-1.3,dumbness:-1.9,dumbs:-1.5,dumbstruck:-1,dumbwaiter:.2,dumbwaiters:-.1,dump:-1.6,dumpcart:-.6,dumped:-1.7,dumper:-1.2,dumpers:-.8,dumpier:-1.4,dumpiest:-1.6,dumpiness:-1.2,dumping:-1.3,dumpings:-1.1,dumpish:-1.8,dumpling:.4,dumplings:-.3,dumps:-1.7,dumpster:-.6,dumpsters:-1,dumpy:-1.7,dupe:-1.5,duped:-1.8,dwell:.5,dwelled:.4,dweller:.3,dwellers:-.3,dwelling:.1,dwells:-.1,dynamic:1.6,dynamical:1.2,dynamically:1.5,dynamics:1.1,dynamism:1.6,dynamisms:1.2,dynamist:1.4,dynamistic:1.5,dynamists:.9,dynamite:.7,dynamited:-.9,dynamiter:-1.2,dynamiters:.4,dynamites:-.3,dynamitic:.9,dynamiting:.2,dynamometer:.3,dynamometers:.3,dynamometric:.3,dynamometry:.6,dynamos:.3,dynamotor:.6,dysfunction:-1.8,eager:1.5,eagerly:1.6,eagerness:1.7,eagers:1.6,earnest:2.3,ease:1.5,eased:1.2,easeful:1.5,easefully:1.4,easel:.3,easement:1.6,easements:.4,eases:1.3,easier:1.8,easiest:1.8,easily:1.4,easiness:1.6,easing:1,easy:1.9,easygoing:1.3,easygoingness:1.5,ecstacy:3.3,ecstasies:2.3,ecstasy:2.9,ecstatic:2.3,ecstatically:2.8,ecstatics:2.9,eerie:-1.5,eery:-.9,effective:2.1,effectively:1.9,efficiencies:1.6,efficiency:1.5,efficient:1.8,efficiently:1.7,effin:-2.3,egotism:-1.4,egotisms:-1,egotist:-2.3,egotistic:-1.4,egotistical:-.9,egotistically:-1.8,egotists:-1.7,elated:3.2,elation:1.5,elegance:2.1,elegances:1.8,elegancies:1.6,elegancy:2.1,elegant:2.1,elegantly:1.9,embarrass:-1.2,embarrassable:-1.6,embarrassed:-1.5,embarrassedly:-1.1,embarrasses:-1.7,embarrassing:-1.6,embarrassingly:-1.7,embarrassment:-1.9,embarrassments:-1.7,embittered:-.4,embrace:1.3,emergency:-1.6,emotional:.6,empathetic:1.7,emptied:-.7,emptier:-.7,emptiers:-.7,empties:-.7,emptiest:-1.8,emptily:-1,emptiness:-1.9,emptinesses:-1.5,emptins:-.3,empty:-.8,emptying:-.6,enchanted:1.6,encourage:2.3,encouraged:1.5,encouragement:1.8,encouragements:2.1,encourager:1.5,encouragers:1.5,encourages:1.9,encouraging:2.4,encouragingly:2,endorse:1.3,endorsed:1,endorsement:1.3,endorses:1.4,enemies:-2.2,enemy:-2.5,energetic:1.9,energetically:1.8,energetics:.3,energies:.9,energise:2.2,energised:2.1,energises:2.2,energising:1.9,energization:1.6,energizations:1.5,energize:2.1,energized:2.3,energizer:2.1,energizers:1.7,energizes:2.1,energizing:2,energy:1.1,engage:1.4,engaged:1.7,engagement:2,engagements:.6,engager:1.1,engagers:1,engages:1,engaging:1.4,engagingly:1.5,engrossed:.6,enjoy:2.2,enjoyable:1.9,enjoyableness:1.9,enjoyably:1.8,enjoyed:2.3,enjoyer:2.2,enjoyers:2.2,enjoying:2.4,enjoyment:2.6,enjoyments:2,enjoys:2.3,enlighten:2.3,enlightened:2.2,enlightening:2.3,enlightens:1.7,ennui:-1.2,enrage:-2.6,enraged:-1.7,enrages:-1.8,enraging:-2.8,enrapture:3,enslave:-3.1,enslaved:-1.7,enslaves:-1.6,ensure:1.6,ensuring:1.1,enterprising:2.3,entertain:1.3,entertained:1.7,entertainer:1.6,entertainers:1,entertaining:1.9,entertainingly:1.9,entertainment:1.8,entertainments:2.3,entertains:2.4,enthral:.4,enthuse:1.6,enthused:2,enthuses:1.7,enthusiasm:1.9,enthusiasms:2,enthusiast:1.5,enthusiastic:2.2,enthusiastically:2.6,enthusiasts:1.4,enthusing:1.9,entitled:1.1,entrusted:.8,envied:-1.1,envier:-1,enviers:-1.1,envies:-.8,envious:-1.1,envy:-1.1,envying:-.8,envyingly:-1.3,erroneous:-1.8,error:-1.7,errors:-1.4,escape:.7,escapes:.5,escaping:.2,esteemed:1.9,ethical:2.3,euphoria:3.3,euphoric:3.2,eviction:-2,evil:-3.4,evildoer:-3.1,evildoers:-2.4,evildoing:-3.1,evildoings:-2.5,eviler:-2.1,evilest:-2.5,eviller:-2.9,evillest:-3.3,evilly:-3.4,evilness:-3.1,evils:-2.7,exaggerate:-.6,exaggerated:-.4,exaggerates:-.6,exaggerating:-.7,exasperated:-1.8,excel:2,excelled:2.2,excellence:3.1,excellences:2.5,excellencies:2.4,excellency:2.5,excellent:2.7,excellently:3.1,excelling:2.5,excels:2.5,excelsior:.7,excitabilities:1.5,excitability:1.2,excitable:1.5,excitableness:1,excitant:1.8,excitants:1.2,excitation:1.8,excitations:1.8,excitative:.3,excitatory:1.1,excite:2.1,excited:1.4,excitedly:2.3,excitement:2.2,excitements:1.9,exciter:1.9,exciters:1.4,excites:2.1,exciting:2.2,excitingly:1.9,exciton:.3,excitonic:.2,excitons:.8,excitor:.5,exclude:-.9,excluded:-1.4,exclusion:-1.2,exclusive:.5,excruciate:-2.7,excruciated:-1.3,excruciates:-1,excruciating:-3.3,excruciatingly:-2.9,excruciation:-3.4,excruciations:-1.9,excuse:.3,exempt:.4,exhaust:-1.2,exhausted:-1.5,exhauster:-1.3,exhausters:-1.3,exhaustibility:-.8,exhaustible:-1,exhausting:-1.5,exhaustion:-1.5,exhaustions:-1.1,exhaustive:-.5,exhaustively:-.7,exhaustiveness:-1.1,exhaustless:.2,exhaustlessness:.9,exhausts:-1.1,exhilarated:3,exhilarates:2.8,exhilarating:1.7,exonerate:1.8,exonerated:1.8,exonerates:1.6,exonerating:1,expand:1.3,expands:.4,expel:-1.9,expelled:-1,expelling:-1.6,expels:-1.6,exploit:-.4,exploited:-2,exploiting:-1.9,exploits:-1.4,exploration:.9,explorations:.3,expose:-.6,exposed:-.3,exposes:-.5,exposing:-1.1,extend:.7,extends:.5,exuberant:2.8,exultant:3,exultantly:1.4,fab:2,fabulous:2.4,fabulousness:2.8,fad:.9,fag:-2.1,faggot:-3.4,faggots:-3.2,fail:-2.5,failed:-2.3,failing:-2.3,failingly:-1.4,failings:-2.2,faille:.1,fails:-1.8,failure:-2.3,failures:-2,fainthearted:-.3,fair:1.3,faith:1.8,faithed:1.3,faithful:1.9,faithfully:1.8,faithfulness:1.9,faithless:-1,faithlessly:-.9,faithlessness:-1.8,faiths:1.8,fake:-2.1,fakes:-1.8,faking:-1.8,fallen:-1.5,falling:-.6,falsified:-1.6,falsify:-2,fame:1.9,fan:1.3,fantastic:2.6,fantastical:2,fantasticalities:2.1,fantasticality:1.7,fantasticalness:1.3,fantasticate:1.5,fantastico:.4,farce:-1.7,fascinate:2.4,fascinated:2.1,fascinates:2,fascination:2.2,fascinating:2.5,fascist:-2.6,fascists:-.8,fatal:-2.5,fatalism:-.6,fatalisms:-1.7,fatalist:-.5,fatalistic:-1,fatalists:-1.2,fatalities:-2.9,fatality:-3.5,fatally:-3.2,fatigue:-1,fatigued:-1.4,fatigues:-1.3,fatiguing:-1.2,fatiguingly:-1.5,fault:-1.7,faulted:-1.4,faultfinder:-.8,faultfinders:-1.5,faultfinding:-2.1,faultier:-2.1,faultiest:-2.1,faultily:-2,faultiness:-1.5,faulting:-1.4,faultless:2,faultlessly:2,faultlessness:1.1,faults:-2.1,faulty:-1.3,fav:2,fave:1.9,favor:1.7,favorable:2.1,favorableness:2.2,favorably:1.6,favored:1.8,favorer:1.3,favorers:1.4,favoring:1.8,favorite:2,favorited:1.7,favorites:1.8,favoritism:.7,favoritisms:.7,favors:1,favour:1.9,favoured:1.8,favourer:1.6,favourers:1.6,favouring:1.3,favours:1.8,fear:-2.2,feared:-2.2,fearful:-2.2,fearfuller:-2.2,fearfullest:-2.5,fearfully:-2.2,fearfulness:-1.8,fearing:-2.7,fearless:1.9,fearlessly:1.1,fearlessness:1.1,fears:-1.8,fearsome:-1.7,"fed up":-1.8,feeble:-1.2,feeling:.5,felonies:-2.5,felony:-2.5,ferocious:-.4,ferociously:-1.1,ferociousness:-1,ferocities:-1,ferocity:-.7,fervent:1.1,fervid:.5,festival:2.2,festivalgoer:1.3,festivalgoers:1.2,festivals:1.5,festive:2,festively:2.2,festiveness:2.4,festivities:2.1,festivity:2.2,feud:-1.4,feudal:-.8,feudalism:-.9,feudalisms:-.2,feudalist:-.9,feudalistic:-1.1,feudalities:-.4,feudality:-.5,feudalization:-.3,feudalize:-.5,feudalized:-.8,feudalizes:-.1,feudalizing:-.7,feudally:-.6,feudaries:-.3,feudary:-.8,feudatories:-.5,feudatory:-.1,feuded:-2.2,feuding:-1.6,feudist:-1.1,feudists:-.7,feuds:-1.4,fiasco:-2.3,fidgety:-1.4,fiery:-1.4,fiesta:2.1,fiestas:1.5,fight:-1.6,fighter:.6,fighters:-.2,fighting:-1.5,fightings:-1.9,fights:-1.7,fine:.8,fire:-1.4,fired:-2.6,firing:-1.4,fit:1.5,fitness:1.1,flagship:.4,flatter:.4,flattered:1.6,flatterer:-.3,flatterers:.3,flatteries:1.2,flattering:1.3,flatteringly:1,flatters:.6,flattery:.4,flawless:2.3,flawlessly:.8,flees:-.7,flexibilities:1,flexibility:1.4,flexible:.9,flexibly:1.3,flirtation:1.7,flirtations:-.1,flirtatious:.5,flirtatiously:-.1,flirtatiousness:.6,flirted:-.2,flirter:-.4,flirters:.6,flirtier:-.1,flirtiest:.4,flirting:.8,flirts:.7,flirty:.6,flop:-1.4,flops:-1.4,flu:-1.6,flunk:-1.3,flunked:-2.1,flunker:-1.9,flunkers:-1.6,flunkey:-1.8,flunkeys:-.6,flunkies:-1.4,flunking:-1.5,flunks:-1.8,flunky:-1.8,flustered:-1,focused:1.6,foe:-1.9,foehns:.2,foeman:-1.8,foemen:-.3,foes:-2,foetal:-.1,foetid:-2.3,foetor:-3,foetors:-2.1,foetus:.2,foetuses:.2,fond:1.9,fondly:1.9,fondness:2.5,fool:-1.9,fooled:-1.6,fooleries:-1.8,foolery:-1.8,foolfish:-.8,foolfishes:-.4,foolhardier:-1.5,foolhardiest:-1.3,foolhardily:-1,foolhardiness:-1.6,foolhardy:-1.4,fooling:-1.7,foolish:-1.1,foolisher:-1.7,foolishest:-1.4,foolishly:-1.8,foolishness:-1.8,foolishnesses:-2,foolproof:1.6,fools:-2.2,foolscaps:-.8,forbid:-1.3,forbiddance:-1.4,forbiddances:-1,forbidden:-1.8,forbidder:-1.6,forbidders:-1.5,forbidding:-1.9,forbiddingly:-1.9,forbids:-1.3,forced:-2,foreclosure:-.5,foreclosures:-2.4,forgave:1.4,forget:-.9,forgetful:-1.1,forgivable:1.7,forgivably:1.6,forgive:1.1,forgiven:1.6,forgiveness:1.1,forgiver:1.7,forgivers:1.2,forgives:1.7,forgiving:1.9,forgivingly:1.4,forgivingness:1.8,forgotten:-.9,fortunate:1.9,fought:-1.3,foughten:-1.9,frantic:-1.9,frantically:-1.4,franticness:-.7,fraud:-2.8,frauds:-2.3,fraudster:-2.5,fraudsters:-2.4,fraudulence:-2.3,fraudulent:-2.2,freak:-1.9,freaked:-1.2,freakier:-1.3,freakiest:-1.6,freakiness:-1.4,freaking:-1.8,freakish:-2.1,freakishly:-.8,freakishness:-1.4,freakout:-1.8,freakouts:-1.5,freaks:-.4,freaky:-1.5,free:2.3,freebase:-.1,freebased:.8,freebases:.8,freebasing:-.4,freebee:1.3,freebees:1.3,freebie:1.8,freebies:1.8,freeboard:.3,freeboards:.7,freeboot:-.7,freebooter:-1.7,freebooters:-.2,freebooting:-.8,freeborn:1.2,freed:1.7,freedman:1.1,freedmen:.7,freedom:3.2,freedoms:1.2,freedwoman:1.6,freedwomen:1.3,freeform:.9,freehand:.5,freehanded:1.4,freehearted:1.5,freehold:.7,freeholder:.5,freeholders:.1,freeholds:1,freeing:2.1,freelance:1.2,freelanced:.7,freelancer:1.1,freelancers:.4,freelances:.7,freelancing:.4,freeload:-1.9,freeloaded:-1.6,freeloader:-.7,freeloaders:-.1,freeloading:-1.3,freeloads:-1.3,freely:1.9,freeman:1.7,freemartin:-.5,freemasonries:.7,freemasonry:.3,freemen:1.5,freeness:1.6,freenesses:1.7,freer:1.1,freers:1,frees:1.2,freesia:.4,freesias:.4,freest:1.6,freestanding:1.1,freestyle:.7,freestyler:.4,freestylers:.8,freestyles:.3,freethinker:1,freethinkers:1,freethinking:1.1,freeware:.7,freeway:.2,freewheel:.5,freewheeled:.3,freewheeler:.2,freewheelers:-.3,freewheeling:.5,freewheelingly:.8,freewheels:.6,freewill:1,freewriting:.8,freeze:.2,freezers:-.1,freezes:-.1,freezing:-.4,freezingly:-1.6,frenzy:-1.3,fresh:1.3,friend:2.2,friended:1.7,friending:1.8,friendless:-1.5,friendlessness:-.3,friendlier:2,friendlies:2.2,friendliest:2.6,friendlily:1.8,friendliness:2,friendly:2.2,friends:2.1,friendship:1.9,friendships:1.6,fright:-1.6,frighted:-1.4,frighten:-1.4,frightened:-1.9,frightening:-2.2,frighteningly:-2.1,frightens:-1.7,frightful:-2.3,frightfully:-1.7,frightfulness:-1.9,frighting:-1.5,frights:-1.1,frisky:1,frowning:-1.4,frustrate:-2,frustrated:-2.4,frustrates:-1.9,frustrating:-1.9,frustratingly:-2,frustration:-2.1,frustrations:-2,fuck:-2.5,fucked:-3.4,fucker:-3.3,fuckers:-2.9,fuckface:-3.2,fuckhead:-3.1,fucks:-2.1,fucktard:-3.1,fud:-1.1,fuked:-2.5,fuking:-3.2,fulfill:1.9,fulfilled:1.8,fulfills:1,fume:-1.2,fumed:-1.8,fumeless:.3,fumelike:-.7,fumer:.7,fumers:-.8,fumes:-.1,fumet:.4,fumets:-.4,fumette:-.6,fuming:-2.7,fun:2.3,funeral:-1.5,funerals:-1.6,funky:-.4,funned:2.3,funnel:.1,funneled:.1,funnelform:.5,funneling:-.1,funnelled:-.1,funnelling:.1,funnels:.4,funner:2.2,funnest:2.9,funnier:1.7,funnies:1.3,funniest:2.6,funnily:1.9,funniness:1.8,funninesses:1.6,funning:1.8,funny:1.9,funnyman:1.4,funnymen:1.3,furious:-2.7,furiously:-1.9,fury:-2.7,futile:-1.9,gag:-1.4,gagged:-1.3,gain:2.4,gained:1.6,gaining:1.8,gains:1.4,gallant:1.7,gallantly:1.9,gallantry:2.6,geek:-.8,geekier:.2,geekiest:-.1,geeks:-.4,geeky:-.6,generosities:2.6,generosity:2.3,generous:2.3,generously:1.8,generousness:2.4,genial:1.8,gentle:1.9,gentler:1.4,gentlest:1.8,gently:2,ghost:-1.3,giddy:-.6,gift:1.9,giggle:1.8,giggled:1.5,giggler:.6,gigglers:1.4,giggles:.8,gigglier:1,giggliest:1.7,giggling:1.5,gigglingly:1.1,giggly:1,giver:1.4,givers:1.7,giving:1.4,glad:2,gladly:1.4,glamor:2.1,glamorise:1.3,glamorised:1.8,glamorises:2.1,glamorising:1.2,glamorization:1.6,glamorize:1.7,glamorized:2.1,glamorizer:2.4,glamorizers:1.6,glamorizes:2.4,glamorizing:1.8,glamorous:2.3,glamorously:2.1,glamors:1.4,glamour:2.4,glamourize:.8,glamourless:-1.6,glamourous:2,glamours:1.9,glee:3.2,gleeful:2.9,gloom:-2.6,gloomed:-1.9,gloomful:-2.1,gloomier:-1.5,gloomiest:-1.8,gloominess:-1.8,gloominesses:-1,glooming:-1.8,glooms:-.9,gloomy:-.6,gloried:2.4,glories:2.1,glorification:2,glorified:2.3,glorifier:2.3,glorifiers:1.6,glorifies:2.2,glorify:2.7,glorifying:2.4,gloriole:1.5,glorioles:1.2,glorious:3.2,gloriously:2.9,gloriousness:2.6,glory:2.5,glum:-2.1,gn8:.6,god:1.1,goddam:-2.5,goddammed:-2.4,goddamn:-2.1,goddamned:-1.8,goddamns:-2.1,goddams:-1.9,godsend:2.8,good:1.9,goodness:2,gorgeous:3,gorgeously:2.3,gorgeousness:2.9,gorgeousnesses:2.1,gossip:-.7,gossiped:-1.1,gossiper:-1.1,gossipers:-1.1,gossiping:-1.6,gossipmonger:-1,gossipmongers:-1.4,gossipped:-1.3,gossipping:-1.8,gossipries:-.8,gossipry:-1.2,gossips:-1.3,gossipy:-1.3,grace:1.8,graced:.9,graceful:2,gracefuller:2.2,gracefullest:2.8,gracefully:2.4,gracefulness:2.2,graces:1.6,gracile:1.7,graciles:.6,gracilis:.4,gracility:1.2,gracing:1.3,gracioso:1,gracious:2.6,graciously:2.3,graciousness:2.4,grand:2,grandee:1.1,grandees:1.2,grander:1.7,grandest:2.4,grandeur:2.4,grandeurs:2.1,grant:1.5,granted:1,granting:1.3,grants:.9,grateful:2,gratefuller:1.8,gratefully:2.1,gratefulness:2.2,graticule:.1,graticules:.2,gratification:1.6,gratifications:1.8,gratified:1.6,gratifies:1.5,gratify:1.3,gratifying:2.3,gratifyingly:2,gratin:.4,grating:-.4,gratingly:-.2,gratings:-.8,gratins:.2,gratis:.2,gratitude:2.3,gratz:2,grave:-1.6,graved:-.9,gravel:-.5,graveled:-.5,graveless:-1.3,graveling:-.4,gravelled:-.9,gravelling:-.4,gravelly:-.9,gravels:-.5,gravely:-1.5,graven:-.9,graveness:-1.5,graver:-1.1,gravers:-1.2,graves:-1.2,graveside:-.8,gravesides:-1.6,gravest:-1.3,gravestone:-.7,gravestones:-.5,graveyard:-1.2,graveyards:-1.2,great:3.1,greater:1.5,greatest:3.2,greed:-1.7,greedier:-2,greediest:-2.8,greedily:-1.9,greediness:-1.7,greeds:-1,greedy:-1.3,greenwash:-1.8,greenwashing:-.4,greet:1.3,greeted:1.1,greeting:1.6,greetings:1.8,greets:.6,grey:.2,grief:-2.2,grievance:-2.1,grievances:-1.5,grievant:-.8,grievants:-1.1,grieve:-1.6,grieved:-2,griever:-1.9,grievers:-.3,grieves:-2.1,grieving:-2.3,grievous:-2,grievously:-1.7,grievousness:-2.7,grim:-2.7,grimace:-1,grimaced:-2,grimaces:-1.8,grimacing:-1.4,grimalkin:-.9,grimalkins:-.9,grime:-1.5,grimed:-1.2,grimes:-1,grimier:-1.6,grimiest:-.7,grimily:-.7,griminess:-1.6,griming:-.7,grimly:-1.3,grimmer:-1.5,grimmest:-.8,grimness:-.8,grimy:-1.8,grin:2.1,grinned:1.1,grinner:1.1,grinners:1.6,grinning:1.5,grins:.9,gross:-2.1,grossed:-.4,grosser:-.3,grosses:-.8,grossest:-2.1,grossing:-.3,grossly:-.9,grossness:-1.8,grossular:-.3,grossularite:-.1,grossularites:-.7,grossulars:-.3,grouch:-2.2,grouched:-.8,grouches:-.9,grouchier:-2,grouchiest:-2.3,grouchily:-1.4,grouchiness:-2,grouching:-1.7,grouchy:-1.9,growing:.7,growth:1.6,guarantee:1,guilt:-1.1,guiltier:-2,guiltiest:-1.7,guiltily:-1.1,guiltiness:-1.8,guiltless:.8,guiltlessly:.7,guiltlessness:.6,guilts:-1.4,guilty:-1.8,gullibility:-1.6,gullible:-1.5,gun:-1.4,h8:-2.7,ha:1.4,hacked:-1.7,haha:2,hahaha:2.6,hahas:1.8,hail:.3,hailed:.9,hallelujah:3,handsome:2.2,handsomely:1.9,handsomeness:2.4,handsomer:2,handsomest:2.6,hapless:-1.4,haplessness:-1.4,happier:2.4,happiest:3.2,happily:2.6,happiness:2.6,happing:1.1,happy:2.7,harass:-2.2,harassed:-2.5,harasser:-2.4,harassers:-2.8,harasses:-2.5,harassing:-2.5,harassment:-2.5,harassments:-2.6,hard:-.4,hardier:-.6,hardship:-1.3,hardy:1.7,harm:-2.5,harmed:-2.1,harmfully:-2.6,harmfulness:-2.6,harming:-2.6,harmless:1,harmlessly:1.4,harmlessness:.8,harmonic:1.8,harmonica:.6,harmonically:2.1,harmonicas:.1,harmonicist:.5,harmonicists:.9,harmonics:1.5,harmonies:1.3,harmonious:2,harmoniously:1.9,harmoniousness:1.8,harmonise:1.8,harmonised:1.3,harmonising:1.4,harmonium:.9,harmoniums:.8,harmonization:1.9,harmonizations:.9,harmonize:1.7,harmonized:1.6,harmonizer:1.6,harmonizers:1.6,harmonizes:1.5,harmonizing:1.4,harmony:1.7,harms:-2.2,harried:-1.4,harsh:-1.9,harsher:-2.2,harshest:-2.9,hate:-2.7,hated:-3.2,hateful:-2.2,hatefully:-2.3,hatefulness:-3.6,hater:-1.8,haters:-2.2,hates:-1.9,hating:-2.3,hatred:-3.2,haunt:-1.7,haunted:-2.1,haunting:-1.1,haunts:-1,havoc:-2.9,healthy:1.7,heartbreak:-2.7,heartbreaker:-2.2,heartbreakers:-2.1,heartbreaking:-2,heartbreakingly:-1.8,heartbreaks:-1.8,heartbroken:-3.3,heartfelt:2.5,heartless:-2.2,heartlessly:-2.8,heartlessness:-2.8,heartwarming:2.1,heaven:2.3,heavenlier:3,heavenliest:2.7,heavenliness:2.7,heavenlinesses:2.3,heavenly:3,heavens:1.7,heavenward:1.4,heavenwards:1.2,heavyhearted:-2.1,heh:-.6,hell:-3.6,hellish:-3.2,help:1.7,helper:1.4,helpers:1.1,helpful:1.8,helpfully:2.3,helpfulness:1.9,helping:1.2,helpless:-2,helplessly:-1.4,helplessness:-2.1,helplessnesses:-1.7,helps:1.6,hero:2.6,heroes:2.3,heroic:2.6,heroical:2.9,heroically:2.4,heroicomic:1,heroicomical:1.1,heroics:2.4,heroin:-2.2,heroine:2.7,heroines:1.8,heroinism:-2,heroism:2.8,heroisms:2.2,heroize:2.1,heroized:2,heroizes:2.2,heroizing:1.9,heron:.1,heronries:.7,heronry:.1,herons:.5,heros:1.3,hesitance:-.9,hesitancies:-1,hesitancy:-.9,hesitant:-1,hesitantly:-1.2,hesitate:-1.1,hesitated:-1.3,hesitater:-1.4,hesitaters:-1.4,hesitates:-1.4,hesitating:-1.4,hesitatingly:-1.5,hesitation:-1.1,hesitations:-1.1,hid:-.4,hide:-.7,hides:-.7,hiding:-1.2,highlight:1.4,hilarious:1.7,hindrance:-1.7,hoax:-1.1,holiday:1.7,holidays:1.6,homesick:-.7,homesickness:-1.8,homesicknesses:-1.8,honest:2.3,honester:1.9,honestest:3,honesties:1.8,honestly:2,honesty:2.2,honor:2.2,honorability:2.2,honorable:2.5,honorableness:2.2,honorably:2.4,honoraria:.6,honoraries:1.5,honorarily:1.9,honorarium:.7,honorariums:1,honorary:1.4,honored:2.8,honoree:2.1,honorees:2.3,honorer:1.7,honorers:1.3,honorific:1.4,honorifically:2.2,honorifics:1.7,honoring:2.3,honors:2.3,honour:2.7,honourable:2.1,honoured:2.2,honourer:1.8,honourers:1.6,honouring:2.1,honours:2.2,hooligan:-1.5,hooliganism:-2.1,hooligans:-1.1,hooray:2.3,hope:1.9,hoped:1.6,hopeful:2.3,hopefully:1.7,hopefulness:1.6,hopeless:-2,hopelessly:-2.2,hopelessness:-3.1,hopes:1.8,hoping:1.8,horrendous:-2.8,horrendously:-1.9,horrent:-.9,horrible:-2.5,horribleness:-2.4,horribles:-2.1,horribly:-2.4,horrid:-2.5,horridly:-1.4,horridness:-2.3,horridnesses:-3,horrific:-3.4,horrifically:-2.9,horrified:-2.5,horrifies:-2.9,horrify:-2.5,horrifying:-2.7,horrifyingly:-3.3,horror:-2.7,horrors:-2.7,hostile:-1.6,hostilely:-2.2,hostiles:-1.3,hostilities:-2.1,hostility:-2.5,huckster:-.9,hug:2.1,huge:1.3,huggable:1.6,hugged:1.7,hugger:1.6,huggers:1.8,hugging:1.8,hugs:2.2,humerous:1.4,humiliate:-2.5,humiliated:-1.4,humiliates:-1,humiliating:-1.2,humiliatingly:-2.6,humiliation:-2.7,humiliations:-2.4,humor:1.1,humoral:.6,humored:1.2,humoresque:1.2,humoresques:.9,humoring:2.1,humorist:1.2,humoristic:1.5,humorists:1.3,humorless:-1.3,humorlessness:-1.4,humorous:1.6,humorously:2.3,humorousness:2.4,humors:1.6,humour:2.1,humoured:1.1,humouring:1.7,humourous:2,hunger:-1,hurrah:2.6,hurrahed:1.9,hurrahing:2.4,hurrahs:2.1,hurray:2.7,hurrayed:1.8,hurraying:1.2,hurrays:2.4,hurt:-2.4,hurter:-2.3,hurters:-1.9,hurtful:-2.4,hurtfully:-2.6,hurtfulness:-1.9,hurting:-1.7,hurtle:-.3,hurtled:-.6,hurtles:-1,hurtless:.3,hurtling:-1.4,hurts:-2.1,hypocritical:-2,hysteria:-1.9,hysterical:-.1,hysterics:-1.8,ideal:2.4,idealess:-1.9,idealise:1.4,idealised:2.1,idealises:2,idealising:.6,idealism:1.7,idealisms:.8,idealist:1.6,idealistic:1.8,idealistically:1.7,idealists:.7,idealities:1.5,ideality:1.9,idealization:1.8,idealizations:1.4,idealize:1.2,idealized:1.8,idealizer:1.3,idealizers:1.9,idealizes:2,idealizing:1.4,idealless:-1.7,ideally:1.8,idealogues:.5,idealogy:.8,ideals:.8,idiot:-2.3,idiotic:-2.6,ignorable:-1,ignorami:-1.9,ignoramus:-1.9,ignoramuses:-2.3,ignorance:-1.5,ignorances:-1.2,ignorant:-1.1,ignorantly:-1.6,ignorantness:-1.1,ignore:-1.5,ignored:-1.3,ignorer:-1.3,ignorers:-.7,ignores:-1.1,ignoring:-1.7,ill:-1.8,illegal:-2.6,illiteracy:-1.9,illness:-1.7,illnesses:-2.2,imbecile:-2.2,immobilized:-1.2,immoral:-2,immoralism:-1.6,immoralist:-2.1,immoralists:-1.7,immoralities:-1.1,immorality:-.6,immorally:-2.1,immortal:1,immune:1.2,impatience:-1.8,impatiens:-.2,impatient:-1.2,impatiently:-1.7,imperfect:-1.3,impersonal:-1.3,impolite:-1.6,impolitely:-1.8,impoliteness:-1.8,impolitenesses:-2.3,importance:1.5,importancies:.4,importancy:1.4,important:.8,importantly:1.3,impose:-1.2,imposed:-.3,imposes:-.4,imposing:-.4,impotent:-1.1,impress:1.9,impressed:2.1,impresses:2.1,impressibility:1.2,impressible:.8,impressing:2.5,impression:.9,impressionable:.2,impressionism:.8,impressionisms:.5,impressionist:1,impressionistic:1.5,impressionistically:1.6,impressionists:.5,impressions:.9,impressive:2.3,impressively:2,impressiveness:1.7,impressment:-.4,impressments:.5,impressure:.6,imprisoned:-2,improve:1.9,improved:2.1,improvement:2,improvements:1.3,improver:1.8,improvers:1.3,improves:1.8,improving:1.8,inability:-1.7,inaction:-1,inadequacies:-1.7,inadequacy:-1.7,inadequate:-1.7,inadequately:-1,inadequateness:-1.7,inadequatenesses:-1.6,incapable:-1.6,incapacitated:-1.9,incensed:-2,incentive:1.5,incentives:1.3,incompetence:-2.3,incompetent:-2.1,inconsiderate:-1.9,inconvenience:-1.5,inconvenient:-1.4,increase:1.3,increased:1.1,indecision:-.8,indecisions:-1.1,indecisive:-1,indecisively:-.7,indecisiveness:-1.3,indecisivenesses:-.9,indestructible:.6,indifference:-.2,indifferent:-.8,indignant:-1.8,indignation:-2.4,indoctrinate:-1.4,indoctrinated:-.4,indoctrinates:-.6,indoctrinating:-.7,ineffective:-.5,ineffectively:-1.3,ineffectiveness:-1.3,ineffectual:-1.2,ineffectuality:-1.6,ineffectually:-1.1,ineffectualness:-1.3,infatuated:.2,infatuation:.6,infected:-2.2,inferior:-1.7,inferiorities:-1.9,inferiority:-1.1,inferiorly:-2,inferiors:-.5,inflamed:-1.4,influential:1.9,infringement:-2.1,infuriate:-2.2,infuriated:-3,infuriates:-2.6,infuriating:-2.4,inhibin:-.2,inhibit:-1.6,inhibited:-.4,inhibiting:-.4,inhibition:-1.5,inhibitions:-.8,inhibitive:-1.4,inhibitor:-.3,inhibitors:-1,inhibitory:-1,inhibits:-.9,injured:-1.7,injury:-1.8,injustice:-2.7,innocence:1.6,innocency:1.9,innocent:1.4,innocenter:.9,innocently:1.4,innocents:1.1,innovate:2.2,innovates:2,innovation:1.6,innovative:1.9,inquisition:-1.2,inquisitive:.7,insane:-1.7,insanity:-2.7,insecure:-1.8,insecurely:-1.4,insecureness:-1.8,insecurities:-1.8,insecurity:-1.8,insensitive:-.9,insensitivity:-1.8,insignificant:-1.4,insincere:-1.8,insincerely:-1.9,insincerity:-1.4,insipid:-2,inspiration:2.4,inspirational:2.3,inspirationally:2.3,inspirations:2.1,inspirator:1.9,inspirators:1.2,inspiratory:1.5,inspire:2.7,inspired:2.2,inspirer:2.2,inspirers:2,inspires:1.9,inspiring:1.8,inspiringly:2.6,inspirit:1.9,inspirited:1.3,inspiriting:1.8,inspiritingly:2.1,inspirits:.8,insult:-2.3,insulted:-2.3,insulter:-2,insulters:-2,insulting:-2.2,insultingly:-2.3,insults:-1.8,intact:.8,integrity:1.6,intellect:2,intellection:.6,intellections:.8,intellective:1.7,intellectively:.8,intellects:1.8,intellectual:2.3,intellectualism:2.2,intellectualist:2,intellectualistic:1.3,intellectualists:.8,intellectualities:1.7,intellectuality:1.7,intellectualization:1.5,intellectualize:1.5,intellectualized:1.2,intellectualizes:1.8,intellectualizing:.8,intellectually:1.4,intellectualness:1.5,intellectuals:1.6,intelligence:2.1,intelligencer:1.5,intelligencers:1.6,intelligences:1.6,intelligent:2,intelligential:1.9,intelligently:2,intelligentsia:1.5,intelligibility:1.5,intelligible:1.4,intelligibleness:1.5,intelligibly:1.2,intense:.3,interest:2,interested:1.7,interestedly:1.5,interesting:1.7,interestingly:1.7,interestingness:1.8,interests:1,interrogated:-1.6,interrupt:-1.4,interrupted:-1.2,interrupter:-1.1,interrupters:-1.3,interruptible:-1.3,interrupting:-1.2,interruption:-1.5,interruptions:-1.7,interruptive:-1.4,interruptor:-1.3,interrupts:-1.3,intimidate:-.8,intimidated:-1.9,intimidates:-1.3,intimidating:-1.9,intimidatingly:-1.1,intimidation:-1.8,intimidations:-1.4,intimidator:-1.6,intimidators:-1.6,intimidatory:-1.1,intricate:.6,intrigues:.9,invigorate:1.9,invigorated:.8,invigorates:2.1,invigorating:2.1,invigoratingly:2,invigoration:1.5,invigorations:1.2,invigorator:1.1,invigorators:1.2,invincible:2.2,invite:.6,inviting:1.3,invulnerable:1.3,irate:-2.9,ironic:-.5,irony:-.2,irrational:-1.4,irrationalism:-1.5,irrationalist:-2.1,irrationalists:-1.5,irrationalities:-1.5,irrationality:-1.7,irrationally:-1.6,irrationals:-1.1,irresistible:1.4,irresolute:-1.4,irresponsible:-1.9,irreversible:-.8,irritabilities:-1.7,irritability:-1.4,irritable:-2.1,irritableness:-1.7,irritably:-1.8,irritant:-2.3,irritants:-2.1,irritate:-1.8,irritated:-2,irritates:-1.7,irritating:-2,irritatingly:-2,irritation:-2.3,irritations:-1.5,irritative:-2,isolatable:.2,isolate:-.8,isolated:-1.3,isolates:-1.3,isolation:-1.7,isolationism:.4,isolationist:.7,isolations:-.5,isolator:-.4,isolators:-.4,itchy:-1.1,jackass:-1.8,jackasses:-2.8,jaded:-1.6,jailed:-2.2,jaunty:1.2,jealous:-2,jealousies:-2,jealously:-2,jealousness:-1.7,jealousy:-1.3,jeopardy:-2.1,jerk:-1.4,jerked:-.8,jerks:-1.1,jewel:1.5,jewels:2,jocular:1.2,join:1.2,joke:1.2,joked:1.3,joker:.5,jokes:1,jokester:1.5,jokesters:.9,jokey:1.1,joking:.9,jollied:2.4,jollier:2.4,jollies:2,jolliest:2.9,jollification:2.2,jollifications:2,jollify:2.1,jollily:2.7,jolliness:2.5,jollities:1.7,jollity:1.8,jolly:2.3,jollying:2.3,jovial:1.9,joy:2.8,joyance:2.3,joyed:2.9,joyful:2.9,joyfuller:2.4,joyfully:2.5,joyfulness:2.7,joying:2.5,joyless:-2.5,joylessly:-1.7,joylessness:-2.7,joyous:3.1,joyously:2.9,joyousness:2.8,joypop:-.2,joypoppers:-.1,joyridden:.6,joyride:1.1,joyrider:.7,joyriders:1.3,joyrides:.8,joyriding:.9,joyrode:1,joys:2.2,joystick:.7,joysticks:.2,jubilant:3,jumpy:-1,justice:2.4,justifiably:1,justified:1.7,keen:1.5,keened:.3,keener:.5,keeners:.6,keenest:1.9,keening:-.7,keenly:1,keenness:1.4,keens:.1,kewl:1.3,kidding:.4,kill:-3.7,killdeer:-1.1,killdeers:-.1,killdees:-.6,killed:-3.5,killer:-3.3,killers:-3.3,killick:.1,killie:-.1,killifish:-.1,killifishes:-.1,killing:-3.4,killingly:-2.6,killings:-3.5,killjoy:-2.1,killjoys:-1.7,killock:-.3,killocks:-.4,kills:-2.5,kind:2.4,kinder:2.2,kindly:2.2,kindness:2,kindnesses:2.3,kiss:1.8,kissable:2,kissably:1.9,kissed:1.6,kisser:1.7,kissers:1.5,kisses:2.3,kissing:2.7,kissy:1.8,kudos:2.3,lack:-1.3,lackadaisical:-1.6,lag:-1.4,lagged:-1.2,lagging:-1.1,lags:-1.5,laidback:.5,lame:-1.8,lamebrain:-1.6,lamebrained:-2.5,lamebrains:-1.2,lamedh:.1,lamella:-.1,lamellae:-.1,lamellas:.1,lamellibranch:.2,lamellibranchs:-.1,lamely:-2,lameness:-.8,lament:-2,lamentable:-1.5,lamentableness:-1.3,lamentably:-1.5,lamentation:-1.4,lamentations:-1.9,lamented:-1.4,lamenter:-1.2,lamenters:-.5,lamenting:-2,laments:-1.5,lamer:-1.4,lames:-1.2,lamest:-1.5,landmark:.3,laugh:2.6,laughable:.2,laughableness:1.2,laughably:1.2,laughed:2,laugher:1.7,laughers:1.7,laughing:2.2,laughingly:2.3,laughings:1.9,laughingstocks:-1.3,laughs:2.2,laughter:2.2,laughters:2.2,launched:.5,lawl:1.4,lawsuit:-.9,lawsuits:-.6,lazier:-2.3,laziest:-2.7,lazy:-1.5,leak:-1.4,leaked:-1.3,leave:-.2,leet:1.3,legal:.5,legally:.4,lenient:1.1,lethargic:-1.2,lethargy:-1.4,liabilities:-.8,liability:-.8,liar:-2.3,liards:-.4,liars:-2.4,libelous:-2.1,libertarian:.9,libertarianism:.4,libertarianisms:.1,libertarians:.1,liberties:2.3,libertinage:.2,libertine:-.9,libertines:.4,libertinisms:1.2,liberty:2.4,lied:-1.6,lies:-1.8,lifesaver:2.8,lighthearted:1.8,like:1.5,likeable:2,liked:1.8,likes:1.8,liking:1.7,limitation:-1.2,limited:-.9,litigation:-.8,litigious:-.8,livelier:1.7,liveliest:2.1,livelihood:.8,livelihoods:.9,livelily:1.8,liveliness:1.6,livelong:1.7,lively:1.9,livid:-2.5,lmao:2.9,loathe:-2.2,loathed:-2.1,loathes:-1.9,loathing:-2.7,lobby:.1,lobbying:-.3,lol:1.8,lone:-1.1,lonelier:-1.4,loneliest:-2.4,loneliness:-1.8,lonelinesses:-1.5,lonely:-1.5,loneness:-1.1,loner:-1.3,loners:-.9,lonesome:-1.5,lonesomely:-1.3,lonesomeness:-1.8,lonesomes:-1.4,longing:-.1,longingly:.7,longings:.4,loom:-.9,loomed:-1.1,looming:-.5,looms:-.6,loose:-1.3,looses:-.6,lose:-1.7,loser:-2.4,losers:-2.4,loses:-1.3,losing:-1.6,loss:-1.3,losses:-1.7,lossy:-1.2,lost:-1.3,louse:-1.6,loused:-1,louses:-1.3,lousewort:.1,louseworts:-.6,lousier:-2.2,lousiest:-2.6,lousily:-1.2,lousiness:-1.7,lousing:-1.1,lousy:-2.5,lovable:3,love:3.2,loved:2.9,lovelies:2.2,lovely:2.8,lover:2.8,loverly:2.8,lovers:2.4,loves:2.7,loving:2.9,lovingly:3.2,lovingness:2.7,low:-1.1,lowball:-.8,lowballed:-1.5,lowballing:-.7,lowballs:-1.2,lowborn:-.7,lowboys:-.6,lowbred:-2.6,lowbrow:-1.9,lowbrows:-.6,lowdown:-.8,lowdowns:-.2,lowe:.5,lowed:-.8,lower:-1.2,lowercase:.3,lowercased:-.2,lowerclassman:-.4,lowered:-.5,lowering:-1,lowermost:-1.4,lowers:-.5,lowery:-1.8,lowest:-1.6,lowing:-.5,lowish:-.9,lowland:-.1,lowlander:-.4,lowlanders:-.3,lowlands:-.1,lowlier:-1.7,lowliest:-1.8,lowlife:-1.5,lowlifes:-2.2,lowlight:-2,lowlights:-.3,lowlihead:-.3,lowliness:-1.1,lowlinesses:-1.2,lowlives:-2.1,lowly:-1,lown:.9,lowness:-1.3,lowrider:-.2,lowriders:.1,lows:-.8,lowse:-.7,loyal:2.1,loyalism:1,loyalisms:.9,loyalist:1.5,loyalists:1.1,loyally:2.1,loyalties:1.9,loyalty:2.5,luck:2,lucked:1.9,luckie:1.6,luckier:1.9,luckiest:2.9,luckily:2.3,luckiness:1,lucking:1.2,luckless:-1.3,lucks:1.6,lucky:1.8,ludicrous:-1.5,ludicrously:-.2,ludicrousness:-1.9,lugubrious:-2.1,lulz:2,lunatic:-2.2,lunatics:-1.6,lurk:-.8,lurking:-.5,lurks:-.9,lying:-2.4,mad:-2.2,maddening:-2.2,madder:-1.2,maddest:-2.8,madly:-1.7,madness:-1.9,magnific:2.3,magnifical:2.4,magnifically:2.4,magnification:1,magnifications:1.2,magnificence:2.4,magnificences:2.3,magnificent:2.9,magnificently:3.4,magnifico:1.8,magnificoes:1.4,mandatory:.3,maniac:-2.1,maniacal:-.3,maniacally:-1.7,maniacs:-1.2,manipulated:-1.6,manipulating:-1.5,manipulation:-1.2,marvel:1.8,marvelous:2.9,marvels:2,masochism:-1.6,masochisms:-1.1,masochist:-1.7,masochistic:-2.2,masochistically:-1.6,masochists:-1.2,masterpiece:3.1,masterpieces:2.5,matter:.1,matters:.1,mature:1.8,meaningful:1.3,meaningless:-1.9,medal:2.1,mediocrity:-.3,meditative:1.4,meh:-.3,melancholia:-.5,melancholiac:-2,melancholias:-1.6,melancholic:-.3,melancholics:-1,melancholies:-1.1,melancholy:-1.9,menace:-2.2,menaced:-1.7,mercy:1.5,merit:1.8,merited:1.4,meriting:1.1,meritocracy:.6,meritocrat:.4,meritocrats:1.1,meritorious:2.1,meritoriously:1.3,meritoriousness:1.7,merits:1.7,merrier:1.7,merriest:2.7,merrily:2.4,merriment:2.4,merriments:2,merriness:2.2,merry:2.5,merrymaker:2.2,merrymakers:1.7,merrymaking:2.2,merrymakings:2.4,merrythought:1.1,merrythoughts:1.6,mess:-1.5,messed:-1.4,messy:-1.5,methodical:.6,mindless:-1.9,miracle:2.8,mirth:2.6,mirthful:2.7,mirthfully:2,misbehave:-1.9,misbehaved:-1.6,misbehaves:-1.6,misbehaving:-1.7,mischief:-1.5,mischiefs:-.8,miser:-1.8,miserable:-2.2,miserableness:-2.8,miserably:-2.1,miserere:-.8,misericorde:.1,misericordes:-.5,miseries:-2.7,miserliness:-2.6,miserly:-1.4,misers:-1.5,misery:-2.7,misgiving:-1.4,misinformation:-1.3,misinformed:-1.6,misinterpreted:-1.3,misleading:-1.7,misread:-1.1,misreporting:-1.5,misrepresentation:-2,miss:-.6,missed:-1.2,misses:-.9,missing:-1.2,mistakable:-.8,mistake:-1.4,mistaken:-1.5,mistakenly:-1.2,mistaker:-1.6,mistakers:-1.6,mistakes:-1.5,mistaking:-1.1,misunderstand:-1.5,misunderstanding:-1.8,misunderstands:-1.3,misunderstood:-1.4,mlm:-1.4,mmk:.6,moan:-.6,moaned:-.4,moaning:-.4,moans:-.6,mock:-1.8,mocked:-1.3,mocker:-.8,mockeries:-1.6,mockers:-1.3,mockery:-1.3,mocking:-1.7,mocks:-2,molest:-2.1,molestation:-1.9,molestations:-2.9,molested:-1.9,molester:-2.3,molesters:-2.2,molesting:-2.8,molests:-3.1,mongering:-.8,monopolize:-.8,monopolized:-.9,monopolizes:-1.1,monopolizing:-.5,mooch:-1.7,mooched:-1.4,moocher:-1.5,moochers:-1.9,mooches:-1.4,mooching:-1.7,moodier:-1.1,moodiest:-2.1,moodily:-1.3,moodiness:-1.4,moodinesses:-1.4,moody:-1.5,mope:-1.9,moping:-1,moron:-2.2,moronic:-2.7,moronically:-1.4,moronity:-1.1,morons:-1.3,motherfucker:-3.6,motherfucking:-2.8,motivate:1.6,motivated:2,motivating:2.2,motivation:1.4,mourn:-1.8,mourned:-1.3,mourner:-1.6,mourners:-1.8,mournful:-1.6,mournfuller:-1.9,mournfully:-1.7,mournfulness:-1.8,mourning:-1.9,mourningly:-2.3,mourns:-2.4,muah:2.3,mumpish:-1.4,murder:-3.7,murdered:-3.4,murderee:-3.2,murderees:-3.1,murderer:-3.6,murderers:-3.3,murderess:-2.2,murderesses:-2.6,murdering:-3.3,murderous:-3.2,murderously:-3.1,murderousness:-2.9,murders:-3,n00b:-1.6,nag:-1.5,nagana:-1.7,nagged:-1.7,nagger:-1.8,naggers:-1.5,naggier:-1.4,naggiest:-2.4,nagging:-1.7,naggingly:-.9,naggy:-1.7,nags:-1.1,nah:-.4,naive:-1.1,nastic:.2,nastier:-2.3,nasties:-2.1,nastiest:-2.4,nastily:-1.9,nastiness:-1.1,nastinesses:-2.6,nasturtium:.4,nasturtiums:.1,nasty:-2.6,natural:1.5,neat:2,neaten:1.2,neatened:2,neatening:1.3,neatens:1.1,neater:1,neatest:1.7,neath:.2,neatherd:-.4,neatly:1.4,neatness:1.3,neats:1.1,needy:-1.4,negative:-2.7,negativity:-2.3,neglect:-2,neglected:-2.4,neglecter:-1.7,neglecters:-1.5,neglectful:-2,neglectfully:-2.1,neglectfulness:-2,neglecting:-1.7,neglects:-2.2,nerd:-1.2,nerdier:-.2,nerdiest:.6,nerdish:-.1,nerdy:-.2,nerves:-.4,nervous:-1.1,nervously:-.6,nervousness:-1.2,neurotic:-1.4,neurotically:-1.8,neuroticism:-.9,neurotics:-.7,nice:1.8,nicely:1.9,niceness:1.6,nicenesses:2.1,nicer:1.9,nicest:2.2,niceties:1.5,nicety:1.2,nifty:1.7,niggas:-1.4,nigger:-3.3,no:-1.2,noble:2,noisy:-.7,nonsense:-1.7,noob:-.2,nosey:-.8,notorious:-1.9,novel:1.3,numb:-1.4,numbat:.2,numbed:-.9,number:.3,numberable:.6,numbest:-1,numbfish:-.4,numbfishes:-.7,numbing:-1.1,numbingly:-1.3,numbles:.4,numbly:-1.4,numbness:-1.1,numbs:-.7,numbskull:-2.3,numbskulls:-2.2,nurtural:1.5,nurturance:1.6,nurturances:1.3,nurturant:1.7,nurture:1.4,nurtured:1.9,nurturer:1.9,nurturers:.8,nurtures:1.9,nurturing:2,nuts:-1.3,"o.o":-.8,"o/\\o":2.1,o_0:-.1,obliterate:-2.9,obliterated:-2.1,obnoxious:-2,obnoxiously:-2.3,obnoxiousness:-2.1,obscene:-2.8,obsess:-1,obsessed:-.7,obsesses:-1,obsessing:-1.4,obsession:-1.4,obsessional:-1.5,obsessionally:-1.3,obsessions:-.9,obsessive:-.9,obsessively:-.4,obsessiveness:-1.2,obsessives:-.7,obsolete:-1.2,obstacle:-1.5,obstacles:-1.6,obstinate:-1.2,odd:-1.3,offence:-1.2,offences:-1.4,offend:-1.2,offended:-1,offender:-1.5,offenders:-1.5,offending:-2.3,offends:-2,offense:-1,offenseless:.7,offenses:-1.5,offensive:-2,offensively:-2.8,offensiveness:-2.3,offensives:-.8,offline:-.5,ok:1.2,okay:.9,okays:2.1,ominous:-1.4,"once-in-a-lifetime":1.8,openness:1.4,opportune:1.7,opportunely:1.5,opportuneness:1.2,opportunism:.4,opportunisms:.2,opportunist:.2,opportunistic:-.1,opportunistically:.9,opportunists:.3,opportunities:1.6,opportunity:1.8,oppressed:-2.1,oppressive:-1.7,optimal:1.5,optimality:1.9,optimally:1.3,optimisation:1.6,optimisations:1.8,optimise:1.9,optimised:1.7,optimises:1.6,optimising:1.7,optimism:2.5,optimisms:2,optimist:2.4,optimistic:1.3,optimistically:2.1,optimists:1.6,optimization:1.6,optimizations:.9,optimize:2.2,optimized:2,optimizer:1.5,optimizers:2.1,optimizes:1.8,optimizing:2,optionless:-1.7,original:1.3,outcry:-2.3,outgoing:1.2,outmaneuvered:.5,outrage:-2.3,outraged:-2.5,outrageous:-2,outrageously:-1.2,outrageousness:-1.2,outrageousnesses:-1.3,outrages:-2.3,outraging:-2,outreach:1.1,outstanding:3,overjoyed:2.7,overload:-1.5,overlooked:-.1,overreact:-1,overreacted:-1.7,overreaction:-.7,overreacts:-2.2,oversell:-.9,overselling:-.8,oversells:.3,oversimplification:.2,oversimplifies:.1,oversimplify:-.6,overstatement:-1.1,overstatements:-.7,overweight:-1.5,overwhelm:-.7,overwhelmed:.2,overwhelmingly:-.5,overwhelms:-.8,oxymoron:-.5,pain:-2.3,pained:-1.8,painful:-1.9,painfuller:-1.7,painfully:-2.4,painfulness:-2.7,paining:-1.7,painless:1.2,painlessly:1.1,painlessness:.4,pains:-1.8,palatable:1.6,palatableness:.8,palatably:1.1,panic:-2.3,panicked:-2,panicking:-1.9,panicky:-1.5,panicle:.5,panicled:.1,panicles:-.2,panics:-1.9,paniculate:.1,panicums:-.1,paradise:3.2,paradox:-.4,paranoia:-1,paranoiac:-1.3,paranoiacs:-.7,paranoias:-1.5,paranoid:-1,paranoids:-1.6,pardon:1.3,pardoned:.9,pardoning:1.7,pardons:1.2,parley:-.4,partied:1.4,partier:1.4,partiers:.7,parties:1.7,party:1.7,partyer:1.2,partyers:1.1,partying:1.6,passion:2,passional:1.6,passionate:2.4,passionately:2.4,passionateness:2.3,passionflower:.3,passionflowers:.4,passionless:-1.9,passions:2.2,passive:.8,passively:-.7,pathetic:-2.7,pathetical:-1.2,pathetically:-1.8,pay:-.4,peace:2.5,peaceable:1.7,peaceableness:1.8,peaceably:2,peaceful:2.2,peacefuller:1.9,peacefullest:3.1,peacefully:2.4,peacefulness:2.1,peacekeeper:1.6,peacekeepers:1.6,peacekeeping:2,peacekeepings:1.6,peacemaker:2,peacemakers:2.4,peacemaking:1.7,peacenik:.8,peaceniks:.7,peaces:2.1,peacetime:2.2,peacetimes:2.1,peculiar:.6,peculiarities:.1,peculiarity:.6,peculiarly:-.4,penalty:-2,pensive:.3,perfect:2.7,perfecta:1.4,perfectas:.6,perfected:2.7,perfecter:1.8,perfecters:1.4,perfectest:3.1,perfectibilities:2.1,perfectibility:1.8,perfectible:1.5,perfecting:2.3,perfection:2.7,perfectionism:1.3,perfectionist:1.5,perfectionistic:.7,perfectionists:.1,perfections:2.5,perfective:1.2,perfectively:2.1,perfectiveness:.9,perfectives:.9,perfectivity:2.2,perfectly:3.2,perfectness:3,perfecto:1.3,perfects:1.6,peril:-1.7,perjury:-1.9,perpetrator:-2.2,perpetrators:-1,perplexed:-1.3,persecute:-2.1,persecuted:-1.3,persecutes:-1.2,persecuting:-1.5,perturbed:-1.4,perverse:-1.8,perversely:-2.2,perverseness:-2.1,perversenesses:-.5,perversion:-1.3,perversions:-1.2,perversities:-1.1,perversity:-2.6,perversive:-2.1,pervert:-2.3,perverted:-2.5,pervertedly:-1.2,pervertedness:-1.2,perverter:-1.7,perverters:-.6,perverting:-1,perverts:-2.8,pesky:-1.2,pessimism:-1.5,pessimisms:-2,pessimist:-1.5,pessimistic:-1.5,pessimistically:-2,pessimists:-1,petrifaction:-1.9,petrifactions:-.3,petrification:-.1,petrifications:-.4,petrified:-2.5,petrifies:-2.3,petrify:-1.7,petrifying:-2.6,pettier:-.3,pettiest:-1.3,petty:-.8,phobia:-1.6,phobias:-2,phobic:-1.2,phobics:-1.3,picturesque:1.6,pileup:-1.1,pique:-1.1,piqued:.1,piss:-1.7,pissant:-1.5,pissants:-2.5,pissed:-3.2,pisser:-2,pissers:-1.4,pisses:-1.4,pissing:-1.7,pissoir:-.8,piteous:-1.2,pitiable:-1.1,pitiableness:-1.1,pitiably:-1.1,pitied:-1.3,pitier:-1.2,pitiers:-1.3,pities:-1.2,pitiful:-2.2,pitifuller:-1.8,pitifullest:-1.1,pitifully:-1.2,pitifulness:-1.2,pitiless:-1.8,pitilessly:-2.1,pitilessness:-.5,pity:-1.2,pitying:-1.4,pityingly:-1,pityriasis:-.8,play:1.4,played:1.4,playful:1.9,playfully:1.6,playfulness:1.2,playing:.8,plays:1,pleasant:2.3,pleasanter:1.5,pleasantest:2.6,pleasantly:2.1,pleasantness:2.3,pleasantnesses:2.3,pleasantries:1.3,pleasantry:2,please:1.3,pleased:1.9,pleaser:1.7,pleasers:1,pleases:1.7,pleasing:2.4,pleasurability:1.9,pleasurable:2.4,pleasurableness:2.4,pleasurably:2.6,pleasure:2.7,pleasured:2.3,pleasureless:-1.6,pleasures:1.9,pleasuring:2.8,poised:1,poison:-2.5,poisoned:-2.2,poisoner:-2.7,poisoners:-3.1,poisoning:-2.8,poisonings:-2.4,poisonous:-2.7,poisonously:-2.9,poisons:-2.7,poisonwood:-1,pollute:-2.3,polluted:-2,polluter:-1.8,polluters:-2,pollutes:-2.2,poor:-2.1,poorer:-1.5,poorest:-2.5,popular:1.8,popularise:1.6,popularised:1.1,popularises:.5,popularising:1.2,popularities:1.6,popularity:2.1,popularization:1.3,popularizations:.9,popularize:1.3,popularized:1.9,popularizer:1.8,popularizers:1,popularizes:1.4,popularizing:1.5,popularly:1.8,positive:2.6,positively:2.4,positiveness:2.3,positivenesses:2.2,positiver:2.3,positives:2.4,positivest:2.9,positivism:1.6,positivisms:1.8,positivist:2,positivistic:1.9,positivists:1.7,positivities:2.6,positivity:2.3,possessive:-.9,postpone:-.9,postponed:-.8,postpones:-1.1,postponing:-.5,poverty:-2.3,powerful:1.8,powerless:-2.2,praise:2.6,praised:2.2,praiser:2,praisers:2,praises:2.4,praiseworthily:1.9,praiseworthiness:2.4,praiseworthy:2.6,praising:2.5,pray:1.3,praying:1.5,prays:1.4,prblm:-1.6,prblms:-2.3,precious:2.7,preciously:2.2,preciousness:1.9,prejudice:-2.3,prejudiced:-1.9,prejudices:-1.8,prejudicial:-2.6,prejudicially:-1.5,prejudicialness:-2.4,prejudicing:-1.8,prepared:.9,pressure:-1.2,pressured:-.9,pressureless:1,pressures:-1.3,pressuring:-1.4,pressurise:-.6,pressurised:-.4,pressurises:-.8,pressurising:-.6,pressurizations:-.3,pressurize:-.7,pressurized:.1,pressurizer:.1,pressurizers:-.7,pressurizes:-.2,pressurizing:-.2,pretend:-.4,pretending:.4,pretends:-.4,prettied:1.6,prettier:2.1,pretties:1.7,prettiest:2.7,pretty:2.2,prevent:.1,prevented:.1,preventing:-.1,prevents:.3,prick:-1.4,pricked:-.6,pricker:-.3,prickers:-.2,pricket:-.5,prickets:.3,pricking:-.9,prickle:-1,prickled:-.2,prickles:-.8,pricklier:-1.6,prickliest:-1.4,prickliness:-.6,prickling:-.8,prickly:-.9,pricks:-.9,pricky:-.6,pride:1.4,prison:-2.3,prisoner:-2.5,prisoners:-2.3,privilege:1.5,privileged:1.9,privileges:1.6,privileging:.7,prize:2.3,prized:2.4,prizefight:-.1,prizefighter:1,prizefighters:-.1,prizefighting:.4,prizefights:.3,prizer:1,prizers:.8,prizes:2,prizewinner:2.3,prizewinners:2.4,prizewinning:3,proactive:1.8,problem:-1.7,problematic:-1.9,problematical:-1.8,problematically:-2,problematics:-1.3,problems:-1.7,profit:1.9,profitabilities:1.1,profitability:1.1,profitable:1.9,profitableness:2.4,profitably:1.6,profited:1.3,profiteer:.8,profiteered:-.5,profiteering:-.6,profiteers:.5,profiter:.7,profiterole:.4,profiteroles:.5,profiting:1.6,profitless:-1.5,profits:1.9,profitwise:.9,progress:1.8,prominent:1.3,promiscuities:-.8,promiscuity:-1.8,promiscuous:-.3,promiscuously:-1.5,promiscuousness:-.9,promise:1.3,promised:1.5,promisee:.8,promisees:1.1,promiser:1.3,promisers:1.6,promises:1.6,promising:1.7,promisingly:1.2,promisor:1,promisors:.4,promissory:.9,promote:1.6,promoted:1.8,promotes:1.4,promoting:1.5,propaganda:-1,prosecute:-1.7,prosecuted:-1.6,prosecutes:-1.8,prosecution:-2.2,prospect:1.2,prospects:1.2,prosperous:2.1,protect:1.6,protected:1.9,protects:1.3,protest:-1,protested:-.5,protesters:-.9,protesting:-1.8,protests:-.9,proud:2.1,prouder:2.2,proudest:2.6,proudful:1.9,proudhearted:1.4,proudly:2.6,provoke:-1.7,provoked:-1.1,provokes:-1.3,provoking:-.8,pseudoscience:-1.2,puke:-2.4,puked:-1.8,pukes:-1.9,puking:-1.8,pukka:2.8,punish:-2.4,punishabilities:-1.7,punishability:-1.6,punishable:-1.9,punished:-2,punisher:-1.9,punishers:-2.6,punishes:-2.1,punishing:-2.6,punishment:-2.2,punishments:-1.8,punitive:-2.3,pushy:-1.1,puzzled:-.7,quaking:-1.5,questionable:-1.2,questioned:-.4,questioning:-.4,racism:-3.1,racist:-3,racists:-2.5,radian:.4,radiance:1.4,radiances:1.1,radiancies:.8,radiancy:1.4,radians:.2,radiant:2.1,radiantly:1.3,radiants:1.2,rage:-2.6,raged:-2,ragee:-.4,rageful:-2.8,rages:-2.1,raging:-2.4,rainy:-.3,rancid:-2.5,rancidity:-2.6,rancidly:-2.5,rancidness:-2.6,rancidnesses:-1.6,rant:-1.4,ranter:-1.2,ranters:-1.2,rants:-1.3,rape:-3.7,raped:-3.6,raper:-3.4,rapers:-3.6,rapes:-3.5,rapeseeds:-.5,raping:-3.8,rapist:-3.9,rapists:-3.3,rapture:.6,raptured:.9,raptures:.7,rapturous:1.7,rash:-1.7,ratified:.6,reach:.1,reached:.4,reaches:.2,reaching:.8,readiness:1,ready:1.5,reassurance:1.5,reassurances:1.4,reassure:1.4,reassured:1.7,reassures:1.5,reassuring:1.7,reassuringly:1.8,rebel:-.6,rebeldom:-1.5,rebelled:-1,rebelling:-1.1,rebellion:-.5,rebellions:-1.1,rebellious:-1.2,rebelliously:-1.8,rebelliousness:-1.2,rebels:-.8,recession:-1.8,reckless:-1.7,recommend:1.5,recommended:.8,recommends:.9,redeemed:1.3,reek:-2.4,reeked:-2,reeker:-1.7,reekers:-1.5,reeking:-2,refuse:-1.2,refused:-1.2,refusing:-1.7,regret:-1.8,regretful:-1.9,regretfully:-1.9,regretfulness:-1.6,regrets:-1.5,regrettable:-2.3,regrettably:-2,regretted:-1.6,regretter:-1.6,regretters:-2,regretting:-1.7,reinvigorate:2.3,reinvigorated:1.9,reinvigorates:1.8,reinvigorating:1.7,reinvigoration:2.2,reject:-1.7,rejected:-2.3,rejectee:-2.3,rejectees:-1.8,rejecter:-1.6,rejecters:-1.8,rejecting:-2,rejectingly:-1.7,rejection:-2.5,rejections:-2.1,rejective:-1.8,rejector:-1.8,rejects:-2.2,rejoice:1.9,rejoiced:2,rejoices:2.1,rejoicing:2.8,relax:1.9,relaxant:1,relaxants:.7,relaxation:2.4,relaxations:1,relaxed:2.2,relaxedly:1.5,relaxedness:2,relaxer:1.6,relaxers:1.4,relaxes:1.5,relaxin:1.7,relaxing:2.2,relaxins:1.2,relentless:.2,reliant:.5,relief:2.1,reliefs:1.3,relievable:1.1,relieve:1.5,relieved:1.6,relievedly:1.4,reliever:1.5,relievers:1,relieves:1.5,relieving:1.5,relievo:1.3,relishing:1.6,reluctance:-1.4,reluctancy:-1.6,reluctant:-1,reluctantly:-.4,remarkable:2.6,remorse:-1.1,remorseful:-.9,remorsefully:-.7,remorsefulness:-.7,remorseless:-2.3,remorselessly:-2,remorselessness:-2.8,repetitive:-1,repress:-1.4,repressed:-1.3,represses:-1.3,repressible:-1.5,repressing:-1.8,repression:-1.6,repressions:-1.7,repressive:-1.4,repressively:-1.7,repressiveness:-1,repressor:-1.4,repressors:-2.2,repressurize:-.3,repressurized:.1,repressurizes:.1,repressurizing:-.1,repulse:-2.8,repulsed:-2.2,rescue:2.3,rescued:1.8,rescues:1.3,resent:-.7,resented:-1.6,resentence:-1,resentenced:-.8,resentences:-.6,resentencing:.2,resentful:-2.1,resentfully:-1.4,resentfulness:-2,resenting:-1.2,resentment:-1.9,resentments:-1.9,resents:-1.2,resign:-1.4,resignation:-1.2,resignations:-1.2,resigned:-1,resignedly:-.7,resignedness:-.8,resigner:-1.2,resigners:-1,resigning:-.9,resigns:-1.3,resolute:1.1,resolvable:1,resolve:1.6,resolved:.7,resolvent:.7,resolvents:.4,resolver:.7,resolvers:1.4,resolves:.7,resolving:1.6,respect:2.1,respectabilities:1.8,respectability:2.4,respectable:1.9,respectableness:1.2,respectably:1.7,respected:2.1,respecter:2.1,respecters:1.6,respectful:2,respectfully:1.7,respectfulness:1.9,respectfulnesses:1.3,respecting:2.2,respective:1.8,respectively:1.4,respectiveness:1.1,respects:1.3,responsible:1.3,responsive:1.5,restful:1.5,restless:-1.1,restlessly:-1.4,restlessness:-1.2,restore:1.2,restored:1.4,restores:1.2,restoring:1.2,restrict:-1.6,restricted:-1.6,restricting:-1.6,restriction:-1.1,restricts:-1.3,retained:.1,retard:-2.4,retarded:-2.7,retreat:.8,revenge:-2.4,revenged:-.9,revengeful:-2.4,revengefully:-1.4,revengefulness:-2.2,revenger:-2.1,revengers:-2,revenges:-1.9,revered:2.3,revive:1.4,revives:1.6,reward:2.7,rewardable:2,rewarded:2.2,rewarder:1.6,rewarders:1.9,rewarding:2.4,rewardingly:2.4,rewards:2.1,rich:2.6,richened:1.9,richening:1,richens:.8,richer:2.4,riches:2.4,richest:2.4,richly:1.9,richness:2.2,richnesses:2.1,richweed:.1,richweeds:-.1,ridicule:-2,ridiculed:-1.5,ridiculer:-1.6,ridiculers:-1.6,ridicules:-1.8,ridiculing:-1.8,ridiculous:-1.5,ridiculously:-1.4,ridiculousness:-1.1,ridiculousnesses:-1.6,rig:-.5,rigged:-1.5,rigid:-.5,rigidification:-1.1,rigidifications:-.8,rigidified:-.7,rigidifies:-.6,rigidify:-.3,rigidities:-.7,rigidity:-.7,rigidly:-.7,rigidness:-.3,rigorous:-1.1,rigorously:-.4,riot:-2.6,riots:-2.3,risk:-1.1,risked:-.9,risker:-.8,riskier:-1.4,riskiest:-1.5,riskily:-.7,riskiness:-1.3,riskinesses:-1.6,risking:-1.3,riskless:1.3,risks:-1.1,risky:-.8,rob:-2.6,robber:-2.6,robed:-.7,robing:-1.5,robs:-2,robust:1.4,roflcopter:2.1,romance:2.6,romanced:2.2,romancer:1.3,romancers:1.7,romances:1.3,romancing:2,romantic:1.7,romantically:1.8,romanticise:1.7,romanticised:1.7,romanticises:1.3,romanticising:2.7,romanticism:2.2,romanticisms:2.1,romanticist:1.9,romanticists:1.3,romanticization:1.5,romanticizations:2,romanticize:1.8,romanticized:.9,romanticizes:1.8,romanticizing:1.2,romantics:1.9,rotten:-2.3,rude:-2,rudely:-2.2,rudeness:-1.5,ruder:-2.1,ruderal:-.8,ruderals:-.4,rudesby:-2,rudest:-2.5,ruin:-2.8,ruinable:-1.6,ruinate:-2.8,ruinated:-1.5,ruinates:-1.5,ruinating:-1.5,ruination:-2.7,ruinations:-1.6,ruined:-2.1,ruiner:-2,ruing:-1.6,ruining:-1,ruinous:-2.7,ruinously:-2.6,ruinousness:-1,ruins:-1.9,sabotage:-2.4,sad:-2.1,sadden:-2.6,saddened:-2.4,saddening:-2.2,saddens:-1.9,sadder:-2.4,saddest:-3,sadly:-1.8,sadness:-1.9,safe:1.9,safecracker:-.7,safecrackers:-.9,safecracking:-.9,safecrackings:-.7,safeguard:1.6,safeguarded:1.5,safeguarding:1.1,safeguards:1.4,safekeeping:1.4,safelight:1.1,safelights:.8,safely:2.2,safeness:1.5,safer:1.8,safes:.4,safest:1.7,safeties:1.5,safety:1.8,safetyman:.3,salient:1.1,sappy:-1,sarcasm:-.9,sarcasms:-.9,sarcastic:-1,sarcastically:-1.1,satisfaction:1.9,satisfactions:2.1,satisfactorily:1.6,satisfactoriness:1.5,satisfactory:1.5,satisfiable:1.9,satisfied:1.8,satisfies:1.8,satisfy:2,satisfying:2,satisfyingly:1.9,savage:-2,savaged:-2,savagely:-2.2,savageness:-2.6,savagenesses:-.9,savageries:-1.9,savagery:-2.5,savages:-2.4,save:2.2,saved:1.8,scam:-2.7,scams:-2.8,scandal:-1.9,scandalous:-2.4,scandals:-2.2,scapegoat:-1.7,scapegoats:-1.4,scare:-2.2,scarecrow:-.8,scarecrows:-.7,scared:-1.9,scaremonger:-2.1,scaremongers:-2,scarer:-1.7,scarers:-1.3,scares:-1.4,scarey:-1.7,scaring:-1.9,scary:-2.2,sceptic:-1,sceptical:-1.2,scepticism:-.8,sceptics:-.7,scold:-1.7,scoop:.6,scorn:-1.7,scornful:-1.8,scream:-1.7,screamed:-1.3,screamers:-1.5,screaming:-1.6,screams:-1.2,screw:-.4,screwball:-.2,screwballs:-.3,screwbean:.3,screwdriver:.3,screwdrivers:.1,screwed:-2.2,"screwed up":-1.5,screwer:-1.2,screwers:-.5,screwier:-.6,screwiest:-2,screwiness:-.5,screwing:-.9,screwlike:.1,screws:-1,screwup:-1.7,screwups:-1,screwworm:-.4,screwworms:-.1,screwy:-1.4,scrumptious:2.1,scrumptiously:1.5,scumbag:-3.2,secure:1.4,secured:1.7,securely:1.4,securement:1.1,secureness:1.4,securer:1.5,securers:.6,secures:1.3,securest:2.6,securing:1.3,securities:1.2,securitization:.2,securitizations:.1,securitize:.3,securitized:1.4,securitizes:1.6,securitizing:.7,security:1.4,sedition:-1.8,seditious:-1.7,seduced:-1.5,"self-confident":2.5,selfish:-2.1,selfishly:-1.4,selfishness:-1.7,selfishnesses:-2,sentence:.3,sentenced:-.1,sentences:.2,sentencing:-.6,sentimental:1.3,sentimentalise:1.2,sentimentalised:.8,sentimentalising:.4,sentimentalism:1,sentimentalisms:.4,sentimentalist:.8,sentimentalists:.7,sentimentalities:.9,sentimentality:1.2,sentimentalization:1.2,sentimentalizations:.4,sentimentalize:.8,sentimentalized:1.1,sentimentalizes:1.1,sentimentalizing:.8,sentimentally:1.9,serene:2,serious:-.3,seriously:-.7,seriousness:-.2,severe:-1.6,severed:-1.5,severely:-2,severeness:-1,severer:-1.6,severest:-1.5,sexy:2.4,shake:-.7,shakeable:-.3,shakedown:-1.2,shakedowns:-1.4,shaken:-.3,shakeout:-1.3,shakeouts:-.8,shakers:.3,shakeup:-.6,shakeups:-.5,shakier:-.9,shakiest:-1.2,shakily:-.7,shakiness:-.7,shaking:-.7,shaky:-.9,shame:-2.1,shamed:-2.6,shamefaced:-2.3,shamefacedly:-1.9,shamefacedness:-2,shamefast:-1,shameful:-2.2,shamefully:-1.9,shamefulness:-2.4,shamefulnesses:-2.3,shameless:-1.4,shamelessly:-1.4,shamelessness:-1.4,shamelessnesses:-2,shames:-1.7,share:1.2,shared:1.4,shares:1.2,sharing:1.8,shattered:-2.1,shit:-2.6,shitake:-.3,shitakes:-1.1,shithead:-3.1,shitheads:-2.6,shits:-2.1,shittah:.1,shitted:-1.7,shittier:-2.1,shittiest:-3.4,shittim:-.6,shittimwood:-.3,shitting:-1.8,shitty:-2.6,shock:-1.6,shockable:-1,shocked:-1.3,shocker:-.6,shockers:-1.1,shocking:-1.7,shockingly:-.7,shockproof:1.3,shocks:-1.6,shook:-.4,shoot:-1.4,"short-sighted":-1.2,"short-sightedness":-1.1,shortage:-1,shortages:-.6,shrew:-.9,shy:-1,shyer:-.8,shying:-.9,shylock:-2.1,shylocked:-.7,shylocking:-1.5,shylocks:-1.4,shyly:-.7,shyness:-1.3,shynesses:-1.2,shyster:-1.6,shysters:-.9,sick:-2.3,sicken:-1.9,sickened:-2.5,sickener:-2.2,sickeners:-2.2,sickening:-2.4,sickeningly:-2.1,sickens:-2,sigh:.1,significance:1.1,significant:.8,silencing:-.5,sillibub:-.1,sillier:1,sillies:.8,silliest:.8,sillily:-.1,sillimanite:.1,sillimanites:.2,silliness:-.9,sillinesses:-1.2,silly:.1,sin:-2.6,sincere:1.7,sincerely:2.1,sincereness:1.8,sincerer:2,sincerest:2,sincerities:1.5,sinful:-2.6,singleminded:1.2,sinister:-2.9,sins:-2,skeptic:-.9,skeptical:-1.3,skeptically:-1.2,skepticism:-1,skepticisms:-1.2,skeptics:-.4,slam:-1.6,slash:-1.1,slashed:-.9,slashes:-.8,slashing:-1.1,slavery:-3.8,sleeplessness:-1.6,slicker:.4,slickest:.3,sluggish:-1.7,slut:-2.8,sluts:-2.7,sluttier:-2.7,sluttiest:-3.1,sluttish:-2.2,sluttishly:-2.1,sluttishness:-2.5,sluttishnesses:-2,slutty:-2.3,smart:1.7,smartass:-2.1,smartasses:-1.7,smarted:.7,smarten:1.9,smartened:1.5,smartening:1.7,smartens:1.5,smarter:2,smartest:3,smartie:1.3,smarties:1.7,smarting:-.7,smartly:1.5,smartness:2,smartnesses:1.5,smarts:1.6,smartweed:.2,smartweeds:.1,smarty:1.1,smear:-1.5,smilax:.6,smilaxes:.3,smile:1.5,smiled:2.5,smileless:-1.4,smiler:1.7,smiles:2.1,smiley:1.7,smileys:1.5,smiling:2,smilingly:2.3,smog:-1.2,smother:-1.8,smothered:-.9,smothering:-1.4,smothers:-1.9,smothery:-1.1,smug:.8,smugger:-1,smuggest:-1.5,smuggle:-1.6,smuggled:-1.5,smuggler:-2.1,smugglers:-1.4,smuggles:-1.7,smuggling:-2.1,smugly:.2,smugness:-1.4,smugnesses:-1.7,sneaky:-.9,snob:-2,snobbery:-2,snobbier:-.7,snobbiest:-.5,snobbily:-1.6,snobbish:-.9,snobbishly:-1.2,snobbishness:-1.1,snobbishnesses:-1.7,snobbism:-1,snobbisms:-.3,snobby:-1.7,snobs:-1.4,snub:-1.8,snubbed:-2,snubbing:-.9,snubs:-2.1,sob:-1,sobbed:-1.9,sobbing:-1.6,sobering:-.8,sobs:-2.5,sociabilities:1.2,sociability:1.1,sociable:1.9,sociableness:1.5,sociably:1.6,sok:1.3,solemn:-.3,solemnified:-.5,solemnifies:-.5,solemnify:.3,solemnifying:.1,solemnities:.3,solemnity:-1.1,solemnization:.7,solemnize:.3,solemnized:-.7,solemnizes:.6,solemnizing:-.6,solemnly:.8,solid:.6,solidarity:1.2,solution:1.3,solutions:.7,solve:.8,solved:1.1,solves:1.1,solving:1.4,somber:-1.8,"son-of-a-bitch":-2.7,soothe:1.5,soothed:.5,soothing:1.3,sophisticated:2.6,sore:-1.5,sorrow:-2.4,sorrowed:-2.4,sorrower:-2.3,sorrowful:-2.2,sorrowfully:-2.3,sorrowfulness:-2.5,sorrowing:-1.7,sorrows:-1.6,sorry:-.3,soulmate:2.9,spam:-1.5,spammer:-2.2,spammers:-1.6,spamming:-2.1,spark:.9,sparkle:1.8,sparkles:1.3,sparkling:1.2,special:1.7,speculative:.4,spirit:.7,spirited:1.3,spiritless:-1.3,spite:-2.4,spited:-2.4,spiteful:-1.9,spitefully:-2.3,spitefulness:-1.5,spitefulnesses:-2.3,spites:-1.4,splendent:2.7,splendid:2.8,splendidly:2.1,splendidness:2.3,splendiferous:2.6,splendiferously:1.9,splendiferousness:1.7,splendor:3,splendorous:2.2,splendors:2,splendour:2.2,splendours:2.2,splendrous:2.2,sprightly:2,squelched:-1,stab:-2.8,stabbed:-1.9,stable:1.2,stabs:-1.9,stall:-.8,stalled:-.8,stalling:-.8,stamina:1.2,stammer:-.9,stammered:-.9,stammerer:-1.1,stammerers:-.8,stammering:-1,stammers:-.8,stampede:-1.8,stank:-1.9,startle:-1.3,startled:-.7,startlement:-.5,startlements:.2,startler:-.8,startlers:-.5,startles:-.5,startling:.3,startlingly:-.3,starve:-1.9,starved:-2.6,starves:-2.3,starving:-1.8,steadfast:1,steal:-2.2,stealable:-1.7,stealer:-1.7,stealers:-2.2,stealing:-2.7,stealings:-1.9,steals:-2.3,stealth:-.3,stealthier:-.3,stealthiest:.4,stealthily:.1,stealthiness:.2,stealths:-.3,stealthy:-.1,stench:-2.3,stenches:-1.5,stenchful:-2.4,stenchy:-2.3,stereotype:-1.3,stereotyped:-1.2,stifled:-1.4,stimulate:.9,stimulated:.9,stimulates:1,stimulating:1.9,stingy:-1.6,stink:-1.7,stinkard:-2.3,stinkards:-1,stinkbug:-.2,stinkbugs:-1,stinker:-1.5,stinkers:-1.2,stinkhorn:-.2,stinkhorns:-.8,stinkier:-1.5,stinkiest:-2.1,stinking:-2.4,stinkingly:-1.3,stinko:-1.5,stinkpot:-2.5,stinkpots:-.7,stinks:-1,stinkweed:-.4,stinkwood:-.1,stinky:-1.5,stolen:-2.2,stop:-1.2,stopped:-.9,stopping:-.6,stops:-.6,stout:.7,straight:.9,strain:-.2,strained:-1.7,strainer:-.8,strainers:-.3,straining:-1.3,strains:-1.2,strange:-.8,strangely:-1.2,strangled:-2.5,strength:2.2,strengthen:1.3,strengthened:1.8,strengthener:1.8,strengtheners:1.4,strengthening:2.2,strengthens:2,strengths:1.7,stress:-1.8,stressed:-1.4,stresses:-2,stressful:-2.3,stressfully:-2.6,stressing:-1.5,stressless:1.6,stresslessness:1.6,stressor:-1.8,stressors:-2.1,stricken:-2.3,strike:-.5,strikers:-.6,strikes:-1.5,strong:2.3,strongbox:.7,strongboxes:.3,stronger:1.6,strongest:1.9,stronghold:.5,strongholds:1,strongish:1.7,strongly:1.1,strongman:.7,strongmen:.5,strongyl:.6,strongyles:.2,strongyloidosis:-.8,strongyls:.1,struck:-1,struggle:-1.3,struggled:-1.4,struggler:-1.1,strugglers:-1.4,struggles:-1.5,struggling:-1.8,stubborn:-1.7,stubborner:-1.5,stubbornest:-.6,stubbornly:-1.4,stubbornness:-1.1,stubbornnesses:-1.5,stuck:-1,stunk:-1.6,stunned:-.4,stunning:1.6,stuns:.1,stupid:-2.4,stupider:-2.5,stupidest:-2.4,stupidities:-2,stupidity:-1.9,stupidly:-2,stupidness:-1.7,stupidnesses:-2.6,stupids:-2.3,stutter:-1,stuttered:-.9,stutterer:-1,stutterers:-1.1,stuttering:-1.3,stutters:-1,suave:2,submissive:-1.3,submissively:-1,submissiveness:-.7,substantial:.8,subversive:-.9,succeed:2.2,succeeded:1.8,succeeder:1.2,succeeders:1.3,succeeding:2.2,succeeds:2.2,success:2.7,successes:2.6,successful:2.8,successfully:2.2,successfulness:2.7,succession:.8,successional:.9,successionally:1.1,successions:.1,successive:1.1,successively:.9,successiveness:1,successor:.9,successors:1.1,suck:-1.9,sucked:-2,sucker:-2.4,suckered:-2,suckering:-2.1,suckers:-2.3,sucks:-1.5,sucky:-1.9,suffer:-2.5,suffered:-2.2,sufferer:-2,sufferers:-2.4,suffering:-2.1,suffers:-2.1,suicidal:-3.5,suicide:-3.5,suing:-1.1,sulking:-1.5,sulky:-.8,sullen:-1.7,sunnier:2.3,sunniest:2.4,sunny:1.8,sunshine:2.2,sunshiny:1.9,super:2.9,superb:3.1,superior:2.5,superiorities:.8,superiority:1.4,superiorly:2.2,superiors:1,support:1.7,supported:1.3,supporter:1.1,supporters:1.9,supporting:1.9,supportive:1.2,supportiveness:1.5,supports:1.5,supremacies:.8,supremacist:.5,supremacists:-1,supremacy:.2,suprematists:.4,supreme:2.6,supremely:2.7,supremeness:2.3,supremer:2.3,supremest:2.2,supremo:1.9,supremos:1.3,sure:1.3,surefire:1,surefooted:1.9,surefootedly:1.6,surefootedness:1.5,surely:1.9,sureness:2,surer:1.2,surest:1.3,sureties:1.3,surety:1,suretyship:-.1,suretyships:.4,surprisal:1.5,surprisals:.7,surprise:1.1,surprised:.9,surpriser:.6,surprisers:.3,surprises:.9,surprising:1.1,surprisingly:1.2,survived:2.3,surviving:1.2,survivor:1.5,suspect:-1.2,suspected:-.9,suspecting:-.7,suspects:-1.4,suspend:-1.3,suspended:-2.1,suspicion:-1.6,suspicions:-1.5,suspicious:-1.5,suspiciously:-1.7,suspiciousness:-1.2,sux:-1.5,swear:-.2,swearing:-1,swears:.2,sweet:2,"sweet<3":3,sweetheart:3.3,sweethearts:2.8,sweetie:2.2,sweeties:2.1,sweetly:2.1,sweetness:2.2,sweets:2.2,swift:.8,swiftly:1.2,swindle:-2.4,swindles:-1.5,swindling:-2,sympathetic:2.3,sympathy:1.5,talent:1.8,talented:2.3,talentless:-1.6,talents:2,tantrum:-1.8,tantrums:-1.5,tard:-2.5,tears:-.9,teas:.3,tease:-1.3,teased:-1.2,teasel:-.1,teaseled:-.8,teaseler:-.8,teaselers:-1.2,teaseling:-.4,teaselled:-.4,teaselling:-.2,teasels:-.1,teaser:-1,teasers:-.7,teases:-1.2,teashops:.2,teasing:-.3,teasingly:-.4,teaspoon:.2,teaspoonful:.2,teaspoonfuls:.4,teaspoons:.5,teaspoonsful:.3,temper:-1.8,tempers:-1.3,tendered:.5,tenderer:.6,tenderers:1.2,tenderest:1.4,tenderfeet:-.4,tenderfoot:-.1,tenderfoots:-.5,tenderhearted:1.5,tenderheartedly:2.7,tenderheartedness:.7,tenderheartednesses:2.8,tendering:.6,tenderization:.2,tenderize:.1,tenderized:.1,tenderizer:.4,tenderizes:.3,tenderizing:.3,tenderloin:-.2,tenderloins:.4,tenderly:1.8,tenderness:1.8,tendernesses:.9,tenderometer:.2,tenderometers:.2,tenders:.6,tense:-1.4,tensed:-1,tensely:-1.2,tenseness:-1.5,tenser:-1.5,tenses:-.9,tensest:-1.2,tensing:-1,tension:-1.3,tensional:-.8,tensioned:-.4,tensioner:-1.6,tensioners:-.9,tensioning:-1.4,tensionless:.6,tensions:-1.7,terrible:-2.1,terribleness:-1.9,terriblenesses:-2.6,terribly:-2.6,terrific:2.1,terrifically:1.7,terrified:-3,terrifies:-2.6,terrify:-2.3,terrifying:-2.7,terror:-2.4,terrorise:-3.1,terrorised:-3.3,terrorises:-3.3,terrorising:-3,terrorism:-3.6,terrorisms:-3.2,terrorist:-3.7,terroristic:-3.3,terrorists:-3.1,terrorization:-2.7,terrorize:-3.3,terrorized:-3.1,terrorizes:-3.1,terrorizing:-3,terrorless:.9,terrors:-2.6,thank:1.5,thanked:1.9,thankful:2.7,thankfuller:1.9,thankfullest:2,thankfully:1.8,thankfulness:2.1,thanks:1.9,thief:-2.4,thieve:-2.2,thieved:-1.4,thieveries:-2.1,thievery:-2,thieves:-2.3,thorny:-1.1,thoughtful:1.6,thoughtfully:1.7,thoughtfulness:1.9,thoughtless:-2,threat:-2.4,threaten:-1.6,threatened:-2,threatener:-1.4,threateners:-1.8,threatening:-2.4,threateningly:-2.2,threatens:-1.6,threating:-2,threats:-1.8,thrill:1.5,thrilled:1.9,thriller:.4,thrillers:.1,thrilling:2.1,thrillingly:2,thrills:1.5,thwarted:-.1,thwarting:-.7,thwarts:-.4,ticked:-1.8,timid:-1,timider:-1,timidest:-.9,timidities:-.7,timidity:-1.3,timidly:-.7,timidness:-1,timorous:-.8,tired:-1.9,tits:-.9,tolerance:1.2,tolerances:.3,tolerant:1.1,tolerantly:.4,toothless:-1.4,top:.8,tops:2.3,torn:-1,torture:-2.9,tortured:-2.6,torturer:-2.3,torturers:-3.5,tortures:-2.5,torturing:-3,torturous:-2.7,torturously:-2.2,totalitarian:-2.1,totalitarianism:-2.7,tough:-.5,toughed:.7,toughen:.1,toughened:.1,toughening:.9,toughens:-.2,tougher:.7,toughest:-.3,toughie:-.7,toughies:-.6,toughing:-.5,toughish:-1,toughly:-1.1,toughness:-.2,toughnesses:.3,toughs:-.8,toughy:-.5,tout:-.5,touted:-.2,touting:-.7,touts:-.1,tragedian:-.5,tragedians:-1,tragedienne:-.4,tragediennes:-1.4,tragedies:-1.9,tragedy:-3.4,tragic:-2,tragical:-2.4,tragically:-2.7,tragicomedy:.2,tragicomic:-.2,tragics:-2.2,tranquil:.2,tranquiler:1.9,tranquilest:1.6,tranquilities:1.5,tranquility:1.8,tranquilize:.3,tranquilized:-.2,tranquilizer:-.1,tranquilizers:-.4,tranquilizes:-.1,tranquilizing:-.5,tranquillest:.8,tranquillities:.5,tranquillity:1.8,tranquillized:-.2,tranquillizer:-.1,tranquillizers:-.2,tranquillizes:.1,tranquillizing:.8,tranquilly:1.2,tranquilness:1.5,trap:-1.3,trapped:-2.4,trauma:-1.8,traumas:-2.2,traumata:-1.7,traumatic:-2.7,traumatically:-2.8,traumatise:-2.8,traumatised:-2.4,traumatises:-2.2,traumatising:-1.9,traumatism:-2.4,traumatization:-3,traumatizations:-2.2,traumatize:-2.4,traumatized:-1.7,traumatizes:-1.4,traumatizing:-2.3,travesty:-2.7,treason:-1.9,treasonous:-2.7,treasurable:2.5,treasure:1.2,treasured:2.6,treasurer:.5,treasurers:.4,treasurership:.4,treasurerships:1.2,treasures:1.8,treasuries:.9,treasuring:2.1,treasury:.8,treat:1.7,tremble:-1.1,trembled:-1.1,trembler:-.6,tremblers:-1,trembles:-.1,trembling:-1.5,trembly:-1.2,tremulous:-1,trick:-.2,tricked:-.6,tricker:-.9,trickeries:-1.2,trickers:-1.4,trickery:-1.1,trickie:-.4,trickier:-.7,trickiest:-1.2,trickily:-.8,trickiness:-1.2,trickinesses:-.4,tricking:.1,trickish:-1,trickishly:-.7,trickishness:-.4,trickled:.1,trickledown:-.7,trickles:.2,trickling:-.2,trickly:-.3,tricks:-.5,tricksier:-.5,tricksiness:-1,trickster:-.9,tricksters:-1.3,tricksy:-.8,tricky:-.6,trite:-.8,triumph:2.1,triumphal:2,triumphalisms:1.9,triumphalist:.5,triumphalists:.9,triumphant:2.4,triumphantly:2.3,triumphed:2.2,triumphing:2.3,triumphs:2,trivial:-.1,trivialise:-.8,trivialised:-.8,trivialises:-1.1,trivialising:-1.4,trivialities:-1,triviality:-.5,trivialization:-.9,trivializations:-.7,trivialize:-1.1,trivialized:-.6,trivializes:-1,trivializing:-.6,trivially:.4,trivium:-.3,trouble:-1.7,troubled:-2,troublemaker:-2,troublemakers:-2.2,troublemaking:-1.8,troubler:-1.4,troublers:-1.9,troubles:-2,troubleshoot:.8,troubleshooter:1,troubleshooters:.8,troubleshooting:.7,troubleshoots:.5,troublesome:-2.3,troublesomely:-1.8,troublesomeness:-1.9,troubling:-2.5,troublous:-2.1,troublously:-2.1,trueness:2.1,truer:1.5,truest:1.9,truly:1.9,trust:2.3,trustability:2.1,trustable:2.3,trustbuster:-.5,trusted:2.1,trustee:1,trustees:.3,trusteeship:.5,trusteeships:.6,truster:1.9,trustful:2.1,trustfully:1.5,trustfulness:2.1,trustier:1.3,trusties:1,trustiest:2.2,trustily:1.6,trustiness:1.6,trusting:1.7,trustingly:1.6,trustingness:1.6,trustless:-2.3,trustor:.4,trustors:1.2,trusts:2.1,trustworthily:2.3,trustworthiness:1.8,trustworthy:2.6,trusty:2.2,truth:1.3,truthful:2,truthfully:1.9,truthfulness:1.7,truths:1.8,tumor:-1.6,turmoil:-1.5,twat:-3.4,ugh:-1.8,uglier:-2.2,uglies:-2,ugliest:-2.8,uglification:-2.2,uglified:-1.5,uglifies:-1.8,uglify:-2.1,uglifying:-2.2,uglily:-2.1,ugliness:-2.7,uglinesses:-2.5,ugly:-2.3,unacceptable:-2,unappreciated:-1.7,unapproved:-1.4,unattractive:-1.9,unaware:-.8,unbelievable:.8,unbelieving:-.8,unbiased:-.1,uncertain:-1.2,uncertainly:-1.4,uncertainness:-1.3,uncertainties:-1.4,uncertainty:-1.4,unclear:-1,uncomfortable:-1.6,uncomfortably:-1.7,uncompelling:-.9,unconcerned:-.9,unconfirmed:-.5,uncontrollability:-1.7,uncontrollable:-1.5,uncontrollably:-1.5,uncontrolled:-1,unconvinced:-1.6,uncredited:-1,undecided:-.9,underestimate:-1.2,underestimated:-1.1,underestimates:-1.1,undermine:-1.2,undermined:-1.5,undermines:-1.4,undermining:-1.5,undeserving:-1.9,undesirable:-1.9,unease:-1.7,uneasier:-1.4,uneasiest:-2.1,uneasily:-1.4,uneasiness:-1.6,uneasinesses:-1.8,uneasy:-1.6,unemployment:-1.9,unequal:-1.4,unequaled:.5,unethical:-2.3,unfair:-2.1,unfocused:-1.7,unfortunate:-2,unfortunately:-1.4,unfortunates:-1.9,unfriendly:-1.5,unfulfilled:-1.8,ungrateful:-2,ungratefully:-1.8,ungratefulness:-1.6,unhappier:-2.4,unhappiest:-2.5,unhappily:-1.9,unhappiness:-2.4,unhappinesses:-2.2,unhappy:-1.8,unhealthy:-2.4,unified:1.6,unimportant:-1.3,unimpressed:-1.4,unimpressive:-1.4,unintelligent:-2,uninvolved:-2.2,uninvolving:-2,united:1.8,unjust:-2.3,unkind:-1.6,unlovable:-2.7,unloved:-1.9,unlovelier:-1.9,unloveliest:-1.9,unloveliness:-2,unlovely:-2.1,unloving:-2.3,unmatched:-.3,unmotivated:-1.4,unpleasant:-2.1,unprofessional:-2.3,unprotected:-1.5,unresearched:-1.1,unsatisfied:-1.7,unsavory:-1.9,unsecured:-1.6,unsettled:-1.3,unsophisticated:-1.2,unstable:-1.5,unstoppable:-.8,unsuccessful:-1.5,unsuccessfully:-1.7,unsupported:-1.7,unsure:-1,unsurely:-1.3,untarnished:1.6,unwanted:-.9,unwelcome:-1.7,unworthy:-2,upset:-1.6,upsets:-1.5,upsetter:-1.9,upsetters:-2,upsetting:-2.1,uptight:-1.6,uptightness:-1.2,urgent:.8,useful:1.9,usefully:1.8,usefulness:1.2,useless:-1.8,uselessly:-1.5,uselessness:-1.6,"v.v":-2.9,vague:-.4,vain:-1.8,validate:1.5,validated:.9,validates:1.4,validating:1.4,valuable:2.1,valuableness:1.7,valuables:2.1,valuably:2.3,value:1.4,valued:1.9,values:1.7,valuing:1.4,vanity:-.9,verdict:.6,verdicts:.3,vested:.6,vexation:-1.9,vexing:-2,vibrant:2.4,vicious:-1.5,viciously:-1.3,viciousness:-2.4,viciousnesses:-.6,victim:-1.1,victimhood:-2,victimhoods:-.9,victimise:-1.1,victimised:-1.5,victimises:-1.2,victimising:-2.5,victimization:-2.3,victimizations:-1.5,victimize:-2.5,victimized:-1.8,victimizer:-1.8,victimizers:-1.6,victimizes:-1.5,victimizing:-2.6,victimless:.6,victimologies:-.6,victimologist:-.5,victimologists:-.4,victimology:.3,victims:-1.3,vigilant:.7,vigor:1.1,vigorish:-.4,vigorishes:.4,vigoroso:1.5,vigorously:.5,vigorousness:.4,vigors:1,vigour:.9,vigours:.4,vile:-3.1,villain:-2.6,villainess:-2.9,villainesses:-2,villainies:-2.3,villainous:-2,villainously:-2.9,villainousness:-2.7,villains:-3.4,villainy:-2.6,vindicate:.3,vindicated:1.8,vindicates:1.6,vindicating:-1.1,violate:-2.2,violated:-2.4,violater:-2.6,violaters:-2.4,violates:-2.3,violating:-2.5,violation:-2.2,violations:-2.4,violative:-2.4,violator:-2.4,violators:-1.9,violence:-3.1,violent:-2.9,violently:-2.8,virtue:1.8,virtueless:-1.4,virtues:1.5,virtuosa:1.7,virtuosas:1.8,virtuose:1,virtuosi:.9,virtuosic:2.2,virtuosity:2.1,virtuoso:2,virtuosos:1.8,virtuous:2.4,virtuously:1.8,virtuousness:2,virulent:-2.7,vision:1,visionary:2.4,visioning:1.1,visions:.9,vital:1.2,vitalise:1.1,vitalised:.6,vitalises:1.1,vitalising:2.1,vitalism:.2,vitalist:.3,vitalists:.3,vitalities:1.2,vitality:1.3,vitalization:1.6,vitalizations:.8,vitalize:1.6,vitalized:1.5,vitalizes:1.4,vitalizing:1.3,vitally:1.1,vitals:1.1,vitamin:1.2,vitriolic:-2.1,vivacious:1.8,vociferous:-.8,vulnerabilities:-.6,vulnerability:-.9,vulnerable:-.9,vulnerableness:-1.1,vulnerably:-1.2,vulture:-2,vultures:-1.3,w00t:2.2,walkout:-1.3,walkouts:-.7,wanker:-2.5,want:.3,war:-2.9,warfare:-1.2,warfares:-1.8,warm:.9,warmblooded:.2,warmed:1.1,warmer:1.2,warmers:1,warmest:1.7,warmhearted:1.8,warmheartedness:2.7,warming:.6,warmish:1.4,warmly:1.7,warmness:1.5,warmonger:-2.9,warmongering:-2.5,warmongers:-2.8,warmouth:.4,warmouths:-.8,warms:1.1,warmth:2,warmup:.4,warmups:.8,warn:-.4,warned:-1.1,warning:-1.4,warnings:-1.2,warns:-.4,warred:-2.4,warring:-1.9,wars:-2.6,warsaw:-.1,warsaws:-.2,warship:-.7,warships:-.5,warstle:.1,waste:-1.8,wasted:-2.2,wasting:-1.7,wavering:-.6,weak:-1.9,weaken:-1.8,weakened:-1.3,weakener:-1.6,weakeners:-1.3,weakening:-1.3,weakens:-1.3,weaker:-1.9,weakest:-2.3,weakfish:-.2,weakfishes:-.6,weakhearted:-1.6,weakish:-1.2,weaklier:-1.5,weakliest:-2.1,weakling:-1.3,weaklings:-1.4,weakly:-1.8,weakness:-1.8,weaknesses:-1.5,weakside:-1.1,wealth:2.2,wealthier:2.2,wealthiest:2.2,wealthily:2,wealthiness:2.4,wealthy:1.5,weapon:-1.2,weaponed:-1.4,weaponless:.1,weaponry:-.9,weapons:-1.9,weary:-1.1,weep:-2.7,weeper:-1.9,weepers:-1.1,weepie:-.4,weepier:-1.8,weepies:-1.6,weepiest:-2.4,weeping:-1.9,weepings:-1.9,weeps:-1.4,weepy:-1.3,weird:-.7,weirder:-.5,weirdest:-.9,weirdie:-1.3,weirdies:-1,weirdly:-1.2,weirdness:-.9,weirdnesses:-.7,weirdo:-1.8,weirdoes:-1.3,weirdos:-1.1,weirds:-.6,weirdy:-.9,welcome:2,welcomed:1.4,welcomely:1.9,welcomeness:2,welcomer:1.4,welcomers:1.9,welcomes:1.7,welcoming:1.9,well:1.1,welladay:.3,wellaway:-.8,wellborn:1.8,welldoer:2.5,welldoers:1.6,welled:.4,wellhead:.1,wellheads:.5,wellhole:-.1,wellies:.4,welling:1.6,wellness:1.9,wells:1,wellsite:.5,wellspring:1.5,wellsprings:1.4,welly:.2,wept:-2,whimsical:.3,whine:-1.5,whined:-.9,whiner:-1.2,whiners:-.6,whines:-1.8,whiney:-1.3,whining:-.9,whitewash:.1,whore:-3.3,whored:-2.8,whoredom:-2.1,whoredoms:-2.4,whorehouse:-1.1,whorehouses:-1.9,whoremaster:-1.9,whoremasters:-1.5,whoremonger:-2.6,whoremongers:-2,whores:-3,whoreson:-2.2,whoresons:-2.5,wicked:-2.4,wickeder:-2.2,wickedest:-2.9,wickedly:-2.1,wickedness:-2.1,wickednesses:-2.2,widowed:-2.1,willingness:1.1,wimp:-1.4,wimpier:-1,wimpiest:-.9,wimpiness:-1.2,wimpish:-1.6,wimpishness:-.2,wimple:-.2,wimples:-.3,wimps:-1,wimpy:-.9,win:2.8,winnable:1.8,winned:1.8,winner:2.8,winners:2.1,winning:2.4,winningly:2.3,winnings:2.5,winnow:-.3,winnower:-.1,winnowers:-.2,winnowing:-.1,winnows:-.2,wins:2.7,wisdom:2.4,wise:2.1,wiseacre:-1.2,wiseacres:-.1,wiseass:-1.8,wiseasses:-1.5,wisecrack:-.1,wisecracked:-.5,wisecracker:-.1,wisecrackers:.1,wisecracking:-.6,wisecracks:-.3,wised:1.5,wiseguys:.3,wiselier:.9,wiseliest:1.6,wisely:1.8,wiseness:1.9,wisenheimer:-1,wisenheimers:-1.4,wisents:.4,wiser:1.2,wises:1.3,wisest:2.1,wisewomen:1.3,wish:1.7,wishes:.6,wishing:.9,witch:-1.5,withdrawal:.1,woe:-1.8,woebegone:-2.6,woebegoneness:-1.1,woeful:-1.9,woefully:-1.7,woefulness:-2.1,woes:-1.9,woesome:-1.2,won:2.7,wonderful:2.7,wonderfully:2.9,wonderfulness:2.9,woo:2.1,woohoo:2.3,woot:1.8,worn:-1.2,worried:-1.2,worriedly:-2,worrier:-1.8,worriers:-1.7,worries:-1.8,worriment:-1.5,worriments:-1.9,worrisome:-1.7,worrisomely:-2,worrisomeness:-1.9,worrit:-2.1,worrits:-1.2,worry:-1.9,worrying:-1.4,worrywart:-1.8,worrywarts:-1.5,worse:-2.1,worsen:-2.3,worsened:-1.9,worsening:-2,worsens:-2.1,worser:-2,worship:1.2,worshiped:2.4,worshiper:1,worshipers:.9,worshipful:.7,worshipfully:1.1,worshipfulness:1.6,worshiping:1,worshipless:-.6,worshipped:2.7,worshipper:.6,worshippers:.8,worshipping:1.6,worships:1.4,worst:-3.1,worth:.9,worthless:-1.9,worthwhile:1.4,worthy:1.9,wow:2.8,wowed:2.6,wowing:2.5,wows:2,wowser:-1.1,wowsers:1,wrathful:-2.7,wreck:-1.9,wrong:-2.1,wronged:-1.9,"x-d":2.6,"x-p":1.7,xd:2.8,xp:1.6,yay:2.4,yeah:1.2,yearning:.5,yeees:1.7,yep:1.2,yes:1.7,youthful:1.3,yucky:-1.8,yummy:2.4,zealot:-1.9,zealots:-.8,zealous:.5,"{:":1.8,"|-0":-1.2,"|-:":-.8,"|-:>":-1.6,"|-o":-1.2,"|:":-.5,"|;-)":2.2,"|=":-.4,"|^:":-1.1,"|o:":-.9,"||-:":-2.3,"}:":-2.1,"}:(":-2,"}:)":.4,"}:-(":-2.1,"}:-)":.3}},function(e,s,i){"use strict";Object.defineProperty(s,"__esModule",{value:!0});var r=function(){function e(e,s){for(var i=0;i<s.length;i++){var r=s[i];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(s,i,r){return i&&e(s.prototype,i),r&&e(s,r),s}}();function t(e,s){if(!(e instanceof s))throw new TypeError("Cannot call a class as a function")}var n=i(0).lexicon,a=s.B_INCR=.293,l=s.B_DECR=-.293,o=s.C_INCR=.733,d=s.N_SCALAR=-.74,u=s.REGEX_REMOVE_PUNCTUATION=new RegExp(/[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]/g),c=s.PUNC_LIST=[".","!","?",",",";",":","-","'",'"',"!!","!!!","??","???","?!?","!?!","?!?!","!?!?"],g=s.NEGATE=["aint","arent","cannot","cant","couldnt","darent","didnt","doesnt","ain't","aren't","can't","couldn't","daren't","didn't","doesn't","dont","hadnt","hasnt","havent","isnt","mightnt","mustnt","neither","don't","hadn't","hasn't","haven't","isn't","mightn't","mustn't","neednt","needn't","never","none","nope","nor","not","nothing","nowhere","oughtnt","shant","shouldnt","uhuh","wasnt","werent","oughtn't","shan't","shouldn't","uh-uh","wasn't","weren't","without","wont","wouldnt","won't","wouldn't","rarely","seldom","despite"],m=s.BOOSTER_DICT={absolutely:a,amazingly:a,awfully:a,completely:a,considerably:a,decidedly:a,deeply:a,effing:a,enormously:a,entirely:a,especially:a,exceptionally:a,extremely:a,fabulously:a,flipping:a,flippin:a,fricking:a,frickin:a,frigging:a,friggin:a,fully:a,fucking:a,greatly:a,hella:a,highly:a,hugely:a,incredibly:a,intensely:a,majorly:a,more:a,most:a,particularly:a,purely:a,quite:a,really:a,remarkably:a,so:a,substantially:a,thoroughly:a,totally:a,tremendously:a,uber:a,unbelievably:a,unusually:a,utterly:a,very:a,almost:l,barely:l,hardly:l,"just enough":l,"kind of":l,kinda:l,kindof:l,"kind-of":l,less:l,little:l,marginally:l,occasionally:l,partly:l,scarcely:l,slightly:l,somewhat:l,"sort of":l,sorta:l,sortof:l,"sort-of":l},p=s.SPECIAL_CASE_IDIOMS={"the shit":3,"the bomb":3,"bad ass":1.5,"yeah right":-2,"cut the mustard":2,"kiss of death":-1.5,"hand to mouth":-2},h=s.negated=function(e){var s=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],i=[];i.push.apply(i,g);for(var r=0;r<i.length;r++)if(e.indexOf(i[r])>=0)return!0;if(!0===s)for(var t=0;t<e.length;t++)if(e[t].indexOf("n't")>=0)return!0;var n=e.findIndex(function(e){return"least"===e});return-1!==n&&n>0&&"at"!==e[n-1]},f=s.normalize=function(e){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:15,i=e/Math.sqrt(e*e+s);return i<-1?-1:i>1?1:i},y=s.allcap_differential=function(e){for(var s=0,i=0;i<e.length;i++)v(e[i])&&(s+=1);var r=e.length-s;return r>0&&r<e.length},b=s.scalar_inc_dec=function(e,s,i){var r=0,t=e.toLowerCase();return m.hasOwnProperty(t)&&(r=m[t],s<0&&(r*=-1),i&&v(e)&&(s>0?r+=o:r-=o)),r},v=s.is_upper_python=function(e){return("string"==typeof e||e instanceof String)&&e.length>0&&/^[^a-z]*[A-Z]+[^a-z]*$/g.test(e)},w=s.SentiText=function(){function e(s){t(this,e),this.text=s,this.words_and_emoticons=this.get_words_and_emoticons(),this.is_cap_diff=y(this.words_and_emoticons)}return r(e,[{key:"get_words_plus_punc",value:function(){for(var e=this.text.slice(0).replace(u,"").split(/\s/).filter(function(e){return e.length>1}),s={},i=0;i<c.length;i++)for(var r=0;r<e.length;r++){var t=""+c[i]+e[r],n=""+e[r]+c[i];s[t]=e[r],s[n]=e[r]}return s}},{key:"get_words_and_emoticons",value:function(){for(var e=this.text.split(/\s/),s=this.get_words_plus_punc(),i=e.filter(function(e){return e.length>1}),r=0;r<i.length;r++)s.hasOwnProperty(i[r])&&(i[r]=s[i[r]]);return i}}]),e}();s.SentimentIntensityAnalyzer=function(){function e(){t(this,e)}return r(e,null,[{key:"polarity_scores",value:function(s){for(var i=new w(s),r=[],t=i.words_and_emoticons,n=0;n<t.length;n++){var a=t[n];n<t.length-1&&"kind"===a.toLowerCase()&&"of"===t[n+1].toLowerCase()||m.hasOwnProperty(a.toLowerCase())?r.push(0):r=e.sentiment_valence(0,i,a,n,r)}return r=e.but_check(t,r),e.score_valence(r,s)}},{key:"sentiment_valence",value:function(e,s,i,r,t){var a=s.is_cap_diff,l=s.words_and_emoticons,d=i.toLowerCase();if(n.hasOwnProperty(d)){e=n[d],v(i)&&a&&(e>0?e+=o:e-=o);for(var u=0;u<3;u++)if(r>u&&!1===n.hasOwnProperty(l[r-(u+1)].toLowerCase())){var c=b(l[r-(u+1)],e,a);1===u&&0!==c?c*=.95:2===u&&0!==c&&(c*=.9),e+=c,e=this.never_check(e,l,u,r),2===u&&(e=this.idioms_check(e,l,r))}e=this.least_check(e,l,r)}return t.push(e),t}},{key:"least_check",value:function(e,s,i){return i>1&&"least"===s[i-1].toLowerCase()&&!1===n.hasOwnProperty(s[i-1].toLowerCase())?"at"!==s[i-2].toLowerCase()&&"very"!==s[i-2].toLowerCase()&&(e*=d):i>0&&"least"===s[i-1].toLowerCase()&&!1===n.hasOwnProperty(s[i-1].toLowerCase())&&(e*=d),e}},{key:"but_check",value:function(e,s){var i=e.indexOf("but");if(-1===i&&(i=e.indexOf("BUT")),-1!==i)for(var r=0;r<s.length;r++){var t=r,n=s[t];t<i?(s.splice(t,1),s.splice(t,0,.5*n)):t>i&&(s.splice(t,1),s.splice(t,0,1.5*n))}return s}},{key:"idioms_check",value:function(e,s,i){for(var r=s[i-1]+" "+s[i],t=s[i-2]+" "+s[i-1]+" "+s[i],n=s[i-2]+" "+s[i-1],a=s[i-3]+" "+s[i-2]+" "+s[i-1],o=s[i-3]+" "+s[i-2],d=[r,t,n,a,o],u=0;u<d.length;u++)if(p.hasOwnProperty(d[u])){e=p[d[u]];break}if(s.length-1>i){var c=s[i]+" "+s[i+1];p.hasOwnProperty(c)&&(e=p[c])}if(s.length-1>i+1){var g=s[i]+" "+s[i+1]+" "+s[i+2];p.hasOwnProperty(g)&&(e=p[g])}return(m.hasOwnProperty(o)||m.hasOwnProperty(n))&&(e+=l),e}},{key:"never_check",value:function(e,s,i,r){return 0===i&&h([s[r-1]])&&(e*=d),1===i&&("never"!==s[r-2]||"so"!==s[r-1]&&"this"!==s[r-1]?h([s[r-(i+1)]])&&(e*=d):e*=1.5),2===i&&("never"===s[r-3]&&("so"===s[r-2]||"this"===s[r-2])||"so"===s[r-1]||"this"===s[r-1]?e*=1.25:h([s[r-(i+1)]])&&(e*=d)),e}},{key:"punctuation_emphasis",value:function(s,i){return e.amplify_ep(i)+e.amplify_qm(i)}},{key:"amplify_ep",value:function(e){var s=e.replace(/[^!]/g,"").length;return s>4&&(s=4),.292*s}},{key:"amplify_qm",value:function(e){var s=e.replace(/[^?]/g,"").length,i=0;return s>1&&(i=s<=3?.18*s:.96),i}},{key:"sift_sentiment_scores",value:function(e){for(var s=0,i=0,r=0,t=0;t<e.length;t++){var n=e[t];n>0?s+=n+1:n<0?i+=n-1:r+=1}return[s,i,r]}},{key:"score_valence",value:function(s,i){if(s&&s.length>0){for(var r=0,t=0;t<s.length;t++)r+=s[t];var n=e.punctuation_emphasis(r,i);r>0?r+=n:r<0&&(r-=n);var a=f(r),l=e.sift_sentiment_scores(s),o=l[0],d=l[1],u=l[2];o>Math.abs(d)?o+=n:o<Math.abs(d)&&(d-=n);var c=o+Math.abs(d)+u,g=Math.abs(o/c),m=Math.abs(d/c),p=Math.abs(u/c);return{neg:parseFloat(m.toFixed(3)),neu:parseFloat(p.toFixed(3)),pos:parseFloat(g.toFixed(3)),compound:parseFloat(a.toFixed(4))}}return{neg:0,neu:0,pos:0,compound:0}}}]),e}()},function(e,s,i){"use strict";Object.defineProperty(s,"__esModule",{value:!0});var r=i(1);s.default=r.SentimentIntensityAnalyzer}]).default;

})(vaderSentimentModule.exports);
const SentimentIntensityAnalyzer = vaderSentimentModule.exports.SentimentIntensityAnalyzer;
// Provider IDs are persisted in settings and history. Hosts and credential names
// are fixed here, so synced settings cannot redirect journal text or credentials.
const PROVIDERS = new Map([
  ["groq", { name: "Groq", model: "openai/gpt-oss-20b", env: "GROQ_API_KEY", url: "https://api.groq.com/openai/v1/chat/completions" }],
  ["openai", { name: "OpenAI", model: "gpt-5.4-mini", env: "OPENAI_API_KEY", url: "https://api.openai.com/v1/chat/completions" }],
  ["anthropic", { name: "Anthropic Claude", model: "claude-haiku-5-5", env: "ANTHROPIC_API_KEY", url: "https://api.anthropic.com/v1/messages" }],
  ["gemini", { name: "Google Gemini", model: "gemini-3.5-flash-lite", env: "GEMINI_API_KEY", url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions" }],
  ["deepseek", { name: "DeepSeek", model: "deepseek-flash", env: "DEEPSEEK_API_KEY", url: "https://api.deepseek.com/chat/completions" }]
]);

function providerRequest(id, key, payload) {
  const { url } = PROVIDERS.get(id);
  const headers = { "Content-Type": "application/json" };
  let body;
  if (id === "anthropic") {
    headers["x-api-key"] = key;
    headers["anthropic-version"] = "2023-06-01";
    body = {
      model: payload.model,
      max_tokens: payload.max_completion_tokens,
      system: payload.messages[0].content,
      messages: payload.messages.slice(1)
    };
    if (payload.response_format) {
      // Claude accepts a subset of JSON Schema. The prompt and local validator
      // still enforce scoring bounds and the permitted list and string lengths.
      const unsupported = new Set(["minimum", "maximum", "minLength", "maxLength", "minItems", "maxItems"]);
      const schema = JSON.parse(JSON.stringify(payload.response_format.json_schema.schema,
        (key, value) => unsupported.has(key) ? undefined : value));
      body.output_config = { format: { type: "json_schema", schema } };
    }
  } else {
    headers.Authorization = `Bearer ${key}`;
    body = { ...payload };
    if (id === "openai") body.store = false;
    if (id === "deepseek" || id === "gemini") {
      body.max_tokens = body.max_completion_tokens;
      delete body.max_completion_tokens;
    }
  }
  return { url, headers, method: "POST", body: JSON.stringify(body), throw: false };
}

function providerResponse(id, json) {
  if (id !== "anthropic") return json;
  const text = Array.isArray(json?.content)
    ? json.content.filter(block => block?.type === "text").map(block => block.text).join("")
    : "";
  return { choices: [{
    finish_reason: json?.stop_reason === "max_tokens" ? "length" : json?.stop_reason,
    message: { content: text }
  }] };
}


const ALLOWED_EMOTIONS = [
  "affectionate",
  "amused",
  "angry",
  "anxious",
  "bored",
  "confused",
  "content",
  "curious",
  "depressed",
  "disappointed",
  "disgusted",
  "dismayed",
  "disillusioned",
  "eager",
  "excited",
  "fearful",
  "frustrated",
  "guilty",
  "helpless",
  "hopeful",
  "hurt",
  "insecure",
  "isolated",
  "irritated",
  "lonely",
  "loving",
  "moved",
  "optimistic",
  "peaceful",
  "pleased",
  "powerless",
  "proud",
  "regretful",
  "relieved",
  "sad",
  "satisfied",
  "scared",
  "shameful",
  "stressed",
  "surprised",
  "worried"
];

const SCORE_MAX = 10;
const SCORE_FIELDS = ["moodScore", "energyScore", "connectionScore", "intensityScore"];

const TREND_DAY = 86400000;
const trendTime = date => Date.parse(date + "T00:00:00Z");
const trendDate = time => new Date(time).toISOString().slice(0, 10);

function trendPeriod(time, unit) {
  const date = new Date(time);
  if (unit === "week") {
    const start = time - ((date.getUTCDay() + 6) % 7) * TREND_DAY;
    return [start, start + 6 * TREND_DAY];
  }
  if (unit === "month") {
    date.setUTCDate(1);
    const start = date.getTime();
    date.setUTCMonth(date.getUTCMonth() + 1);
    return [start, date.getTime() - TREND_DAY];
  }
  return [time, time];
}

function trendDefaults(days) {
  return { unit: !days || days > 365 ? "month" : days > 90 ? "week" : "day",
    rolling: days > 180 && days <= 365 ? 30 : days > 30 && days <= 90 ? 7 : 0 };
}

// Sorted, filtered observations. Bucket statistics and rolling windows use
// only observations inside the selected dates.
function trendBuckets(records, bounds, unit, rolling) {
  const first = trendTime(bounds.start), last = trendTime(bounds.end);
  const queues = new Map(SCORE_FIELDS.map(field => [field, []]));
  const buckets = [];
  for (const record of records) {
    const time = trendTime(record.date);
    if (time > last) break;
    if (time < first) continue;
    const [start, end] = trendPeriod(time, unit);
    let bucket = buckets[buckets.length - 1];
    if (bucket?.start !== Math.max(start, first)) {
      bucket = { start: Math.max(start, first), end: Math.min(end, last), days: [], metrics: {} };
      buckets.push(bucket);
    }
    bucket.days.push(record.date);
    for (const field of SCORE_FIELDS) {
      const value = record[field];
      if (!Number.isFinite(value)) continue;
      const queue = queues.get(field);
      if (rolling) {
        while (queue.length && queue[0].time <= time - rolling * TREND_DAY) queue.shift();
        queue.push({ time, value });
      }
      const metric = bucket.metrics[field] ||= { points: [] };
      metric.points.push({ time, value });
      if (rolling) metric.rolling = queue.reduce((sum, point) => sum + point.value, 0) / queue.length;
    }
  }
  for (const bucket of buckets) for (const metric of Object.values(bucket.metrics)) {
    const points = metric.points.sort((a, b) => a.value - b.value);
    const values = points.map(point => point.value);
    const quantile = fraction => {
      const pos = (values.length - 1) * fraction, index = Math.floor(pos);
      return values[index] + (pos - index) * (values[Math.ceil(pos)] - values[index]);
    };
    metric.count = values.length;
    metric.mean = values.reduce((a,b) => a+b, 0) / values.length;
    metric.low = quantile(.25);
    metric.high = quantile(.75);
    const fence = 1.5 * (metric.high - metric.low);
    // Keep both ends of the recorded range visible alongside the middle 50%.
    // Retain other outliers beyond the usual 1.5-IQR fences at their real dates.
    metric.extremes = points.filter((point, index) =>
      (point.value < metric.low && (index === 0 || point.value < metric.low - fence)) ||
      (point.value > metric.high && (index === points.length - 1 || point.value > metric.high + fence)));
    delete metric.points;
  }
  return buckets;
}

function trendDomain(buckets, fields, latest, fullScale) {
  if (fullScale) return [1, SCORE_MAX];
  let min = Infinity, max = -Infinity;
  const include = value => {
    if (Number.isFinite(value)) {
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  };
  for (const field of fields) {
    for (const bucket of buckets) {
      const metric = bucket.metrics[field];
      if (!metric) continue;
      include(metric.mean);
      include(metric.rolling);
      include(metric.low);
      include(metric.high);
      for (const point of metric.extremes) include(point.value);
    }
    include(latest?.[field]);
  }
  if (!Number.isFinite(min)) return [1, SCORE_MAX];
  const padding = Math.max(.25, (max - min) * .05);
  return [Math.max(1, Math.floor(min - padding)), Math.min(SCORE_MAX, Math.ceil(max + padding))];
}

function displayScores(record) {
  if (record.scoreScale === SCORE_MAX) return record;
  const scaled = { ...record, scoreScale: SCORE_MAX, originalScores: Object.fromEntries(SCORE_FIELDS.map(key => [key, record[key]])), originalScale: 5 };
  for (const field of SCORE_FIELDS) {
    const value = record[field];
    scaled[field] = Number.isInteger(value) && value >= 1 && value <= 5
      ? Math.round(1 + (value - 1) * (SCORE_MAX - 1) / 4) : null;
  }
  return scaled;
}

const ANALYSIS_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    moodScore: { type: "integer", minimum: 1, maximum: SCORE_MAX },
    energyScore: { type: "integer", minimum: 1, maximum: SCORE_MAX },
    connectionScore: { type: "integer", minimum: 1, maximum: SCORE_MAX },
    intensityScore: { type: "integer", minimum: 1, maximum: SCORE_MAX },
    valence: {
      type: "string",
      enum: ["very_negative", "negative", "mixed", "positive", "very_positive"]
    },
    emotions: {
      type: "array",
      minItems: 1,
      maxItems: 6,
      items: { type: "string", minLength: 1, maxLength: 48 }
    },
    summary: { type: "string" },
    drivers: {
      type: "array",
      minItems: 1,
      maxItems: 4,
      items: { type: "string" }
    },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    confidenceReason: { type: "string" }
  },
  required: [
    "moodScore",
    "energyScore",
    "connectionScore",
    "intensityScore",
    "valence",
    "emotions",
    "summary",
    "drivers",
    "confidence",
    "confidenceReason"
  ]
};

const EMOTION_LEXICON = {
  affectionate: ["affection", "affectionate", "care", "caring", "tender", "fond"],
  amused: ["amused", "funny", "laugh", "laughing", "joke", "playful"],
  angry: ["angry", "anger", "furious", "rage", "pissed", "mad"],
  anxious: ["anxious", "anxiety", "panic", "panicking", "nervous", "worry", "worried"],
  bored: ["bored", "boring", "stagnant", "sameness", "nothing happens"],
  confused: ["confused", "confusing", "uncertain", "don't understand", "cannot understand"],
  content: ["content", "comfortable", "at ease", "satisfied"],
  curious: ["curious", "curiosity", "wonder", "question", "discover"],
  depressed: ["depressed", "depression", "bleak", "hopeless", "misery", "miserable"],
  disappointed: ["disappointed", "disappointment", "let down", "failed"],
  disgusted: ["disgusted", "disgusting", "grotesque", "repulsed"],
  dismayed: ["dismayed", "shocked", "horrified", "appalled"],
  disillusioned: ["disillusioned", "illusion", "false", "lie", "betrayal"],
  eager: ["eager", "hungry for", "can't wait", "want to"],
  excited: ["excited", "excitement", "alive", "electric", "thrilled"],
  fearful: ["fear", "fearful", "afraid", "dread", "scared"],
  frustrated: ["frustrated", "frustration", "stuck", "blocked", "trapped"],
  guilty: ["guilty", "guilt", "responsible for", "my fault"],
  helpless: ["helpless", "can't do anything", "cannot do anything", "no control"],
  hopeful: ["hope", "hopeful", "possibility", "future", "better"],
  hurt: ["hurt", "painful", "pain", "wounded"],
  insecure: ["insecure", "rejected", "unwanted", "not enough"],
  isolated: ["isolated", "withdrawal", "alone", "closed system", "cut off"],
  irritated: ["irritated", "annoyed", "bothering", "snapped"],
  lonely: ["lonely", "loneliness", "nobody", "no one", "unseen"],
  loving: ["love", "loving", "devotion", "loyalty"],
  moved: ["moved", "touched", "meaningful", "matters to me"],
  optimistic: ["optimistic", "confident", "will improve", "can improve"],
  peaceful: ["peace", "peaceful", "calm", "relaxed"],
  pleased: ["pleased", "glad", "happy", "delighted", "joy"],
  powerless: ["powerless", "dependent", "no money", "no resources", "cannot leave"],
  proud: ["proud", "accomplished", "achievement", "stronger"],
  regretful: ["regret", "regretful", "wish i had", "should have"],
  relieved: ["relieved", "relief", "finally free", "weight lifted"],
  sad: ["sad", "sadness", "sorrow", "cry", "grief", "unhappy"],
  satisfied: ["satisfied", "fulfilled", "enough", "gratified"],
  scared: ["scared", "terrified", "frightened", "spooked"],
  shameful: ["shame", "ashamed", "embarrassed", "humiliated"],
  stressed: ["stressed", "stress", "exhausted", "overwhelmed", "drained", "burned out"],
  surprised: ["surprised", "unexpected", "astonished", "amazed"],
  worried: ["worried", "worry", "concerned", "what if"]
};

const POSITIVE_WORDS = [
  "love", "joy", "happy", "hope", "hopeful", "alive", "excited", "playful",
  "connection", "connected", "affection", "grateful", "stronger", "better",
  "curious", "freedom", "possibility", "fun", "calm", "peace", "proud"
];

const NEGATIVE_WORDS = [
  "hate", "angry", "sad", "miserable", "depressed", "hopeless", "trapped",
  "stuck", "exhausted", "drained", "resent", "lonely", "isolated", "fear",
  "afraid", "guilty", "shame", "disgust", "bleak", "dead", "death", "hurt",
  "pain", "frustrated", "unwanted", "rejected", "powerless", "nothing"
];

const ENERGY_UP = [
  "energy", "move", "movement", "run", "travel", "create", "build", "want",
  "desire", "ambition", "excited", "alive", "initiative", "action", "play"
];

const ENERGY_DOWN = [
  "tired", "exhausted", "drained", "stuck", "passive", "stagnant", "nothing",
  "bored", "sleep", "flat", "heavy", "burned out", "no energy"
];

const CONNECTION_UP = [
  "connection", "connected", "friend", "friends", "together", "love", "care",
  "affection", "community", "family", "share", "conversation", "understand"
];

const CONNECTION_DOWN = [
  "alone", "lonely", "isolated", "withdrawal", "unseen", "unwanted", "absent",
  "disconnect", "wall", "closed system", "nobody", "no one", "rejected"
];

const TERM_PATTERNS = new Map(Array.from(new Set([
  ...POSITIVE_WORDS, ...NEGATIVE_WORDS, ...ENERGY_UP, ...ENERGY_DOWN,
  ...CONNECTION_UP, ...CONNECTION_DOWN, ...Object.values(EMOTION_LEXICON).flat()
])).map((term) => [term, new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi")]));

function countTerms(text, terms, counts) {
  return terms.reduce((total, term) => {
    if (!counts.has(term)) {
      const matches = text.match(TERM_PATTERNS.get(term));
      counts.set(term, matches ? matches.length : 0);
    }
    return total + counts.get(term);
  }, 0);
}

function stripFrontmatter(text) {
  return text.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "");
}

function visibleBody(text) {
  // Remove comments before splitting paragraphs, including unfinished comments.
  return stripFrontmatter(text).replace(/%%[\s\S]*?(?:%%|$)|<!--[\s\S]*?(?:-->|$)/g, " ");
}

function textForAnalysis(text) {
  return visibleBody(text)
    .replace(/!\[\[[^\]]+\]\]/g, " ")
    .replace(/!\[[^\]]*\]\([^\n]*?\)/g, " ")
    .replace(/!\[[^\]]*\]\[[^\]]*\]/g, " ")
    .replace(/<img\b[^>]*>/gi, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/^#.*$/gm, " ")
    .replace(/^\s*[-*]\s*$/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function deduplicateParagraphs(sourceTexts, seen = new Set()) {
  const paragraphs = [];
  for (const source of sourceTexts) {
    for (const raw of visibleBody(source).split(/\r?\n\s*\r?\n/g)) {
      const paragraph = raw.trim();
      const normalized = paragraph.replace(/\s+/g, " ").toLowerCase();
      if (!paragraph || seen.has(normalized)) continue;
      seen.add(normalized);
      paragraphs.push(paragraph);
    }
  }
  return paragraphs.join("\n\n");
}

function sha256(text) {
  const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
  const bytes = new TextEncoder().encode(text);
  const words = [];
  const bitLength = bytes.length * 8;
  const paddedLength = (((bytes.length + 9 + 63) >> 6) << 6);
  const padded = new Uint8Array(paddedLength);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLength - 4, bitLength >>> 0, false);
  view.setUint32(paddedLength - 8, Math.floor(bitLength / 0x100000000), false);

  const constants = [];
  const initial = [];
  const isComposite = {};
  for (let candidate = 2, count = 0; count < 64; candidate += 1) {
    if (isComposite[candidate]) continue;
    for (let multiple = candidate * candidate; multiple < 312; multiple += candidate) isComposite[multiple] = true;
    if (count < 8) initial[count] = (Math.pow(candidate, 0.5) * 0x100000000) | 0;
    constants[count] = (Math.pow(candidate, 1 / 3) * 0x100000000) | 0;
    count += 1;
  }

  const hash = initial.slice();
  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let index = 0; index < 16; index += 1) words[index] = view.getInt32(offset + index * 4, false);
    for (let index = 16; index < 64; index += 1) {
      const w15 = words[index - 15];
      const w2 = words[index - 2];
      const s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
      const s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
      words[index] = (words[index - 16] + s0 + words[index - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = hash;
    for (let index = 0; index < 64; index += 1) {
      const sigma1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
      const choose = (e & f) ^ (~e & g);
      const temp1 = (h + sigma1 + choose + constants[index] + words[index]) | 0;
      const sigma0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
      const majority = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (sigma0 + majority) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0;
      d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    hash[0] = (hash[0] + a) | 0;
    hash[1] = (hash[1] + b) | 0;
    hash[2] = (hash[2] + c) | 0;
    hash[3] = (hash[3] + d) | 0;
    hash[4] = (hash[4] + e) | 0;
    hash[5] = (hash[5] + f) | 0;
    hash[6] = (hash[6] + g) | 0;
    hash[7] = (hash[7] + h) | 0;
  }

  return hash.map((value) => (value >>> 0).toString(16).padStart(8, "0")).join("");
}

function clampScore(value) {
  return Math.max(1, Math.min(SCORE_MAX, Math.round(Number(value) || 6)));
}

function moodToValence(score) {
  return ["very_negative", "negative", "mixed", "positive", "very_positive"][Math.floor((clampScore(score) - 1) / 2)];
}


/** Exempt only categorical "no emotional evidence" conclusions in generated analysis. */
function hasNoEmotionalEvidence(analysis) {
  if (!analysis || typeof analysis !== "object") return false;
  const narratives = [analysis.summary, analysis.confidenceReason, ...(Array.isArray(analysis.drivers) ? analysis.drivers : [])];
  return narratives.some((value) => {
    if (typeof value !== "string") return false;
    const statement = value.replace(/\s+/g, " ").trim();
    return /\b(?:no|without|lacks?|lacking|absence of|insufficient|not enough)\b.{0,65}\b(?:explicit\s+)?(?:emotional\s+(?:content|evidence|expression|information|signals?|cues?|indicators?|language)|emotions?\s+(?:expressed|described)|affective\s+(?:content|evidence))\b/i.test(statement)
      || /\bno\s+(?:(?:meaningful|readable|analyzable|written|source)\s+)?(?:content|text|input|writing|notes?|material)\s+(?:(?:was|were|is|has been)\s+)?(?:provided|available|supplied|included|present|for analysis)\b/i.test(statement)
      || /\b(?:emotional state|mood|feelings?)\b.{0,65}\b(?:cannot|can't|could not|unable to|impossible to)\s+(?:be\s+)?(?:determin\w*|assess\w*|infer\w*|evaluat\w*|estimat\w*)/i.test(statement)
      || /\b(?:insufficient|no|not enough)\s+(?:evidence|information|context)\s+to\s+(?:assess|infer|determine)\s+(?:emotion\w*|mood|feelings?)\b/i.test(statement);
  });
}
function exemptUnscorableAssessment(analysis) {
  if (!hasNoEmotionalEvidence(analysis)) return analysis;
  return { ...analysis, status: "insufficient",
    moodScore: null, energyScore: null, connectionScore: null, intensityScore: null,
    valence: "unknown", emotions: [], drivers: [], confidence: "none" };
}

function validateAnalysis(input) {
  const moodScore = clampScore(input.moodScore);
  const emotions = Array.from(new Set((input.emotions || [])
    .filter((value) => typeof value === "string")
    .map((value) => value.trim().toLowerCase())
    .filter((value) => /^[\p{L}][\p{L}\p{M} -]{0,47}$/u.test(value)))).slice(0, 6);
  return {
    moodScore,
    energyScore: clampScore(input.energyScore),
    connectionScore: clampScore(input.connectionScore),
    intensityScore: clampScore(input.intensityScore),
    valence: ["very_negative", "negative", "mixed", "positive", "very_positive"].includes(input.valence)
      ? input.valence
      : moodToValence(moodScore),
    emotions: emotions.length ? emotions : [moodScore < 5 ? "sad" : moodScore > 6 ? "hopeful" : "confused"],
    summary: String(input.summary || "Sentiment inferred from the notes created that day.").slice(0, 500),
    drivers: (input.drivers || []).map(value => String(value).slice(0, 250)).filter(Boolean).slice(0, 4),
    confidence: ["low", "medium", "high"].includes(input.confidence) ? input.confidence : "low",
    confidenceReason: String(input.confidenceReason || "Limited or mixed evidence in the source text.").slice(0, 500)
  };
}

function localSentiment(text, topic = "") {
  const normalized = text.toLowerCase();
  // Many words participate in both scores and emotion labels. Count each
  // distinct term once per analysis, without retaining sensitive source text.
  const counts = new Map();
  const count = (terms) => countTerms(normalized, terms, counts);
  const positive = count(POSITIVE_WORDS);
  const negative = count(NEGATIVE_WORDS);
  const total = positive + negative;
  // VADER handles negation and emphasis, but does not know who owns the feelings.
  const vader = SentimentIntensityAnalyzer.polarity_scores(text);
  const compound = Number.isFinite(vader.compound) ? vader.compound : 0;
  const moodScore = clampScore(5.5 + 4.5 * compound);

  const energyUp = count(ENERGY_UP);
  const energyDown = count(ENERGY_DOWN);
  const energyScore = clampScore(5.5 + (energyUp - energyDown) * 0.75);

  const connected = count(CONNECTION_UP);
  const disconnected = count(CONNECTION_DOWN);
  const connectionScore = clampScore(5.5 + (connected - disconnected) * 1.3);

  const profanity = (normalized.match(/\b(fuck|fucking|bitch|shit|damn)\b/g) || []).length;
  const exclamations = (text.match(/!/g) || []).length;
  const emotionDensity = Math.min(20, total + profanity + exclamations);
  const intensityScore = clampScore(1 + emotionDensity * 0.75);

  const ranked = Object.entries(EMOTION_LEXICON)
    .map(([emotion, terms]) => [emotion, count(terms)])
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([emotion]) => emotion);

  const drivers = [`VADER estimates textual polarity at ${compound.toFixed(2)}; speaker attribution remains uncertain.`];
  if (negative > positive) drivers.push("Negative emotional language outweighs positive language.");
  if (positive > negative) drivers.push("Positive and possibility-oriented language outweighs negative language.");
  if (disconnected > connected) drivers.push("Isolation or disconnection language is prominent.");
  if (connected > disconnected) drivers.push("Connection, care, or relationship language is prominent.");
  if (energyDown > energyUp) drivers.push("Depletion and stagnation language lowers the inferred energy score.");
  if (energyUp > energyDown) drivers.push("Movement and desire language raises the inferred energy score.");

  return validateAnalysis({
    moodScore,
    energyScore,
    connectionScore,
    intensityScore,
    valence: moodToValence(moodScore),
    emotions: ranked,
    summary: topic || "Local sentiment estimate from the day's writing.",
    drivers: drivers.slice(0, 4),
    confidence: "low",
    confidenceReason: "VADER measures wording, while local keyword rules estimate the other axes. Quoted, negated or attributed feelings may still be misread."
  });
}

function escapeYaml(value) {
  return JSON.stringify(String(value));
}

function plainNarrative(value, maximum = 500) {
  // Keep narrative as readable text. Entity tokens protect punctuation from
  // Markdown links, embeds, HTML, formatting and automatic URL recognition.
  return String(value || "").slice(0, maximum).replace(/[\x00-\x1f\x7f\s]+/g, " ").trim()
    .replace(/[\\`*_{}\[\]()<>#+\-.!|~^:$@%&/]/g, character => `&#${character.codePointAt(0)};`);
}

function buildEntryMarkdown(record) {
  const scale = record.scoreScale === SCORE_MAX ? SCORE_MAX : 5;
  const shownScore = value => scale === SCORE_MAX && !Number.isFinite(value) ? "—" : `${value}/${scale}`;
  const lines = [
    "---",
    'type: "automatic-mood-entry"',
    "automatic_mood_history: true",
    `date: ${escapeYaml(record.date)}`,
    `date_basis: ${escapeYaml(record.dateBasis || "legacy-note-date")}`,
    `status: ${escapeYaml(record.status)}`,
    `analysis_source: ${escapeYaml(record.analysisSource)}`,
    `confidence: ${escapeYaml(record.confidence || "none")}`,
    ...(scale === SCORE_MAX ? [`score_scale: ${scale}`] : []),
    `mood: ${record.moodScore ?? "null"}`,
    `energy: ${record.energyScore ?? "null"}`,
    `connection: ${record.connectionScore ?? "null"}`,
    `intensity: ${record.intensityScore ?? "null"}`,
    `valence: ${escapeYaml(record.valence || "unknown")}`,
    "emotions:"
  ];
  if (record.emotions?.length) {
    for (const emotion of record.emotions) lines.push(`  - ${escapeYaml(emotion)}`);
  } else {
    lines[lines.length - 1] = "emotions: []";
  }
  lines.push("source_notes:");
  for (const path of record.sourcePaths || []) {
    lines.push(`  - ${escapeYaml(`[[${path.replace(/\.md$/i, "")}]]`)}`);
  }
  lines.push(
    `analyzed_at: ${escapeYaml(record.analyzedAt)}`,
    `model: ${escapeYaml(record.model || "none")}`,
    "---",
    "",
    `# Mood — ${record.date}`,
    "",
    "> [!info] Automatic inference",
    `> ${PROVIDERS.has(record.analysisSource) ? `${PROVIDERS.get(record.analysisSource).name} analyzed` : record.analysisSource === "reviewed-backfill" ? "A reviewed backfill analyzed" : record.analysisSource === "local" ? "Local scoring analyzed" : record.analysisSource === "morning-pages-fallback" ? "Morning Pages fallback analyzed" : "A local fallback analyzed"} this day’s writing. This is a reading of the text, not a diagnosis or a statement of objective truth.`,
    "",
    "## Snapshot",
    ""
  );
  if (record.status === "insufficient") {
    lines.push("There was not enough written text to infer a mood reliably.");
  } else {
    lines.push(
      `- **Mood:** ${shownScore(record.moodScore)}`,
      `- **Energy:** ${shownScore(record.energyScore)}`,
      `- **Connection:** ${shownScore(record.connectionScore)}`,
      `- **Intensity:** ${shownScore(record.intensityScore)}`,
      `- **Emotions:** ${plainNarrative((record.emotions || []).join(", ") || "none")}`,
      `- **Confidence:** ${plainNarrative(record.confidence)}`,
      "",
      plainNarrative(record.summary)
    );
  }
  if (record.drivers?.length) {
    lines.push("", "## Signals", "");
    for (const driver of record.drivers.slice(0, 4)) lines.push(`- ${plainNarrative(driver, 250)}`);
  }
  if (record.providerIssue?.message) {
    lines.push("", record.providerIssue.provider ? `## ${PROVIDERS.get(record.providerIssue.provider)?.name || "Provider"} status` : "## Groq status", "", plainNarrative(record.providerIssue.message));
  }
  lines.push("", "## Sources", "");
  for (const path of record.sourcePaths || []) {
    lines.push(`- [[${path.replace(/\.md$/i, "")}|${path.replace(/\.md$/i, "")}]]`);
  }
  lines.push("", `_${plainNarrative(record.confidenceReason)}_`, "");
  return lines.join("\n");
}

function boundedSourceText(sources, limit, coverage = {}, sample = false) {
  const seen = new Set();
  const texts = sources.map(source => textForAnalysis(deduplicateParagraphs([source], seen))).filter(Boolean);
  const combined = texts.join("\n\n");
  coverage.available = combined.length;
  coverage.sampled = sample && combined.length > limit;
  if (combined.length <= limit) return combined;
  // Allocate short notes first so unused space goes to longer notes.
  const separator = limit >= texts.length * 3 ? "\n\n" : "";
  let remaining = limit - separator.length * (texts.length - 1);
  const portions = new Array(texts.length);
  const order = texts.map((_, index) => index).sort((a, b) => texts[a].length - texts[b].length);
  for (const [position, index] of order.entries()) {
    const size = Math.min(texts[index].length, Math.ceil(remaining / (order.length - position)));
    const text = texts[index];
    if (sample && size >= 30 && size < text.length) {
      const third = Math.floor((size - 6) / 3);
      const mid = Math.floor((text.length - third) / 2);
      portions[index] = [text.slice(0, third), text.slice(mid, mid + third), text.slice(-(size - 6 - 2 * third))].join(" … ");
    } else portions[index] = text.slice(0, size);
    remaining -= size;
  }
  return portions.join(separator);
}

// Monthly notes are portable exports, including lossless recovery data. They
// contain analysis records only, never plugin settings, keys or source text.
const monthlyHeader = month => ["---", 'type: "automatic-mood-month"', "automatic_mood_history: true", `month: "${month}"`, "---", ""].join("\n");
const monthlyRecoveryHeading = [
  "## Recovery data", "",
  "Full saved records for this month. Keep these with your vault backups; plugin data remains the live history.",
  "", "```json", ""
].join("\n");

function readMonthlyRecords(markdown, month) {
  const text = markdown.replace(/\r\n/g, "\n");
  if (!text.startsWith(monthlyHeader(month))) return null;
  const start = text.lastIndexOf("\n" + monthlyRecoveryHeading);
  if (start < 0) return null;
  const body = start + monthlyRecoveryHeading.length + 1;
  const end = text.indexOf("\n```", body);
  if (end < 0) return null;
  try {
    const data = JSON.parse(text.slice(body, end));
    if (data?.format !== "automatic-mood-history-month" || data.version !== 1 ||
        data.month !== month || !data.records || typeof data.records !== "object" || Array.isArray(data.records)) return null;
    return data.records;
  } catch {
    return null;
  }
}

function buildMonthlyMarkdown(month, records, { originalScale = false } = {}) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error("Invalid export month.");
  const selected = Object.fromEntries(Object.entries(records)
    .filter(([, record]) => record.date?.slice(0, 7) === month)
    .sort(([a, left], [b, right]) => left.date.localeCompare(right.date) || a.localeCompare(b)));
  const lines = [monthlyHeader(month), `# Mood History — ${month}`, "",
    "Generated from saved history; no analysis is rerun. Scores are text inferences, not diagnoses.",
    "This export is maintained automatically. Keep personal additions in a separate note; edited exports are preserved rather than overwritten.", ""];
  for (const record of Object.values(selected)) {
    lines.push(`## ${record.date} (${record.dateBasis || "legacy-note-date"})`, "");
    const body = buildEntryMarkdown(originalScale ? record : displayScores(record)).replace(/^---\n[\s\S]*?\n---\n/, "").replace(/^# Mood[^\n]*\n/m, "");
    lines.push(body.replace(/^## /gm, "### "), "");
  }
  lines.push(monthlyRecoveryHeading + JSON.stringify({ format: "automatic-mood-history-month", version: 1, month, records: selected }, null, 2), "```", "");
  return lines.join("\n");
}


const morningPagesAnalysis = (() => {
const module = { exports: {} };
const WORD_GOAL = 750;
let configuredGoal = WORD_GOAL;
let configuredWordLists = {};
let goals = [];
function getWordGoal(date) {
  return date ? goals.find(([start]) => start <= date)?.[1] ?? configuredGoal : configuredGoal;
}
function categoryWords(name, key, defaults, additions, overrides) {
  const replacement = overrides?.[name]?.[key];
  const added = additions?.[name]?.[key];
  const base = typeof replacement === "string" ? frequenciesOf(replacement).keys() : defaults;
  return new Set([...base, ...frequenciesOf(typeof added === "string" ? added : "").keys()]);
}

function normalizeWordListOverrides(overrides) {
  const result = {};
  for (const [name, group] of Object.entries(GROUPS)) {
    for (const { key } of group) {
      const value = overrides?.[name]?.[key];
      if (typeof value === "string") (result[name] ||= {})[key] = value;
    }
  }
  return result;
}

function configureAnalysis(goal, additions = {}, overrides = {}, history = {}) {
  goals = Object.entries(history || {}).filter(([date, value]) => /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isSafeInteger(value) && value > 0)
    .sort(([a], [b]) => b.localeCompare(a));
  configuredGoal = Number.isSafeInteger(goal) && goal >= 1 ? goal : WORD_GOAL;
  configuredWordLists = {};
  for (const [name, group] of Object.entries(GROUPS)) {
    configuredWordLists[name] = {};
    for (const { key, words } of group) {
      configuredWordLists[name][key] = categoryWords(name, key, words, additions, overrides);
    }
  }
}
const WORD = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:[’'-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const wordSet = (list) => new Set(list.split(" "));
const groups = (rows) => rows.map(([key, label, color, words]) => ({ key, label, color, words: wordSet(words) }));
const GROUPS = {
  feelings: groups([
    ["anxiety", "Anxiety", "violet", "afraid anxiety anxious dread fear fearful nervous panic panicked scared tense unease worried worry worrying"],
    ["love", "Affection", "pink", "affection appreciate care caring compassion hug hugs kind love loved loving tender warmth"],
    ["anger", "Anger", "red", "angry anger annoyed bitter furious frustration frustrated hate irritated outrage rage resent resentful"],
    ["surprise", "Surprise", "amber", "astonished disbelief shocked startling sudden surprise surprised unexpected unexpectedly wow"],
    ["sadness", "Sadness", "blue", "cry cried crying disappointed grief grief-stricken grieving heartbroken lonely loss melancholy miserable sad sadness sorrow tears unhappy"],
    ["joy", "Joy", "green", "amused cheerful delighted enjoy enjoyed excited fun glad happiness happy hopeful joy joyful laugh laughed smile smiled thrilled"],
    ["pride", "Pride", "orange", "accomplished achievement brave confidence confident courage earned empowered proud pride satisfied success triumphant"],
  ]),
  topics: groups([
    ["growth", "Growth", "green", "adapt change develop goal goals grow growth habit habits improve improvement learn learning practice progress recover reflect reflection skills"],
    ["health", "Health & rest", "red", "body doctor exercise fitness gym health healthy illness meditation nap pain rest running sleep slept tired walk workout yoga"],
    ["play", "Creativity & play", "amber", "art book books creative dance design draw film game games movie music paint photo play read reading story travel write writing"],
    ["work", "Work & learning", "orange", "boss class client code colleague deadline exam job learn learning meeting office project research school study team work working"],
    ["home", "Home & routines", "mint", "apartment breakfast clean coffee cooking dinner dishes food garden home house kitchen laundry lunch morning routine chores"],
    ["belief", "Belief & meaning", "violet", "belief beliefs church faith god gratitude meaning meditation pray prayer purpose religious ritual sacred soul spiritual"],
    ["people", "Family & friends", "blue", "brother child children dad family friend friends friendship mom parent parents sister together visit"],
    ["money", "Money", "indigo", "bank bills budget buy cost debt earn expense invest money pay rent salary save savings spend taxes"],
    ["intimacy", "Relationships", "pink", "affection attraction crush date dating divorce husband intimate intimacy kiss love marriage partner relationship romance wife"],
    ["loss", "Loss & mortality", "slate", "death died dying funeral grief grieving loss mourn mourning mortality passed remembrance"],
    ["conflict", "Conflict", "brick", "argument argue argued conflict confront debate disagree fight fighting fought tension threat violence war"],
  ]),
  mindset: groups([
    ["extrovert", "Extrovert", "amber", "we us our ours ourselves you your yours yourself friends group social team together"],
    ["introvert", "Introvert", "blue", "i i'm i've i'd i'll me my mine myself alone solitary solitude quiet"],
    ["positive", "Positive", "green", "accomplished amazing appreciate beautiful better calm cheerful confident delighted easy enjoy enjoyed excited glad good grateful gratitude great happy hope hopeful inspired joy kind laugh laughed love loved lovely optimistic peaceful proud relief relieved satisfied smile smiled success thankful warm wonderful"],
    ["negative", "Negative", "red", "afraid angry annoyed anxious ashamed awful bad bitter bored confused disappointed dreadful exhausted failure fear frustrated grief guilty hate helpless hurt lonely miserable nervous overwhelmed painful regret sad scared shame stressful struggle terrible tired upset worried worry worse"],
    ["uncertain", "Uncertain", "orange", "apparently doubt guess likely may maybe might perhaps possibly seem seems uncertain unclear unsure wonder wondering"],
    ["certain", "Certain", "violet", "always certain certainly clear convinced definitely exact guarantee know known must never obvious prove sure surely"],
    ["feeling", "Feeling", "pink", "afraid anxious angry emotion emotional emotions feel feeling feelings felt grateful happy joy love nervous sad worry"],
    ["thinking", "Thinking", "slate", "analyze assume believe consider decide estimate explain figure idea infer know logic opinion reason reflect remember think thinking thought understand"],
  ]),
  time: groups([
    ["past", "Past", "orange", "ago before did earlier formerly had last previously remembered used was were yesterday"],
    ["present", "Present", "green", "am are currently does feel feels has have is now present presently still today tonight"],
    ["future", "Future", "blue", "afterward future going hope intend later next plan planning shall soon tomorrow upcoming will"],
  ]),
  senses: groups([
    ["sight", "Sight", "amber", "bright color colors dark gaze glimpse glow light look looked looks observe saw see seen shadow sight visible watch"],
    ["sound", "Sound", "violet", "bang echo hear heard listen listening loud music noise quiet ring shout silence sound sounds voice whisper"],
    ["touch", "Touch", "pink", "cold cool feel felt grab grip heat hold hot pressure rough smooth soft texture touch warm"],
    ["taste", "Taste", "green", "bitter delicious flavor flavors salty savory sour spicy sweet taste tasted tasty"],
    ["smell", "Smell", "blue", "aroma fragrant odor perfume scent smell smelled smoky stink"],
  ]),
  pronouns: groups([
    ["i", "I", "blue", "i i'm i've i'd i'll me my mine myself"],
    ["we", "We", "green", "we we're we've we'd we'll us our ours ourselves"],
    ["you", "You", "amber", "you you're you've you'd you'll your yours yourself yourselves"],
    ["they", "They", "pink", "they they're they've they'd they'll them their theirs themselves he him his himself she her hers herself"],
  ]),
};
const PAIRS = [
  { key: "social", label: "Social focus", sides: ["extrovert", "introvert"] },
  { key: "tone", label: "Tone", sides: ["positive", "negative"] },
  { key: "confidence", label: "Certainty", sides: ["uncertain", "certain"] },
  { key: "approach", label: "Approach", sides: ["feeling", "thinking"] },
];
const STOP = wordSet("a about after all also am an and any are as at back be because been before being both but by can could did do does doing down each for from get going got had has have he her here him his how i i'm i've if in into is it it's its just like me more most much my new no not now of on once one only or other our out over really said see she so some than that that's the their them then there these they thing things think this those through time to too up us very was way we well were what when where which who will with would you your you're");

function prose(markdown) {
  let fence = null;
  return markdown.replace(/%%[\s\S]*?(?:%%|$)|<!--[\s\S]*?(?:-->|$)/g, " ").split(/\r?\n/).map((line) => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
      return "";
    }
    if (marker) {
      fence = marker[1];
      return "";
    }
    return line;
  }).join("\n")
    .replace(/!\[\[[^\]\n]+\]\]|!\[[^\]\n]*\]\([^\n)]*\)/g, " ")
    .replace(/\[\[([^\]\n]+)\]\]/g, (_, link) => link.split("|").at(-1))
    .replace(/\[([^\]\n]+)\]\([^\n)]*\)/g, "$1")
    .replace(/(`+)[^`\n]+\1|https?:\/\/[^\s<>]+|<\/?[a-z][^>\n]*>/gi, " ");
}

function frequenciesOf(text) {
  const frequencies = new Map();
  for (const match of text.matchAll(WORD)) {
    const token = match[0].toLowerCase().replaceAll("’", "'");
    frequencies.set(token, (frequencies.get(token) ?? 0) + 1);
  }
  return frequencies;
}

function keywordsFrom(frequencies) {
  return new Map([...frequencies].filter(([word]) => word.length > 2 && word.length <= 64 && !STOP.has(word) && /\p{L}/u.test(word)));
}

function keywordCounts(markdown) {
  return keywordsFrom(frequenciesOf(prose(markdown)));
}

function rankKeywords(counts, limit = 40) {
  return [...counts].sort(([a, n], [b, m]) => m - n || a.localeCompare(b)).slice(0, limit);
}

// Preserve word totals and topic references. Only evaluative cues use context.
function contextualCues(text) {
  const cues = new Map();
  for (const clause of text.toLowerCase().replaceAll("’", "'").split(/[.!?,;:\n…]|\b(?:but|yet|however|although)\b/u)) {
    const tokens = clause.match(WORD) || [];
    for (let i = 0; i < tokens.length; i++) {
      const word = tokens[i];
      if (word === "kind" && tokens[i + 1] === "of") continue;
      if (word === "care" && /^(?:about|of)$/.test(tokens[i + 1])) continue;
      const prior = tokens.slice(Math.max(0, i - 3), i);
      if (prior.some((token, j) => /^(?:no|never|without|neither|nor)$|n't$/.test(token) ||
          (token === "not" && prior[j + 1] !== "only"))) continue;
      cues.set(word, (cues.get(word) || 0) + 1);
    }
  }
  return cues;
}

function analyzeWriting(markdown, customWords, wordListOverrides) {
  const text = prose(markdown);
  const frequencies = frequenciesOf(text);
  const cues = contextualCues(text);
  const evidence = {};
  const count = (name, key, set) => {
    const source = name === "feelings" || (name === "mindset" && ["positive", "negative"].includes(key)) ? cues : frequencies;
    const hits = [...set].filter(token => source.has(token));
    if (name === "feelings" && hits.length) evidence[key] = hits.map(token => [token, source.get(token)]);
    return hits.reduce((sum, token) => sum + source.get(token), 0);
  };
  const hasWords = (part) => /[\p{L}\p{N}]/u.test(part);
  const breakdowns = Object.fromEntries(Object.entries(GROUPS).map(([name, group]) => [name,
    Object.fromEntries(group.map(({ key, words }) => [key, count(name, key,
      customWords !== undefined || wordListOverrides !== undefined
        ? categoryWords(name, key, words, customWords, wordListOverrides)
        : configuredWordLists[name]?.[key] || words,
    )])),
  ]));
  return {
    words: [...frequencies.values()].reduce((sum, value) => sum + value, 0),
    unique: frequencies.size,
    paragraphs: text.split(/\n\s*\n/u).filter(hasWords).length,
    sentences: text.split(/[.!?…]+["'”’)]*(?=\s|$)|\n\s*\n/u).filter(hasWords).length,
    ...breakdowns,
    evidence,
    positive: breakdowns.mindset.positive,
    negative: breakdowns.mindset.negative,
    keywords: keywordsFrom(frequencies),
  };
}

module.exports = { WORD_GOAL, getWordGoal, configureAnalysis, normalizeWordListOverrides, GROUPS, PAIRS, analyzeWriting, keywordCounts, rankKeywords };

return module.exports;
})();
const morningPagesFallback = (() => {
const module = { exports: {} };
const require = () => morningPagesAnalysis;
// The bundled Morning Pages module supplies its built-in word lists and matcher.
const { analyzeWriting, GROUPS } = require("./vendor/morning-pages-analysis");

const MORNING_PAGES_ANALYZER_VERSION = "morning-pages-feelings-topics-v3";

function morningPagesSentiment(text, topic = "") {
  // Pass explicit empty customizations so this copy always uses the published
  // defaults, independent of another plugin's process-local settings.
  const { feelings, topics, words, evidence } = analyzeWriting(text, {}, {});
  // Repeated cues carry less weight than independent terms.
  const weight = key => (evidence[key] || []).reduce((sum, [, n]) => sum + Math.min(2, Math.sqrt(n)), 0);
  const positive = weight("love") + weight("joy") + weight("pride");
  const negative = weight("anxiety") + weight("anger") + weight("sadness");
  const scale = Math.max(1, Math.sqrt(words / 150));
  const balancedScore = (up, down) => Math.round(5.5 + 4.5 * Math.tanh((up - down) / (3.5 * scale)));
  const moodScore = balancedScore(positive, negative);
  const energyScore = balancedScore(weight("joy") + weight("pride"), weight("sadness"));
  const loneliness = evidence.sadness?.find(([word]) => word === "lonely")?.[1] || 0;
  const connectionScore = balancedScore(weight("love"), Math.min(2, Math.sqrt(loneliness)));
  const totalFeelings = Object.values(feelings).reduce((sum, value) => sum + value, 0);
  const intensityScore = Math.min(10, 1 + Math.round(2 * Math.sqrt((positive + negative + weight("surprise")) / scale)));
  const ranked = (group, counts) => GROUPS[group]
    .map(item => ({ label: item.label.toLowerCase(), count: counts[item.key] }))
    .filter(item => item.count > 0).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  const emotions = ranked("feelings", feelings).slice(0, 6).map(item => item.label);
  const topicLabels = ranked("topics", topics).slice(0, 3).map(item => item.label);
  const drivers = [
    `Weighted cues: ${positive.toFixed(1)} positive, ${negative.toFixed(1)} negative.`,
    topicLabels.length ? `Topic categories: ${topicLabels.join(", ")}.` : "No topic categories matched."
  ];
  return {
    moodScore, energyScore, connectionScore, intensityScore,
    valence: moodToValence(moodScore),
    emotions,
    summary: topic || `Morning Pages word-list estimate${topicLabels.length ? `; topics: ${topicLabels.join(", ")}` : ""}.`,
    drivers,
    confidence: "low",
    confidenceReason: !totalFeelings ? "No assessable emotional evidence in the local word lists." :
      "Word cues can miss quotation, attribution and negation." +
      (!positive && !negative ? " Mood has no directional cues." : "") +
      (!feelings.joy && !feelings.pride && !feelings.sadness ? " Energy uses a midpoint estimate." : "") +
      (!feelings.love && !loneliness ? " Connection uses a midpoint estimate." : "")
  };
}

module.exports = { morningPagesSentiment, MORNING_PAGES_ANALYZER_VERSION };

return module.exports;
})();
const {
  Modal,
  Component,
  Notice,
  Plugin,
  PluginSettingTab,
  Setting,
  TFile,
  TFolder,
  moment,
  requestUrl,
  setIcon
} = require("obsidian");

const { morningPagesSentiment, MORNING_PAGES_ANALYZER_VERSION } = morningPagesFallback;

const validModel = value => typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9/_.-]{0,199}$/.test(value.trim());
const NUMERIC_DATE_ORDERS = ["skip", "mdy", "dmy", "ymd"];
const AUTO_DATE_FORMATS = ["YYYY-MM-DD", "YYYY.MM.DD", "YYYY_MM_DD", "YYYYMMDD", "DD-MM-YYYY", "MM-DD-YYYY", "D MMM YYYY", "MMMM D, YYYY", "MMMM D YYYY", "D MMMM YYYY", "MMM D YYYY", "MMM D, YYYY"];

const CURRENT_DATE_BASIS = "detected-note-date";
const HISTORICAL_DATE_BASIS = "created-at-local-date";
const LEGACY_DATE_BASIS = "legacy-note-date";
const HISTORY_KEY_PREFIXES = new Map([
  [CURRENT_DATE_BASIS, "detected"],
  [HISTORICAL_DATE_BASIS, "created"],
  [LEGACY_DATE_BASIS, "legacy"]
]);
const GROQ_PROMPT_VERSION = "detected-date-goemotions-v4";
const TEXT_PIPELINE_VERSION = "markdown-text-v3";
const GOEMOTIONS_LABELS = Object.freeze(["admiration","amusement","anger","annoyance","approval","caring","confusion","curiosity","desire","disappointment","disapproval","disgust","embarrassment","excitement","fear","gratitude","grief","joy","love","nervousness","optimism","pride","realization","relief","remorse","sadness","surprise","neutral"]);
// Colors are tied to the emotion, so filtering or reranking cannot change them.
const EMOTION_COLORS = new Map(Object.entries({
  admiration: "#d6a9dc", amusement: "#ffc969", anger: "#e6676f", annoyance: "#f48a72",
  anxiety: "#b79ae3", approval: "#95c4ae", calm: "#8dd0ca", caring: "#eab6c2",
  confused: "#bbc6e5", confusion: "#a4b4d9", curiosity: "#5cbeb0", desire: "#d479a4",
  disappointment: "#93a6c0", disapproval: "#ab8f83", disgust: "#a7aa55",
  embarrassment: "#efaab5", excitement: "#ffa052", fear: "#8d74bd", frustration: "#e6945e",
  gratitude: "#8bc896", grief: "#657da9", hopeful: "#bad681", joy: "#f3ce53", love: "#e88eb3",
  nervousness: "#ceb5eb", neutral: "#c3bbb2", optimism: "#b7d46b", pride: "#c17cc8",
  realization: "#79c6d6", relief: "#a1d7b2", remorse: "#ad91a3", sad: "#9abfe8",
  sadness: "#69acd3", surprise: "#e4a4ea"
}));
const COMPOSITION_EMOTION_LIMIT = 10;
const DASHBOARD_RANGES = [["7 days", 7], ["14 days", 14], ["30 days", 30], ["60 days", 60], ["90 days", 90], ["180 days", 180], ["1 year", 365], ["All", 0]];
const DASHBOARD_RANGE_DAYS = DASHBOARD_RANGES.map(([, days]) => days);
const DEFAULT_HIDDEN_CHART_SERIES = Object.freeze(["connectionScore", "intensityScore"]);

const DASHBOARD_CHOICES = {
  trendScale: { detail: "Shared Detail", full: "Full scale (1–10)" },
  trendGrouping: { auto: "Automatic", day: "Day", week: "Week", month: "Month" },
  trendRolling: { off: "Off", auto: "Automatic", days7: "7 days", days30: "30 days" },
  trendHeight: { compact: "Compact", standard: "Standard", tall: "Tall" }
};
const DASHBOARD_SECTIONS = {
  showSummary: "Summary cards", showEmotionRanking: "Emotion ranking",
  showEmotionComposition: "Emotion composition", showDayExplorer: "Recorded-day explorer",
  showHistory: "Day-by-day history"
};
const ANALYSIS_LIMITS = {
  debounceMilliseconds: [250, 60000],
  minimumCharacters: [1, 10000],
  maxCharactersPerDay: [100, 200000]
};

const DEFAULT_SETTINGS = {
  trendScale: "detail",
  trendGrouping: "auto",
  trendRolling: "auto",
  trendHeight: "standard",
  provider: "groq",
  enableGroq: false,
  defaultRange: null,
  model: PROVIDERS.get("groq").model,
  outputFolder: "Mood History",
  entryOutput: "monthly",
  numericDateOrder: "skip",
  folderScope: "all",
  includeFolders: [],
  excludeFolders: [],
  localFolders: [],
  sampleLongNotes: false,
  hideFallbacks: false,
  personalRatings: {},
  autoAnalyze: false,
  analyzeOnStartup: false,
  debounceMilliseconds: 5000,
  minimumCharacters: 40,
  maxCharactersPerDay: 60000
};

const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

const dateFromKey = key => typeof key === "string" && /^(?:created:|detected:|legacy:)?\d{4}-\d{2}-\d{2}$/.test(key) ? key.slice(-10) : "";

function vaultPath(value) {
  if (typeof value !== "string" || !value.trim()) throw new Error("Use a nonempty vault-relative path.");
  const path = value.trim().replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/\/$/, "");
  if (path.startsWith("/") || /[\x00-\x1f\x7f<>:"|?*]/.test(path) || path.split("/").some(part =>
    !part || part === "." || part === ".." || /[. ]$/.test(part) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part))) {
    throw new Error("Use a vault-relative path without dot segments, drive letters or invalid filename characters.");
  }
  return path;
}

function checkedFolderList(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value) && typeof value !== "string") throw new Error("Folder rules must be a list or one folder per line.");
  const entries = Array.isArray(value) ? value : value.split(/\r?\n/);
  if (entries.some(entry => typeof entry !== "string")) throw new Error("Every folder rule must be text.");
  return Array.from(new Set(entries.filter(entry => entry.trim()).map(entry => entry.trim() === "/" ? "/" : vaultPath(entry))));
}


function normalizeFolderList(value) {
  const entries = Array.isArray(value) ? value : typeof value === "string" ? value.split(/\r?\n/) : [];
  return Array.from(new Set(entries
    .filter((entry) => typeof entry === "string")
    .map((entry) => entry.trim().replace(/\\/g, "/").replace(/\/{2,}/g, "/"))
    .map((entry) => entry === "/" ? "/" : entry.replace(/^\/+|\/+$/g, ""))
    .filter((entry) => entry && !entry.split("/").some((part) => part === "." || part === ".."))));
}

function folderContainsPath(folder, path) {
  if (folder === "/") return !path.includes("/");
  return path.startsWith(folder + "/");
}

class AutomaticMoodHistoryPlugin extends Plugin {
  get providerId() { return this.settings.provider ?? "groq"; }
  get provider() { return PROVIDERS.get(this.providerId); }

  async onload() {
    this.unloaded = false;
    let loaded;
    try { loaded = await this.loadData(); } catch { loaded = {}; this.storageReadFailed = true; }
    loaded = isObject(loaded) ? loaded : {};
    if (this.unloaded) return;
    this.settings = this.validateSettings(loaded.settings);
    delete this.settings.dailyFolder;
    delete this.settings.includeOutsideDailyFolder;
    this.watchSettings();
    // Save which existing scored entries need their generated Markdown refreshed.
    this.exemptEntryKeys = Object.entries(isObject(loaded.records) ? loaded.records : {})
      .filter(([, record]) => record?.status === "complete" && hasNoEmotionalEvidence(record))
      .map(([key]) => key);
    this.records = this.validateRecords(loaded.records);
    this.exemptEntryKeys = this.exemptEntryKeys.filter(key => this.records[key]?.status === "insufficient");
    for (const record of Object.values(this.records)) {
      if (record?.analysisSource === "assistant-backfill") record.analysisSource = "reviewed-backfill";
      if (record && !record.dateBasis) record.dateBasis = LEGACY_DATE_BASIS;
    }
    this.runtime = this.validateRuntime(loaded.runtime);
    // Older pending writes were prepared for daily notes. Preserve their mode
    // when upgrading an installation that has no explicit output setting.
    const savedOutput = loaded.settings?.entryOutput;
    const pending = Object.values(this.runtime.pendingWrites || {});
    if (!["daily", "monthly", "none"].includes(savedOutput) && pending.length) {
      const mode = pending[0].entryOutput || "daily";
      if (["daily", "monthly", "none"].includes(mode)) this.settings.entryOutput = mode;
    }
    this.runtime.historySchemaVersion = 3;
    // Old queued requests belong to the archived creation-date scope. Prepared
    // writes remain recoverable, but never reanalyze their old groups as new ones.
    for (const key of Object.keys(this.runtime.pendingDates || {})) {
      if (this.records[key]?.dateBasis === HISTORICAL_DATE_BASIS || key.startsWith("created:")) delete this.runtime.pendingDates[key];
    }
    if (!this.runtime.lastGroqIssue) delete this.runtime.lastGroqError;
    this.runtime.lastLoadedAt = new Date().toISOString();
    this.runtime.version = this.manifest.version;
    this.runtime.apiKeyDetected = Boolean(this.apiKey());
    this.runtime.lastLoadStatus = "loaded";
    this.debounceTimers = new Map();
    this.renderContainers = new Set();
    this.chartObservers = new Map();
    const savedRetryAt = Date.parse(this.runtime.nextGroqRetryAt || "");
    this.groqBlockedUntil = Number.isFinite(savedRetryAt) ? savedRetryAt : 0;
    this.lastGroqError = this.runtime.lastGroqIssue?.message || "";
    this.analysisQueue = Promise.resolve();

    try { if (this.storageReadFailed) throw new Error("Storage could not be read"); await this.savePluginData(); } catch {
      this.runtime.lastLoadStatus = "loaded-with-storage-error";
      new Notice("Automatic Mood History: settings storage is unavailable; commands remain available. Check vault sync.");
    }
    if (this.unloaded) return;
    if (this.folderScopeNeedsReview) new Notice("Automatic Mood History: review Analysis scope to choose which notes can be analyzed.", 9000);
    if (this.settingsValidationError) new Notice(`Automatic Mood History: ${this.settingsValidationError}`, 9000);

    this.addRibbonIcon("activity", "Open Automatic Mood History", () => this.openDashboard());
    this.addCommand({
      id: "open-dashboard",
      name: "Open mood history dashboard",
      callback: () => this.openDashboard()
    });
    this.addCommand({
      id: "analyze-changed-daily-notes",
      name: "Analyze changed notes",
      callback: () => this.analyzeAll({ force: false, forceGroq: false })
    });
    this.addCommand({
      id: "reanalyze-all-with-groq",
      name: "Reanalyze all notes with selected provider",
      callback: () => this.retryAllWithGroq()
    });
    this.addCommand({
      id: "check-groq-connection",
      name: "Check selected provider connection with sample text",
      callback: () => this.checkGroqConnection()
    });
    this.addCommand({
      id: "recover-fallback-entries",
      name: "Retry fallback entries with selected provider",
      callback: () => this.recoverFallbacksWithGroq()
    });
    this.addCommand({
      id: "restore-monthly-history",
      name: "Restore history from monthly notes",
      callback: () => this.restoreMonthlyHistoryWithNotice()
    });
    this.addCommand({
      id: "analyze-active-note",
      name: "Analyze the active note",
      callback: async () => {
        const file = this.app.workspace.getActiveFile();
        const date = file ? this.getCreationDateForFile(file) : null;
        if (!date) {
          new Notice("Automatic Mood History: choose an included Markdown note with a recognized filename date or a valid creation date.");
          return;
        }
        const updated = await this.analyzeDate(date, { force: true, forceGroq: false });
        new Notice(updated ? `Automatic Mood History: analyzed ${date}.` : `Automatic Mood History: ${date} was not updated. Check pending status on the dashboard.`);
      }
    });

    this.registerMarkdownCodeBlockProcessor("automatic-mood-history", (_source, element, context) => {
      this.renderContainers.add(element);
      const child = new Component();
      child.onunload = () => {
        this.disposeDashboard(element);
        this.renderContainers.delete(element);
      };
      context.addChild(child);
      this.renderDashboard(element);
    });

    this.addSettingTab(new AutomaticMoodHistorySettingTab(this.app, this));

    this.app.workspace.onLayoutReady(async () => {
      if (this.unloaded) return;
      this.registerSourceEvents();
      const recoveryTimer = window.setInterval(() => { void this.runAutomaticRecovery(); }, 60000);
      this.register(() => window.clearInterval(recoveryTimer));
      try {
        if (!Object.keys(this.records).length && !this.storageReadFailed && !this.settingsValidationError) {
          await this.restoreMonthlyHistory({ automatic: true });
        }
        if (this.unloaded) return;
        await this.ensureSupportFiles();
        if (this.unloaded) return;
        await this.recoverPendingWrites();
        if (this.unloaded) return;
        if (this.entryOutput === "monthly" && Object.keys(this.runtime.monthlyExportConflicts || {}).length) {
          await this.exportMonthlyHistory({ reconcile: true });
        }
        await this.syncExemptEntryNotes();
        if (this.unloaded) return;
        await this.savePluginData();
      } catch (error) {
        if (this.unloaded || error.code === "analysis_cancelled") return;
        console.error("Automatic Mood History could not prepare its history files", error);
        new Notice(`Automatic Mood History loaded, but could not prepare its history files: ${error.message}`, 9000);
      }
      if (this.settings.analyzeOnStartup || this.settings.autoAnalyze) {
        const startupTimer = window.setTimeout(() => {
          if (this.unloaded) return;
          void this.analyzeAll({ force: false, forceGroq: false, background: true, startup: true, silent: true }).catch(() => {
            new Notice("Automatic Mood History: startup catch-up could not finish. Check vault sync; automatic recovery will retry.");
          });
        }, 1800);
        this.register(() => window.clearTimeout(startupTimer));
      }
    });
  }

  onunload() {
    this.unloaded = true;
    this.analysisEpoch = (this.analysisEpoch || 0) + 1;
    for (const timer of this.debounceTimers?.values() || []) window.clearTimeout(timer);
    this.debounceTimers?.clear();
    this.disposeDashboard();
    this.renderContainers?.clear();
  }

  watchSettings() {
    const analysisKeys = new Set(["sampleLongNotes", "folderScope", "includeFolders", "excludeFolders", "localFolders", "outputFolder", "entryOutput", "numericDateOrder", "provider", "enableGroq", "model", "minimumCharacters", "maxCharactersPerDay", "autoAnalyze", "analyzeOnStartup"]);
    this.analysisEpoch ||= 0;
    this.settings = new Proxy(this.settings, { set: (target, key, value) => {
      if (analysisKeys.has(key) && JSON.stringify(target[key]) !== JSON.stringify(value)) this.analysisEpoch++;
      target[key] = ["includeFolders", "excludeFolders", "localFolders"].includes(key) && Array.isArray(value) ? Object.freeze(value.slice()) : value;
      return true;
    } });
  }

  validateSettings(saved) {
    const settings = { ...DEFAULT_SETTINGS, providerModels: {}, includeFolders: [], excludeFolders: [] };
    if (!isObject(saved)) return settings;
    settings.hideFallbacks = saved.hideFallbacks === true;
    settings.personalRatings = Object.fromEntries(Object.entries(isObject(saved.personalRatings) ? saved.personalRatings : {})
      .filter(([day, rating]) => validDate(day) && Number.isInteger(rating) && rating >= 1 && rating <= SCORE_MAX));
    if (["daily", "monthly", "none"].includes(saved.entryOutput)) settings.entryOutput = saved.entryOutput;
    if (saved.defaultRange === null || DASHBOARD_RANGE_DAYS.includes(saved.defaultRange)) settings.defaultRange = saved.defaultRange;
    if (NUMERIC_DATE_ORDERS.includes(saved.numericDateOrder)) settings.numericDateOrder = saved.numericDateOrder;
    for (const key of ["enableGroq", "autoAnalyze", "analyzeOnStartup", "sampleLongNotes"]) settings[key] = saved[key] === true;
    for (const [key, choices] of Object.entries(DASHBOARD_CHOICES)) {
      if (Object.hasOwn(choices, saved[key])) settings[key] = saved[key];
    }
    for (const key of Object.keys(DASHBOARD_SECTIONS)) settings[key] = saved[key] !== false;
    for (const [key, [minimum, maximum]] of Object.entries(ANALYSIS_LIMITS)) {
      if (typeof saved[key] === "number" && Number.isFinite(saved[key])) settings[key] = Math.max(minimum, Math.min(maximum, Math.round(saved[key])));
    }
    if (PROVIDERS.has(saved.provider)) settings.provider = saved.provider;
    if (saved.provider !== undefined && saved.provider !== "groq") {
      settings.enableGroq = PROVIDERS.has(saved.provider) && saved.enabledProvider === saved.provider;
    }
    for (const id of PROVIDERS.keys()) {
      const model = saved.providerModels?.[id];
      if (validModel(model)) settings.providerModels[id] = model.trim();
    }
    settings.model = validModel(saved.model) ? saved.model.trim() : PROVIDERS.get(settings.provider).model;
    // Validate any stored rules before falling back to the vault-wide default.
    // Explicit modes from earlier installs always take precedence.
    settings.folderScope = saved.folderScope === "all" ? "all" : "include";
    let legacyExclusionsChecked = false;
    try {
      settings.localFolders = checkedFolderList(saved.localFolders);
      settings.excludeFolders = checkedFolderList(saved.excludeFolders);
      legacyExclusionsChecked = true;
      settings.includeFolders = checkedFolderList(saved.includeFolders);
      if (saved.folderScope === undefined) {
        // An old exclusion within an included tree cannot be represented by a single include rule.
        // Set aside that tree until the user can review their scope.
        const includes = settings.includeFolders;
        if (!includes.length) settings.folderScope = DEFAULT_SETTINGS.folderScope;
        settings.includeFolders = includes.filter(folder => !settings.excludeFolders.some(excluded => {
          if (folder === "/" || excluded === "/") return folder === excluded;
          return folder === excluded || folderContainsPath(folder, excluded) || folderContainsPath(excluded, folder);
        }));
        this.folderScopeNeedsReview = settings.includeFolders.length !== includes.length;
      }
    } catch (error) {
      // Fail closed if even one privacy rule cannot be parsed.
      settings.enableGroq = false;
      // Keep invalid raw rules visible and block analysis until explicitly fixed.
      this.settingsValidationError = `${error.message} Fix folder settings before analyzing.`;
      settings.includeFolders = Array.isArray(saved.includeFolders) ? saved.includeFolders.filter(value => typeof value === "string") : typeof saved.includeFolders === "string" ? saved.includeFolders.split(/\r?\n/) : [];
      settings.excludeFolders = Array.isArray(saved.excludeFolders) ? saved.excludeFolders.filter(value => typeof value === "string") : typeof saved.excludeFolders === "string" ? saved.excludeFolders.split(/\r?\n/) : [];
      if (!legacyExclusionsChecked && saved.folderScope !== "include") {
        settings.folderScope = "include";
        settings.includeFolders = [];
      }
      if (saved.folderScope === undefined && (!legacyExclusionsChecked || settings.excludeFolders.some(value => value.trim()))) settings.includeFolders = [];
    }
    try {
      settings.outputFolder = saved.outputFolder === undefined ? DEFAULT_SETTINGS.outputFolder : vaultPath(saved.outputFolder);
      if (settings.outputFolder === ".obsidian" || settings.outputFolder.startsWith(".obsidian/") || settings.outputFolder === ".trash" || settings.outputFolder.startsWith(".trash/")) throw new Error("Choose an output folder outside Obsidian configuration and trash.");
    } catch (error) {
      this.settingsValidationError = `${error.message} Fix folder settings before analyzing.`;
      settings.outputFolder = saved.outputFolder;
    }
    settings.hiddenChartSeries = Array.isArray(saved.hiddenChartSeries)
      ? Array.from(new Set(saved.hiddenChartSeries.filter(value => SCORE_FIELDS.includes(value))))
      : [...DEFAULT_HIDDEN_CHART_SERIES];
    return settings;
  }

  validateRecords(saved) {
    const records = {};
    if (!isObject(saved)) return records;
    for (const [key, record] of Object.entries(saved)) {
      if (!isObject(record) || !validDate(record.date) || !validDate(dateFromKey(key)) || !["complete", "insufficient"].includes(record.status)) continue;
      if (record.date !== dateFromKey(key) || key.startsWith("created:") && ![HISTORICAL_DATE_BASIS, CURRENT_DATE_BASIS].includes(record.dateBasis) || key.startsWith("detected:") && record.dateBasis !== CURRENT_DATE_BASIS || key.startsWith("legacy:") && record.dateBasis !== LEGACY_DATE_BASIS) continue;
      if (record.sourcePaths !== undefined && (!Array.isArray(record.sourcePaths) || record.sourcePaths.some(path => typeof path !== "string"))) record.sourcePathsInvalid = true;
      if (record.sourcePaths !== undefined) record.sourcePaths = Array.isArray(record.sourcePaths) ? record.sourcePaths.filter(path => typeof path === "string") : [];
      if (record.emotions !== undefined) record.emotions = Array.isArray(record.emotions) ? record.emotions.filter(value => typeof value === "string").slice(0, 6) : [];
      if (record.drivers !== undefined) record.drivers = Array.isArray(record.drivers) ? record.drivers.filter(value => typeof value === "string").slice(0, 4) : [];
      for (const field of ["summary", "confidenceReason", "model", "contentHash", "analysisSource"]) if (record[field] !== undefined && typeof record[field] !== "string") delete record[field];
      const limit = record.scoreScale === SCORE_MAX ? SCORE_MAX : 5;
      for (const field of SCORE_FIELDS) if (!Number.isInteger(record[field]) || record[field] < 1 || record[field] > limit) record[field] = null;
      // Preserve unknown historical sidecars in saved records without running them.
      Object.assign(record, exemptUnscorableAssessment(record));
      records[key] = record;
    }
    return records;
  }

  validateRuntime(saved) {
    const runtime = isObject(saved) ? { ...saved } : {};
    const lastRange = runtime.lastDashboardRange;
    if (isObject(lastRange) && isObject(lastRange.custom) && validDate(lastRange.custom.start) && validDate(lastRange.custom.end) && lastRange.custom.start <= lastRange.custom.end) {
      runtime.lastDashboardRange = { custom: { start: lastRange.custom.start, end: lastRange.custom.end } };
    } else if (isObject(lastRange) && DASHBOARD_RANGE_DAYS.includes(lastRange.days)) {
      runtime.lastDashboardRange = { days: lastRange.days };
    } else delete runtime.lastDashboardRange;
    runtime.pendingDates = isObject(runtime.pendingDates) ? Object.fromEntries(Object.entries(runtime.pendingDates).filter(([key, value]) => validDate(dateFromKey(key)) && isObject(value) && Number.isFinite(Date.parse(value.retryAt))).map(([key, value]) => [key, { kind: ["source", "storage", "output", "paused", "configuration", "authentication", "rate-limit", "request", "service", "connection"].includes(value.kind) ? value.kind : "storage", attempts: Math.max(1, Math.min(10, Math.round(Number(value.attempts) || 1))), retryAt: new Date(Date.parse(value.retryAt)).toISOString(), legacySources: value.legacySources === true }])) : {};
    runtime.pendingWrites = isObject(runtime.pendingWrites) ? Object.fromEntries(Object.entries(runtime.pendingWrites).filter(([key, value]) => validDate(dateFromKey(key)) && isObject(value) && value.version === 1 && this.validateRecords({ [key]: value.record })[key] && typeof value.outputFolder === "string" && (value.expectedHash === null || typeof value.expectedHash === "string" && /^[a-f0-9]{64}$/.test(value.expectedHash)))) : {};
    runtime.monthlyExportConflicts = isObject(runtime.monthlyExportConflicts) ? Object.fromEntries(Object.entries(runtime.monthlyExportConflicts).filter(([path, value]) => typeof path === "string" && /^\S.*\/Months\/\d{4}-(?:0[1-9]|1[0-2])\.md$/.test(path) && typeof value === "string" && /^[a-f0-9]{64}$/.test(value))) : {};
    if (!isObject(runtime.lastGroqIssue) || typeof runtime.lastGroqIssue.message !== "string") delete runtime.lastGroqIssue;
    return runtime;
  }

  async syncExemptEntryNotes() {
    // Reuse the existing checkpointed, conflict-aware writer. Never touch source notes.
    for (const key of this.exemptEntryKeys || []) {
      const record = this.records[key];
      if (!record || record.status !== "insufficient") continue;
      try {
        const assertCurrent = this.analysisGuard();
        const pending = await this.prepareRecord(key, record, assertCurrent);
        await this.commitPreparedRecord(key, pending, assertCurrent);
      } catch (error) {
        if (error.code === "analysis_cancelled") throw error;
        console.warn("Automatic Mood History: could not refresh an exempt generated entry.", error);
      }
    }
    this.exemptEntryKeys = [];
  }

  async savePluginData({ commit, commits = commit ? [commit] : [], restored, resetAt } = {}) {
    const task = (this.storageQueue || Promise.resolve()).then(async () => {
      if (this.unloaded) this.cancelAnalysis();
      if (this.storageReadFailed) throw new Error("Plugin storage could not be read; reload after restoring storage access.");
      const settings = Object.assign({}, this.settings);
      delete settings.apiKeyEnvironmentVariable;
      // An older plugin must never interpret consent to a different host as Groq consent.
      settings.enabledProvider = settings.enableGroq ? this.providerId : null;
      settings.enableGroq = settings.enableGroq && this.providerId === "groq";
      const snapshot = JSON.parse(JSON.stringify({ settings, records: this.records, runtime: this.runtime }));
      if (resetAt) {
        snapshot.records = {};
        Object.assign(snapshot.runtime, { pendingDates: {}, pendingWrites: {}, historyResetAt: resetAt });
      }
      if (restored) Object.assign(snapshot.records, JSON.parse(JSON.stringify(restored)));
      for (const commit of commits) {
        snapshot.records[commit.key] = commit.record;
        delete snapshot.runtime.pendingWrites?.[commit.key];
        if (!(this.settings.enableGroq && !commit.record.localOnly && commit.record.analysisSource === "morning-pages-fallback" &&
          !["source", "storage"].includes(snapshot.runtime.pendingDates?.[commit.key]?.kind))) delete snapshot.runtime.pendingDates?.[commit.key];
      }
      await this.saveData(snapshot);
      if (resetAt) {
        this.records = {};
        Object.assign(this.runtime, { pendingDates: {}, pendingWrites: {}, historyResetAt: resetAt });
      }
      for (const commit of commits) this.publishCommittedRecord(commit.key, commit.record);
      if (restored) Object.assign(this.records, restored);
    });
    this.storageQueue = task.catch(() => {});
    return task;
  }

  publishCommittedRecord(key, record) {
    this.records[key] = record;
    delete this.runtime.pendingWrites?.[key];
    if (!(this.settings.enableGroq && !record.localOnly && record.analysisSource === "morning-pages-fallback" &&
      !["source", "storage"].includes(this.runtime.pendingDates?.[key]?.kind))) delete this.runtime.pendingDates?.[key];
  }

  async commitPreparedRecord(key, pending, assertCurrent = this.analysisGuard()) {
    assertCurrent();
    if (pending.outputFolder !== this.outputFolder) throw new Error("Restore the pending entry's output folder before recovering it.");
    const mode = pending.entryOutput || "daily";
    if (mode !== this.entryOutput) throw new Error("Restore the pending result's Markdown output mode before recovering it.");
    await this.savePluginData();
    assertCurrent();
    if (mode === "daily") await this.writeEntryNote(pending.record, { pending, key, assertCurrent });
    if (mode === "monthly") {
      const month = pending.record.date.slice(0, 7);
      try {
        await this.writeMonthlyNote(month, { ...this.records, [key]: pending.record }, assertCurrent);
      } catch (error) {
        if (error.code !== "monthly_export_edited") throw error;
        this.runtime.monthlyExportConflicts ||= {};
        this.runtime.monthlyExportConflicts[this.monthlyPath(month)] = error.currentHash;
      }
    }
    assertCurrent();
    await this.savePluginData({ commit: { key, record: pending.record } });
    // Also supports adapters that wrap savePluginData for instrumentation.
    this.publishCommittedRecord(key, pending.record);
    return true;
  }

  async prepareRecord(key, record, assertCurrent) {
    assertCurrent();
    // Keep the committed object intact until the journaled commit succeeds.
    record = { ...record };
    const mode = this.entryOutput;
    const path = mode === "daily" ? await this.resolveEntryPath(record) : null;
    const file = path ? this.app?.vault?.getAbstractFileByPath?.(path) : null;
    const content = file instanceof TFile ? await this.app.vault.cachedRead(file) : null;
    assertCurrent();
    if (path) record.entryPath = path;
    // Preserve edits and orphaned files, including those made before this
    // operation began. Only replace the exact old or projected generated text.
    const prior = this.records[key];
    const normalized = content?.replace(/\r\n/g, "\n");
    const known = content !== null && (normalized === buildEntryMarkdown(record) || prior && normalized === buildEntryMarkdown(prior));
    const pending = { version: 1, entryOutput: mode, outputFolder: this.outputFolder, record, expectedHash: known ? sha256(content) : null };
    this.runtime.pendingWrites ||= {};
    this.runtime.pendingWrites[key] = pending;
    return pending;
  }

  async recoverPendingWrites(options = {}) {
    // Cloud sync can deliver monthly exports after startup. Restore them before
    // replaying the journal, otherwise each single-day export loses its siblings.
    if (this.entryOutput === "monthly" && Object.keys(this.runtime.pendingWrites || {}).length) {
      await this.restoreMonthlyHistory({ automatic: true });
      const task = (this.analysisQueue || Promise.resolve()).then(async () => {
        const assertCurrent = this.analysisGuard();
        const months = new Map();
        for (const [key, pending] of Object.entries(this.runtime.pendingWrites || {})) {
          if (pending.entryOutput !== "monthly" || pending.outputFolder !== this.outputFolder) continue;
          if (options.background && Date.parse(this.runtime.pendingDates?.[key]?.retryAt) > Date.now()) continue;
          const month = pending.record.date.slice(0, 7);
          if (!months.has(month)) months.set(month, []);
          months.get(month).push({ key, record: pending.record });
        }
        if (months.size) await this.savePluginData();
        const completed = [];
        for (const [month, commits] of months) {
          assertCurrent();
          try {
            await this.writeMonthlyNote(month, { ...this.records, ...Object.fromEntries(commits.map(c => [c.key, c.record])) }, assertCurrent);
            assertCurrent();
            completed.push(...commits);
          } catch (error) {
            if (error.code === "analysis_cancelled") throw error;
            if (error.code === "monthly_export_edited") {
              // The computed results are durable in the journal. Publish them
              // to JSON while leaving the user's edited Markdown untouched.
              completed.push(...commits);
              this.runtime.monthlyExportConflicts ||= {};
              this.runtime.monthlyExportConflicts[this.monthlyPath(month)] = error.currentHash;
            } else {
              for (const { key, record } of commits) this.markDatePending(record.date, { recordKey: key }, "storage");
            }
          }
          // Let Obsidian paint and process input between monthly transactions.
          await new Promise(resolve => setTimeout(resolve, 0));
        }
        if (months.size) await this.savePluginData({ commits: completed });
      });
      this.analysisQueue = task.catch(() => {});
      await task;
      this.refreshRenderers();
      return;
    }
    for (const key of Object.keys(this.runtime.pendingWrites || {})) {
      if (this.unloaded) break;
      await this.analyzeDate(this.runtime.pendingWrites[key].record.date, { recoveryOnly: true, recordKey: key });
    }
  }

  registerSourceEvents() {
    if (this.unloaded) return;
    this.registerEvent(this.app.vault.on("create", (file) => this.handleSourceEvent(file)));
    this.registerEvent(this.app.vault.on("modify", (file) => this.handleSourceEvent(file)));
    this.registerEvent(this.app.vault.on("delete", (file) => this.handleSourceEvent(file)));
    this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
      if (this.unloaded || !this.settings.autoAnalyze || !(file instanceof TFile)) return;
      const affectedDates = new Set([
        this.getCreationDateForFile(file, oldPath),
        this.getCreationDateForFile(file)
      ].filter(Boolean));
      for (const date of affectedDates) this.scheduleDate(date);
    }));
  }

  get outputFolder() {
    const path = vaultPath(this.settings.outputFolder);
    if (path === ".obsidian" || path.startsWith(".obsidian/") || path === ".trash" || path.startsWith(".trash/")) throw new Error("Output must be outside configuration and trash.");
    return path;
  }

  get dashboardPath() {
    return `${this.outputFolder}/Mood History.md`;
  }

  get entriesFolder() {
    return `${this.outputFolder}/Entries`;
  }

  get entryOutput() {
    return ["daily", "monthly", "none"].includes(this.settings.entryOutput) ? this.settings.entryOutput : DEFAULT_SETTINGS.entryOutput;
  }

  monthlyPath(month) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error("Invalid export month.");
    return this.assertOutputPath(`${this.outputFolder}/Months/${month}.md`);
  }

  async restoreMonthlyHistory({ automatic = false } = {}) {
    const assertCurrent = this.analysisGuard();
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      assertCurrent();
      const folder = `${this.outputFolder}/Months/`;
      const restored = {};
      const identities = new Set(Object.values(this.records).map(record => this.historyIdentity(record)));
      let skippedMonths = 0;
      for (const file of this.app.vault.getMarkdownFiles()) {
        if (!file.path.startsWith(folder)) continue;
        const month = file.path.slice(folder.length).match(/^(\d{4}-(?:0[1-9]|1[0-2]))\.md$/)?.[1];
        if (!month) continue;
        let saved;
        try { saved = readMonthlyRecords(await this.app.vault.cachedRead(file), month); } catch { /* Try unreadable files again on a manual restore. */ }
        assertCurrent();
        if (!saved) { skippedMonths++; continue; }
        for (const [key, record] of Object.entries(this.validateRecords(saved))) {
          if (!record.date.startsWith(month + "-")) continue;
          if (automatic && this.runtime.historyResetAt &&
              !(Date.parse(record.analyzedAt) > Date.parse(this.runtime.historyResetAt))) continue;
          record.dateBasis ||= LEGACY_DATE_BASIS;
          const identity = this.historyIdentity(record);
          if (identities.has(identity)) continue;
          const prefix = HISTORY_KEY_PREFIXES.get(record.dateBasis);
          if (!prefix) continue;
          const target = this.records[key] || restored[key] ? `${prefix}:${record.date}` : key;
          if (this.records[target] || restored[target]) continue;
          if (record.entryPath) {
            try { record.entryPath = this.assertOutputPath(record.entryPath, true); } catch { delete record.entryPath; }
          }
          if (record.sourcePaths) record.sourcePaths = record.sourcePaths.filter(source => {
            try { return vaultPath(source) === source && /\.md$/i.test(source); } catch { return false; }
          });
          restored[target] = record;
          identities.add(identity);
        }
      }
      const count = Object.keys(restored).length;
      if (count) {
        await this.savePluginData({ restored });
        this.refreshRenderers();
      }
      return { count, skippedMonths };
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  historyIdentity(record) {
    return `${record.dateBasis || LEGACY_DATE_BASIS}:${record.date}`;
  }

  async restoreMonthlyHistoryWithNotice() {
    try {
      const { count, skippedMonths } = await this.restoreMonthlyHistory();
      const message = count ? `Restored ${count} saved mood records from monthly notes.` : "No missing records found in monthly notes.";
      new Notice(`Automatic Mood History: ${message}${skippedMonths ? ` Could not read recovery data in ${skippedMonths} monthly notes.` : ""}`);
    } catch (error) {
      if (!this.unloaded) new Notice(error.code === "analysis_cancelled"
        ? "Automatic Mood History: restore unavailable. Check storage and folder settings, then retry."
        : "Automatic Mood History: could not save restored history. Check vault storage, then retry.");
    }
  }

  async writeMonthlyNote(month, records = this.records, assertCurrent = this.analysisGuard()) {
    assertCurrent();
    const path = this.monthlyPath(month);
    const next = buildMonthlyMarkdown(month, records);
    const vault = this.app.vault;
    await this.ensureFolder(`${this.outputFolder}/Months`);
    assertCurrent();
    const file = vault.getAbstractFileByPath(path);
    if (file instanceof TFile) {
      const original = await vault.cachedRead(file);
      assertCurrent();
      const normalized = original.replace(/\r\n/g, "\n");
      if (normalized === next) {
        delete this.runtime.monthlyExportConflicts?.[path];
        return;
      }
      const saved = readMonthlyRecords(normalized, month);
      const conflict = () => {
        const error = new Error("Monthly note needs review. The original was preserved.");
        error.code = "monthly_export_edited";
        error.currentHash = sha256(normalized);
        return error;
      };
      if (!saved) throw conflict();
      const byIdentity = new Map(Object.values(records).filter(record => record.date.startsWith(month + "-"))
        .map(record => [this.historyIdentity(record), record]));
      for (const [key, record] of Object.entries(saved)) {
        if (!isObject(record) || !validDate(record.date) || record.date !== dateFromKey(key) ||
            !record.date.startsWith(month + "-") || !["complete", "insufficient"].includes(record.status)) throw conflict();
        const live = byIdentity.get(this.historyIdentity(record));
        if (!live) {
          const error = conflict();
          error.message = "Monthly export contains missing history. Restore history from monthly notes before refreshing.";
          throw error;
        }
        const savedTime = Date.parse(record.analyzedAt);
        if (Number.isFinite(savedTime) && !(Date.parse(live.analyzedAt) >= savedTime)) throw conflict();
      }
      // Compare with the embedded snapshot, which describes the file when it was generated.
      // The live records can legitimately have newer scores, source paths, or cache metadata.
      if (normalized !== buildMonthlyMarkdown(month, saved) &&
          normalized !== buildMonthlyMarkdown(month, saved, { originalScale: true })) {
        const folder = `${this.outputFolder}/Preserved monthly notes`;
        const backupPath = `${folder}/${month} (${sha256(original)}).md`;
        await this.ensureFolder(folder);
        assertCurrent();
        let backup = vault.getAbstractFileByPath(backupPath);
        if (!backup) backup = await vault.create(backupPath, original);
        if (!(backup instanceof TFile) || await vault.cachedRead(backup) !== original)
          throw new Error("Could not verify the preserved monthly note. The original was kept.");
        new Notice(`Automatic Mood History: saved the previous ${month} note in Preserved monthly notes.`);
      }
      assertCurrent();
      await vault.process(file, current => {
        assertCurrent();
        if (current !== original && current !== next) throw new Error("Monthly note changed during refresh. Retry the export.");
        return next;
      });
    } else {
      await this.app.vault.create(path, next);
    }
    this.runtime.monthlyExportHashes ||= {};
    this.runtime.monthlyExportHashes[path] = sha256(next);
    delete this.runtime.monthlyExportConflicts?.[path];
  }

  async exportMonthlyHistory({ reconcile = false } = {}) {
    const assertCurrent = this.analysisGuard();
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      assertCurrent();
      if (this.entryOutput !== "monthly") throw new Error("Select monthly Markdown output first.");
      if (Object.keys(this.runtime.pendingWrites || {}).length) {
        if (reconcile) return;
        throw new Error("Finish pending result recovery before exporting history.");
      }
      let completed = 0;
      const edited = [];
      const months = new Map();
      for (const [key, record] of Object.entries(this.records)) {
        const month = record.date.slice(0, 7);
        if (!months.has(month)) months.set(month, {});
        months.get(month)[key] = record;
      }
      for (const month of [...months.keys()].sort()) {
        try {
          await this.writeMonthlyNote(month, months.get(month), assertCurrent);
          completed++;
        } catch (error) {
          if (error.code !== "monthly_export_edited") throw error;
          const path = this.monthlyPath(month);
          (this.runtime.monthlyExportConflicts ||= {})[path] = error.currentHash;
          edited.push(month + " (" + error.message + ")");
        }
      }
      if (reconcile) return;
      await this.savePluginData();
      await this.ensureSupportFiles();
      this.refreshRenderers();
      const result = completed ? `Months up to date in ${this.settings.outputFolder}/Months: ${completed}.` : "No months exported.";
      if (edited.length) throw new Error(`${result} Monthly notes needing review: ${edited.join(", ")}.`);
      return completed ? result : "No saved history yet. Run Analyze changed notes now first.";
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  async exportDailyHistory() {
    const assertCurrent = this.analysisGuard();
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      assertCurrent();
      if (this.entryOutput !== "daily") throw new Error("Select daily Markdown output first.");
      if (Object.keys(this.runtime.pendingWrites || {}).length) throw new Error("Finish pending result recovery before exporting history.");
      for (const [key, record] of Object.entries(this.records)) {
        const pending = await this.prepareRecord(key, record, assertCurrent);
        await this.commitPreparedRecord(key, pending, assertCurrent);
      }
      await this.savePluginData();
      await this.ensureSupportFiles();
      this.refreshRenderers();
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  isIncludedSourcePath(path) {
    if (this.settingsValidationError || this.settingsSaveFailed) return false;
    const normalizedPath = String(path || "").replace(/\\/g, "/").replace(/^\/+/, "");
    let includes, excludes;
    try { ({ includes, excludes } = this.sourceScope()); } catch { return false; }
    return this.settings.folderScope === "all"
      ? !excludes.some((folder) => folderContainsPath(folder, normalizedPath))
      : includes.some((folder) => folderContainsPath(folder, normalizedPath));
  }

  sourceScope() {
    const cached = this.cachedSourceScope;
    if (cached && cached.includeInput === this.settings.includeFolders && cached.excludeInput === this.settings.excludeFolders && cached.outputInput === this.settings.outputFolder && cached.epoch === (this.analysisEpoch || 0)) return cached;
    return this.cachedSourceScope = { includeInput: this.settings.includeFolders, excludeInput: this.settings.excludeFolders, outputInput: this.settings.outputFolder, epoch: this.analysisEpoch || 0,
      includes: checkedFolderList(this.settings.includeFolders), excludes: checkedFolderList(this.settings.excludeFolders), outputFolder: this.outputFolder };
  }

  async updateFolderFilter(key, value) {
    if (key !== "includeFolders" && key !== "excludeFolders") return;
    return this.updateSetting(key, value);
  }

  async updateSetting(key, value) {
    try {
      if (key === "provider" && !PROVIDERS.has(value)) throw new Error("Choose a supported API provider.");
      if (key === "model" && !validModel(value)) throw new Error("Enter a valid model ID.");
      if (key === "entryOutput") {
        if (!["daily", "monthly", "none"].includes(value)) throw new Error("Choose a valid Markdown output mode.");
        if (Object.keys(this.runtime.pendingWrites || {}).length) throw new Error("Finish pending result recovery before changing Markdown output.");
      }
      if (key === "folderScope" && !["include", "all"].includes(value)) throw new Error("Choose a valid analysis scope.");
      if (key === "numericDateOrder" && !NUMERIC_DATE_ORDERS.includes(value)) throw new Error("Choose a valid numeric date order.");
      if (key === "defaultRange" && value !== null && !DASHBOARD_RANGE_DAYS.includes(value)) throw new Error("Choose a valid dashboard range.");
      if (Object.hasOwn(DASHBOARD_CHOICES, key) && !Object.hasOwn(DASHBOARD_CHOICES[key], value)) throw new Error("Choose a listed chart preference.");
      if (Object.hasOwn(ANALYSIS_LIMITS, key)) {
        const [min, max] = ANALYSIS_LIMITS[key];
        if (!Number.isInteger(value) || value < min || value > max) throw new Error("Enter a whole number from " + min + " to " + max + ".");
      }
      if (["includeFolders", "excludeFolders", "localFolders"].includes(key)) value = checkedFolderList(value);
      if (key === "outputFolder") value = vaultPath(value);
    } catch (error) {
      new Notice(`Automatic Mood History: ${error.message} The previous source scope is still active.`, 9000);
      return false;
    }
    const switching = key === "provider" && this.providerId !== value;
    if (switching) {
      this.settings.providerModels = { ...this.settings.providerModels, [this.providerId]: this.settings.model };
      this.settings.enableGroq = false;
      this.settings.model = this.settings.providerModels[value] || PROVIDERS.get(value).model;
      delete this.runtime.lastGroqSuccessAt;
      delete this.runtime.lastGroqModel;
      delete this.runtime.lastGroqFailureAt;
    }
    this.settings[key] = value;
    if (switching || ["enableGroq", "model"].includes(key)) this.clearGroqPause();
    if (switching || key === "enableGroq" && !value) {
      for (const [date, pending] of Object.entries(this.runtime.pendingDates || {})) {
        if (!["source", "storage"].includes(pending.kind)) delete this.runtime.pendingDates[date];
      }
    }
    try {
      checkedFolderList(this.settings.includeFolders); checkedFolderList(this.settings.excludeFolders); checkedFolderList(this.settings.localFolders); void this.outputFolder;
      this.settingsValidationError = "";
      await this.savePluginData();
      this.settingsSaveFailed = false;
      this.refreshRenderers();
      return true;
    } catch {
      this.settingsSaveFailed = true;
      this.analysisEpoch = (this.analysisEpoch || 0) + 1;
      new Notice("Automatic Mood History: settings could not be saved. Analysis is paused; save settings again or reload after restoring storage access. Disabled consent remains disabled.", 9000);
      this.refreshRenderers();
      return false;
    }
  }

  getCreationDateForFile(file, path = file?.path) {
    if (this.settingsValidationError || this.settingsSaveFailed || this.storageReadFailed) return null;
    if (!(file instanceof TFile) || file.extension.toLowerCase() !== "md") return null;
    const normalizedPath = String(path || "").replace(/\\/g, "/").replace(/^\/+/, "");
    let outputFolder;
    try { outputFolder = this.sourceScope().outputFolder; } catch { return null; }
    if ((outputFolder && (normalizedPath === outputFolder || normalizedPath.startsWith(`${outputFolder}/`))) ||
      normalizedPath === ".trash" || normalizedPath.startsWith(".trash/") ||
      !this.isIncludedSourcePath(normalizedPath)) return null;

    const name = normalizedPath.split("/").pop().replace(/\.md$/i, "");
    const detected = this.detectFilenameDate(name);
    if (detected.date) return detected.date;
    if (detected.ambiguous) return null;

    const timestamp = file.stat?.ctime;
    if (!Number.isFinite(timestamp) || timestamp <= 0) return null;
    const createdAt = new Date(timestamp);
    if (Number.isNaN(createdAt.valueOf())) return null;
    const year = createdAt.getFullYear();
    const month = String(createdAt.getMonth() + 1).padStart(2, "0");
    const day = String(createdAt.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  detectFilenameDate(name) {
    // Filename parsing is independent of note contents. Reuse it across scans,
    // dashboard renders and unchanged-note events, including undated names.
    const dailyFormat = this.app.internalPlugins?.getPluginById?.("daily-notes")?.instance?.options?.format;
    const key = JSON.stringify([name, dailyFormat, this.settings.numericDateOrder, typeof moment?.locale === "function" ? moment.locale() : ""]);
    this.filenameDateCache ||= new Map();
    if (this.filenameDateCache.has(key)) return this.filenameDateCache.get(key);
    const result = this.parseFilenameDate(name);
    if (this.filenameDateCache.size >= 20000) this.filenameDateCache.delete(this.filenameDateCache.keys().next().value);
    this.filenameDateCache.set(key, result);
    return result;
  }

  parseFilenameDate(name) {
    const dailyFormat = this.app.internalPlugins?.getPluginById?.("daily-notes")?.instance?.options?.format;
    const formats = [...new Set([dailyFormat, ...AUTO_DATE_FORMATS,
      "YYYY-M-D", "YYYY.M.D", "YYYY_M_D", "M-D-YYYY", "D-M-YYYY", "M.D.YYYY", "D.M.YYYY", "M_D_YYYY", "D_M_YYYY",
      "D MMM, YYYY", "D MMMM, YYYY", "Do MMM YYYY", "Do MMMM YYYY", "MMM Do, YYYY", "MMMM Do, YYYY", "MMM Do YYYY", "MMMM Do YYYY"
    ].filter(Boolean))];
    const order = this.settings.numericDateOrder;
    const parse = text => {
      const matches = new Set();
      const iso = (year, month, day) => `${year}-${String(Number(month)).padStart(2, "0")}-${String(Number(day)).padStart(2, "0")}`;
      const yearFirst = text.match(/^(\d{4})([-._])(\d{1,2})\2(\d{1,2})$/)
        || (order === "ymd" && text.match(/^(\d{2})([-._])(\d{1,2})\2(\d{1,2})$/));
      if (yearFirst) {
        const [year, , month, day] = yearFirst.slice(1);
        // Match Moment's default two-digit year window (1969–2068).
        const fullYear = year.length === 4 ? year : (Number(year) < 69 ? "20" : "19") + year;
        const date = iso(fullYear, month, day);
        if (validDate(date)) matches.add(date);
        return matches;
      }
      const numeric = text.match(/^(\d{1,2})([-._])(\d{1,2})\2(\d{4})$/);
      if (numeric) {
        const mdy = iso(numeric[4], numeric[1], numeric[3]);
        const dmy = iso(numeric[4], numeric[3], numeric[1]);
        for (const date of [mdy, dmy]) if (validDate(date)) matches.add(date);
        if (matches.size > 1 && ["mdy", "dmy"].includes(order)) return new Set([order === "mdy" ? mdy : dmy]);
        return matches;
      }
      if (typeof moment !== "function") return matches;
      for (const format of formats) {
        // Every built-in format requires a numeric year. Avoid dozens of
        // expensive failed parses for ordinary undated note titles. A user's
        // Daily Notes format can differ and must still be tried.
        if (format !== dailyFormat && !/\p{N}/u.test(text)) continue;
        const parsed = moment(text, format, true);
        if (parsed.isValid()) matches.add(parsed.format("YYYY-MM-DD"));
      }
      return matches;
    };
    const exact = parse(name);
    if (exact.size) return { date: exact.size === 1 ? [...exact][0] : null, ambiguous: exact.size > 1 };
    // Importers commonly add duplicate counters or a title to a dated name.
    // Extract complete tokens. Short years require the explicit year-first option.
    const candidates = new Set();
    const tokenName = name.replace(/_/g, " ");
    const tokenPatterns = [
      /(?:^|[^A-Za-z0-9])(\d{4}([-._])\d{1,2}\2\d{1,2})(?!\d)/g,
      /(?:^|[^A-Za-z0-9])(\d{1,2}([-._])\d{1,2}\2\d{4})(?!\d)/g,
      /(?:^|[^A-Za-z0-9])(\d{8})(?!\d)/g,
      /(?:^|[^A-Za-z0-9])(\d{1,2}(?:st|nd|rd|th)? [A-Za-z]+,? \d{4})(?!\d)/g,
      /(?:^|[^A-Za-z0-9])([A-Za-z]+ \d{1,2}(?:st|nd|rd|th)?,? \d{4})(?!\d)/g
    ];
    if (order === "ymd") tokenPatterns.push(/(?:^|[^A-Za-z0-9])(?<!\d{4}[-._])(\d{2}([-._])\d{1,2}\2\d{1,2})(?!\d)/g);
    for (const pattern of tokenPatterns) {
      for (const match of name.matchAll(pattern)) candidates.add(match[1]);
      for (const match of tokenName.matchAll(pattern)) candidates.add(match[1]);
    }
    const dates = new Set();
    for (const candidate of candidates) for (const date of parse(candidate)) dates.add(date);
    return { date: dates.size === 1 ? [...dates][0] : null, ambiguous: dates.size > 1 };
  }

  topicForFile(file) {
    const cache = this.app.metadataCache.getFileCache(file);
    const topic = cache?.frontmatter?.topic;
    return typeof topic === "string" ? topic.trim() : "";
  }

  buildDateIndex() {
    const index = new Map();
    const paths = new Map();
    for (const file of this.app.vault.getMarkdownFiles()) {
      const date = this.getCreationDateForFile(file);
      if (!date) continue;
      if (!index.has(date)) index.set(date, []);
      index.get(date).push(file);
      paths.set(file, file.path);
    }
    for (const files of index.values()) files.sort((a, b) => a.path.localeCompare(b.path));
    return { filesByDate: index, paths, assertCurrent: this.analysisGuard() };
  }

  getAllDates(index) {
    if (index) { index.assertCurrent(); return Array.from(index.filesByDate.keys()).sort(); }
    return Array.from(new Set(
      this.app.vault.getMarkdownFiles().map((file) => this.getCreationDateForFile(file)).filter(Boolean)
    )).sort();
  }

  filesForDate(date, index) {
    if (index) {
      index.assertCurrent();
      const files = index.filesByDate.get(date) || [];
      if (files.some(file => file.path !== index.paths.get(file) || this.app.vault.getAbstractFileByPath(file.path) !== file || this.getCreationDateForFile(file) !== date)) this.cancelAnalysis();
      return files;
    }
    return this.app.vault.getMarkdownFiles()
      .filter((file) => this.getCreationDateForFile(file) === date)
      .sort((a, b) => a.path.localeCompare(b.path));
  }

  async gatherDate(date, index) {
    return this.gatherFiles(date, this.filesForDate(date, index));
  }

  sourceRevision(date, index) {
    if (!this.app?.vault?.getMarkdownFiles) return null;
    const files = this.filesForDate(date, index);
    if (!files.length || files.some(file => !Number.isFinite(file.stat?.mtime) || !Number.isFinite(file.stat?.size))) return null;
    return sha256(JSON.stringify({ version: 1, pipeline: TEXT_PIPELINE_VERSION,
      settings: [this.settings.localFolders, this.settings.sampleLongNotes, this.settings.minimumCharacters, this.settings.maxCharactersPerDay, this.settings.enableGroq,
        this.settings.model, MORNING_PAGES_ANALYZER_VERSION, ...(this.providerId === "groq" ? [] : [this.providerId])],
      files: files.map(file => [file.path, file.stat.ctime, file.stat.mtime, file.stat.size, this.topicForFile(file)]) }));
  }

  async gatherLegacyDate(date, key = this.recordKey(date, true)) {
    const previous = this.records[key];
    const paths = Array.from(new Set(previous?.sourcePaths || []));
    if (!paths.length || previous.sourcePathsInvalid || previous.dateBasis !== LEGACY_DATE_BASIS) return null;
    const files = paths.map((path) => typeof path === "string" ? this.app.vault.getAbstractFileByPath(path) : null);
    // Never substitute unrelated creation-date notes or silently score a
    // partial set when a legacy record's original sources are unavailable.
    if (files.some((file) => !this.getCreationDateForFile(file))) return null;
    return this.gatherFiles(date, files.sort((a, b) => a.path.localeCompare(b.path)));
  }

  async gatherFiles(date, files) {
    const assertCurrent = this.analysisGuard();
    const sourceTexts = [];
    let hasComments = false;
    const topics = [];
    // Excluded notes must never be read or sent to a remote provider.
    const scopedFiles = files.filter((file) => this.getCreationDateForFile(file));
    const sourcePaths = scopedFiles.map((file) => file.path);
    const localRules = checkedFolderList(this.settings.localFolders);
    let localOnly = sourcePaths.some(path => localRules.some(folder => folderContainsPath(folder.toLowerCase(), path.toLowerCase())));
    const identities = scopedFiles.map(file => ({ file, ctime: file.stat?.ctime, mtime: file.stat?.mtime, size: file.stat?.size }));
    const assertSourcesCurrent = () => {
      assertCurrent();
      if (scopedFiles.some((file, index) => file.path !== sourcePaths[index] || !this.getCreationDateForFile(file) ||
        this.app.vault.getAbstractFileByPath && this.app.vault.getAbstractFileByPath(file.path) !== file ||
        ["ctime", "mtime", "size"].some(key => file.stat?.[key] !== identities[index][key]))) this.cancelAnalysis();
    };
    for (const file of scopedFiles) {
      assertSourcesCurrent();
      if (!this.getCreationDateForFile(file)) this.cancelAnalysis();
      let content;
      try { content = await this.app.vault.cachedRead(file); } catch {
        const error = new Error("A source note is not readable. Make cloud files available locally and check vault sync.");
        error.code = "source_read";
        throw error;
      }
      assertSourcesCurrent();
      hasComments ||= content.includes("%%") || content.includes("<!--");
      const properties = content.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
      if (properties && /^\s*["']?mood-local-only["']?\s*:\s*["']?(true|yes|on|1)\b/im.test(properties)) localOnly = true;
      if (textForAnalysis(content).length > 0) sourceTexts.push(content);
      const topic = this.topicForFile(file);
      if (topic) topics.push(topic);
    }
    const coverage = {};
    const analysisText = boundedSourceText(sourceTexts, this.settings.maxCharactersPerDay, coverage, this.settings.sampleLongNotes);
    const coverageLabel = analysisText.length + " / " + coverage.available + " characters after filtering and deduplication" +
      (coverage.sampled ? " · sampled" : analysisText.length < coverage.available ? " · truncated" : "");
    assertSourcesCurrent();
    return {
      date,
      sourcePaths,
      analysisText, localOnly, coverageLabel, hasComments,
      topic: Array.from(new Set(topics)).join(" / "),
      assertCurrent: assertSourcesCurrent,
      contentHash: sha256(JSON.stringify({ sourcePaths, analysisText }))
    };
  }

  analysisFingerprint(gathered, dateBasis, enableGroq = this.settings.enableGroq) {
    const insufficient = gathered.analysisText.length < this.settings.minimumCharacters;
    return sha256(JSON.stringify({ version: 1, sourceHash: gathered.contentHash, dateBasis,
      textPipeline: TEXT_PIPELINE_VERSION, minimumCharacters: this.settings.minimumCharacters,
      maxCharactersPerDay: this.settings.maxCharactersPerDay, analyzer: insufficient ? "none" : enableGroq ? this.providerId : MORNING_PAGES_ANALYZER_VERSION,
      model: enableGroq && !insufficient ? this.settings.model : null,
      prompt: enableGroq && !insufficient ? GROQ_PROMPT_VERSION : null,
      topic: enableGroq || insufficient ? null : gathered.topic || "" }));
  }

  cancelAnalysis() {
    const error = new Error("Analysis cancelled because its settings or source scope changed.");
    error.code = "analysis_cancelled";
    throw error;
  }

  analysisGuard(options = {}) {
    // Compare values, not array identity: settings can change while awaiting
    // source reads or provider replies. Never retry with stale consent/scope.
    const signature = () => JSON.stringify([
      this.settings.folderScope, this.settings.includeFolders, this.settings.excludeFolders, this.settings.localFolders, this.settings.sampleLongNotes,
      this.settings.outputFolder, this.settings.entryOutput, this.settings.numericDateOrder, this.settings.provider, this.settings.enableGroq, this.settings.model,
      this.settings.minimumCharacters, this.settings.maxCharactersPerDay,
      ...(options.background ? [this.settings.autoAnalyze, this.settings.analyzeOnStartup] : [])
    ]);
    const initial = signature();
    const epoch = this.analysisEpoch || 0;
    return () => {
      if (this.unloaded || this.storageReadFailed || this.settingsValidationError || this.settingsSaveFailed || (this.analysisEpoch || 0) !== epoch || signature() !== initial ||
        options.background && !this.settings.autoAnalyze && !(options.startup && this.settings.analyzeOnStartup)) this.cancelAnalysis();
    };
  }

  fallbackRecords() {
    return Object.values(this.records || {}).filter((record) => !record.localOnly && ["complete", "insufficient"].includes(record.status) && ["local-fallback", "morning-pages-fallback"].includes(record.analysisSource) && record.dateBasis !== HISTORICAL_DATE_BASIS);
  }

  legacyRecords() {
    return Object.values(this.records || {}).filter((record) => record.dateBasis === LEGACY_DATE_BASIS);
  }

  recordKey(date, legacySources = false) {
    const basis = legacySources ? LEGACY_DATE_BASIS : CURRENT_DATE_BASIS;
    for (const key of [date, `${legacySources ? "legacy" : "detected"}:${date}`]) {
      const record = this.records?.[key];
      if (record && (record.dateBasis || LEGACY_DATE_BASIS) === basis) return key;
    }
    return this.records?.[date] ? `${legacySources ? "legacy" : "detected"}:${date}` : date;
  }

  getAnalysisTargets(options = {}) {
    const targets = new Map();
    if (!options.onlyFallbacks) {
      for (const date of this.getAllDates(options.dateIndex)) {
        const recordKey = this.recordKey(date);
        targets.set(recordKey, { date, recordKey, legacySources: false });
      }
    }
    if (this.settings.enableGroq && this.apiKey()) {
      const recordsToRetry = options.onlyFallbacks ? this.fallbackRecords() : this.legacyRecords();
      for (const record of recordsToRetry) {
        // Retain the original legacy source set and date even if a current
        // creation-date group happens to use the same date key.
        const legacySources = record.dateBasis === LEGACY_DATE_BASIS;
        const recordKey = this.recordKey(record.date, legacySources);
        targets.set(recordKey, { date: record.date, recordKey, legacySources });
      }
    }
    return Array.from(targets.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  handleSourceEvent(file) {
    if (this.unloaded || !this.settings.autoAnalyze || !(file instanceof TFile)) return;
    const date = this.getCreationDateForFile(file);
    if (date) {
      // A delivered event wins even if a sync provider preserves file stats.
      const record = this.records[this.recordKey(date)];
      if (record) delete record.sourceRevision;
      this.scheduleDate(date);
    }
  }

  scheduleDate(date) {
    if (this.unloaded || !this.settings.autoAnalyze) return;
    const existing = this.debounceTimers.get(date);
    if (existing) window.clearTimeout(existing);
    const timer = window.setTimeout(async () => {
      this.debounceTimers.delete(date);
      if (this.unloaded || !this.settings.autoAnalyze) return;
      try {
        await this.analyzeDate(date, { force: false, forceGroq: false, background: true });
      } catch (error) {
        console.error("Automatic Mood History failed to analyze a changed note", error);
        new Notice(`Automatic Mood History could not analyze ${date}: ${error.message}`);
      }
    }, this.settings.debounceMilliseconds);
    this.debounceTimers.set(date, timer);
  }

  apiKey() {
    const value = globalThis.process?.env?.[this.provider.env];
    if (typeof value === "string" && value.trim()) return value.trim();
    // A fixed secret ID prevents synced settings from selecting unrelated secrets.
    try {
      const secret = this.app?.secretStorage?.getSecret(`automatic-mood-history-${this.providerId}`);
      return typeof secret === "string" ? secret.trim() : "";
    } catch { return ""; }
  }

  setGroqKey(value) {
    if (this.unloaded) return false;
    const storage = this.app?.secretStorage;
    if (typeof storage?.setSecret !== "function") {
      new Notice(`Automatic Mood History: update to Obsidian 1.11.4 or newer to save a ${this.provider.name} key on this device. Local analysis remains available.`, 9000);
      return false;
    }
    try {
      storage.setSecret(`automatic-mood-history-${this.providerId}`, value.trim());
    } catch {
      new Notice(`Automatic Mood History: Obsidian could not save the ${this.provider.name} key. The key was not added to plugin settings.`, 9000);
      return false;
    }
    this.analysisEpoch = (this.analysisEpoch || 0) + 1;
    this.clearGroqPause();
    this.runtime.apiKeyDetected = Boolean(this.apiKey());
    this.refreshRenderers();
    return true;
  }

  async requestGroq(payload) {
    const id = this.providerId;
    let response;
    try {
      response = await requestUrl(providerRequest(id, this.apiKey(), payload));
    } catch {
      // Network failures use connection backoff.
      const error = new Error(`${this.provider.name} could not be reached.`);
      error.code = "connection";
      throw error;
    }
    let json;
    try { json = response.json; } catch { json = null; }
    if (response.status < 200 || response.status >= 300) {
      // Error bodies can include generated note text or account identifiers.
      // Keep provider status and safe error codes, never the response body.
      const code = String(json?.error?.code || "").replace(/[^a-z0-9_-]/gi, "").slice(0, 80);
      const error = new Error(`${this.provider.name} HTTP ${response.status}${code ? ` (${code})` : ""}.`);
      error.status = response.status;
      error.code = code || "http_error";
      const headers = Object.fromEntries(Object.entries(response.headers || {}).map(([key, value]) => [key.toLowerCase(), value]));
      const retryAfter = headers["retry-after"];
      const seconds = Number(retryAfter);
      const delay = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(retryAfter) - Date.now();
      if (retryAfter && Number.isFinite(delay) && delay > 0) error.retryAfterMilliseconds = delay;
      throw error;
    }
    return providerResponse(id, json);
  }

  clearGroqPause() {
    this.groqBlockedUntil = 0;
    this.lastGroqError = "";
    this.runtime.lastGroqError = "";
    delete this.runtime.lastGroqIssue;
    delete this.runtime.nextGroqRetryAt;
  }

  recordGroqSuccess() {
    this.clearGroqPause();
    this.runtime.lastGroqSuccessAt = new Date().toISOString();
    this.runtime.lastGroqModel = this.settings.model;
  }

  recordGroqFailure(error) {
    const status = error.status;
    let kind = "connection";
    let message = `${this.provider.name} could not be reached.`;
    let delay = 60 * 1000;
    if (error.code === "missing_key") {
      kind = "configuration";
      message = `No ${this.provider.name} API key is available. Add a key in Automatic Mood History settings.`;
      delay = 5 * 60 * 1000;
    } else if (status === 401 || status === 403) {
      kind = "authentication";
      message = `${this.provider.name} rejected the API key or access (HTTP ${status}).`;
      delay = 5 * 60 * 1000;
    } else if (status === 429) {
      kind = "rate-limit";
      const retryDelay = error.retryAfterMilliseconds;
      if (retryDelay > 0 && Number.isFinite(new Date(Date.now() + retryDelay).getTime())) delay = retryDelay;
      message = `${this.provider.name} reached its rate limit (HTTP 429). Retry after the pause.`;
    } else if (status === 400 || status === 404 || status === 413) {
      kind = "request";
      message = `${this.provider.name} rejected this model or request (HTTP ${status}). Check the selected model.`;
      delay = 5 * 60 * 1000;
    } else if (status === 422) {
      kind = "output";
      message = `${this.provider.name} returned incomplete or invalid analysis.`;
    } else if (status >= 500) {
      kind = "service";
      message = `${this.provider.name} returned a service error (HTTP ${status}).`;
    }
    const retryAt = new Date(Date.now() + delay).toISOString();
    const issue = { kind, message, retryAt, provider: this.providerId };
    // Invalid output or a date-specific oversized request must not block other dates.
    this.groqBlockedUntil = ["output", "request"].includes(kind) && status !== 404 ? 0 : Date.parse(retryAt);
    this.lastGroqError = message;
    this.runtime.lastGroqError = message;
    this.runtime.lastGroqIssue = issue;
    if (this.groqBlockedUntil) this.runtime.nextGroqRetryAt = retryAt;
    else delete this.runtime.nextGroqRetryAt;
    this.runtime.lastGroqFailureAt = new Date().toISOString();
    return issue;
  }

  parseGroqAnalysis(response) {
    const choice = response?.choices?.[0];
    if (choice?.finish_reason === "length") {
      const error = new Error(`${this.provider.name} reached the completion limit before finishing the analysis.`);
      error.code = "completion_limit";
      throw error;
    }
    const raw = choice?.message?.content;
    if (typeof raw !== "string" || !raw.trim()) throw new Error(`${this.provider.name} returned no analysis content.`);
    if (raw.length > 100000) throw new Error(`${this.provider.name} returned an oversized analysis response.`);
    // Do not accept JSON in a reasoning section as a final answer.
    const finalText = raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
    const start = finalText.indexOf("{");
    const end = finalText.lastIndexOf("}");
    if (start < 0 || end <= start) throw new Error(`${this.provider.name} returned no JSON object.`);
    let parsed;
    try { parsed = JSON.parse(finalText.slice(start, end + 1)); } catch {
      throw new Error(`${this.provider.name} returned malformed JSON.`);
    }
    if (!parsed || Array.isArray(parsed) || ANALYSIS_SCHEMA.required.some((key) => !Object.hasOwn(parsed, key))) {
      throw new Error(`${this.provider.name} omitted required analysis fields.`);
    }
    // An explicit abstention has no scores or valence to validate. Keep
    // only the final narratives and construct the canonical unscored record.
    if (typeof parsed.summary === "string" && parsed.summary.trim() &&
        typeof parsed.confidenceReason === "string" && parsed.confidenceReason.trim()) {
      const narrative = { summary: parsed.summary.trim(), confidenceReason: parsed.confidenceReason.trim() };
      if (hasNoEmotionalEvidence(narrative)) return exemptUnscorableAssessment(narrative);
    }
    for (const key of SCORE_FIELDS) {
      if (!Number.isInteger(parsed[key]) || parsed[key] < 1 || parsed[key] > SCORE_MAX) throw new Error(`${this.provider.name} returned an invalid score.`);
    }
    if (!Array.isArray(parsed.emotions) || !parsed.emotions.length ||
      parsed.emotions.length > 6 || parsed.emotions.some((value) => typeof value !== "string" || !/^[\p{L}][\p{L}\p{M} -]{0,47}$/u.test(value.trim())) ||
      !Array.isArray(parsed.drivers) || !parsed.drivers.length || parsed.drivers.length > 4 || parsed.drivers.some((value) => typeof value !== "string" || !value.trim()) ||
      typeof parsed.summary !== "string" || !parsed.summary.trim() ||
      typeof parsed.confidenceReason !== "string" || !parsed.confidenceReason.trim() ||
      !ANALYSIS_SCHEMA.properties.valence.enum.includes(parsed.valence) ||
      !ANALYSIS_SCHEMA.properties.confidence.enum.includes(parsed.confidence)) {
      throw new Error(`${this.provider.name} returned invalid analysis fields.`);
    }
    return exemptUnscorableAssessment(validateAnalysis(parsed));
  }

  groqPrompt(date, text) {
    return [
      `Entry date: ${date}`,
      "Analyze the emotional state expressed across the Markdown notes assigned to this date.",
      "Distinguish the author's emotions from emotions attributed to other people, quoted material, abstract analysis, hypotheticals, and negated feelings.",
      `Use the GoEmotions taxonomy as the preferred vocabulary for the author's evidenced emotions: ${GOEMOTIONS_LABELS.join(", ")}.`,
      "This taxonomy is a vocabulary guide, not a separate classifier. Analyze the entire context; do not assign feelings based on keywords or a topic's emotional connotations.",
      "Use neutral only for an evidenced neutral state. If no personal emotional evidence is assessable, explicitly state 'No assessable emotional evidence' in the summary or confidence reason.",
      "Do not diagnose mental illness. Score only evidence present in the writing.",
      "If no assessable emotional content exists, say so explicitly in the summary or confidence reason; these dates are exempt from scoring.",
      "Use the full 1–10 integer scale for each metric. Mood: 1–2 strongly negative, 3–4 negative, 5–6 mixed or neutral, 7–8 positive, 9–10 strongly positive.",
      "Energy: 1 depleted/inert through 10 highly activated. Negative agitation may have high intensity but is not automatically high healthy energy.",
      "Connection: 1 isolated/unseen through 10 deeply connected/supported.",
      "Intensity: 1 emotionally muted through 10 extremely forceful or emotionally charged.",
      "Keep the summary under 60 words and each driver under 24 words.",
      "",
      text
    ].join("\n");
  }

  async analyzeWithGroq(date, text, options = {}) {
    const request = (payload) => {
      if (this.unloaded || !this.settings.enableGroq) this.cancelAnalysis();
      options.assertCurrent?.();
      return this.requestGroq(payload);
    };
    if (!this.apiKey()) {
      const error = new Error(`No ${this.provider.name} API key is available. Add a key in Automatic Mood History settings.`);
      error.code = "missing_key";
      throw error;
    }
    if (!options.forceGroq && Date.now() < this.groqBlockedUntil) throw new Error(this.lastGroqError || `${this.provider.name} retry is temporarily paused.`);

    const schemaInstruction = `Return one JSON object matching this schema exactly: ${JSON.stringify(ANALYSIS_SCHEMA)}. Use distinct emotions. Output raw JSON only, with no Markdown fence, preface, or explanation.`;
    const base = {
      model: this.settings.model,
      messages: [
        {
          role: "system",
          content: `You are a precise journal sentiment analyst. Never infer a diagnosis. ${schemaInstruction}`
        },
        { role: "user", content: this.groqPrompt(date, text) }
      ],
      max_completion_tokens: 4096
    };
    if (this.providerId === "groq") base.temperature = 0.1;
    if (this.providerId === "groq" && /^openai\/gpt-oss-(20b|120b)$/.test(this.settings.model)) {
      base.reasoning_effort = "low";
      base.include_reasoning = false;
    }
    const attempts = [
      {
        name: "strict structured output",
        payload: {
          ...base,
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "daily_mood_analysis",
              strict: true,
              schema: ANALYSIS_SCHEMA
            }
          }
        }
      },
      {
        name: "JSON object mode",
        payload: {
          ...base,
          response_format: { type: "json_object" }
        }
      },
      {
        name: "plain JSON fallback",
        payload: {
          ...base,
        }
      }
    ];

    const failures = [];
    let lastFailure;
    let retriedCompletionLimit = false;
    for (const attempt of attempts) {
      const format = attempt.payload.response_format?.type;
      if (this.providerId === "deepseek" && format === "json_schema") continue;
      if (this.providerId === "anthropic" && format === "json_object") continue;
      try {
        try {
          return this.parseGroqAnalysis(await request(attempt.payload));
        } catch (error) {
          if (error.code !== "completion_limit" || retriedCompletionLimit) throw error;
          retriedCompletionLimit = true;
          return this.parseGroqAnalysis(await request({ ...attempt.payload, max_completion_tokens: 8192 }));
        }
      } catch (error) {
        if (error.code === "analysis_cancelled") throw error;
        lastFailure = error;
        failures.push({ mode: attempt.name, status: error.status || 422, code: error.code || "invalid_output" });
        if (error.code === "connection" || error.status && ![400, 422].includes(error.status)) throw error;
      }
    }
    const error = new Error(`${this.provider.name} could not produce a complete valid analysis after structured-output retries.`);
    error.status = lastFailure?.status === 400 && lastFailure.code !== "json_validate_failed" ? 400 : 422;
    error.code = lastFailure?.code || "invalid_output";
    error.attempts = failures;
    throw error;
  }

  async analyzeDate(date, options = {}) {
    options = { ...options, recordKey: options.recordKey || this.recordKey(date, options.legacySources) };
    const assertQueuedCurrent = options.assertCurrent || this.analysisGuard(options);
    // Serialize scans, active-note commands, and debounced note events.
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      const pending = this.runtime?.pendingDates?.[options.recordKey];
      const waiting = options.background && pending && Date.parse(pending.retryAt) > Date.now();
      const providerPending = pending && !["source", "storage"].includes(pending.kind);
      const providerDeferred = options.deferProvider || waiting && providerPending && this.settings.enableGroq;
      if (waiting && !providerPending) {
        if (options.runStats) options.runStats.pending += 1;
        return false;
      }
      try { assertQueuedCurrent(); return await this.analyzeDateNow(date, { ...options, providerDeferred }); } catch (error) {
        if (this.unloaded || error.code === "analysis_cancelled") {
          if (options.runStats) options.runStats.cancelled += 1;
          return false;
        }
        this.markDatePending(date, options, error.code === "source_read" ? "source" : "storage");
        if (options.runStats) { options.runStats.failures += 1; options.runStats.pending += 1; }
        try { await this.savePluginData(); } catch { /* Keep in memory until storage recovers. */ }
        this.refreshRenderers();
        return false;
      }
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  markDatePending(date, options = {}, kind = "output") {
    this.runtime ||= {};
    this.runtime.pendingDates ||= {};
    const key = options.recordKey || this.recordKey(date, options.legacySources);
    const attempts = Math.min(10, (this.runtime.pendingDates[key]?.attempts || 0) + 1);
    const retryAt = new Date(Math.max(Date.now() + Math.min(3600000, 60000 * 2 ** (attempts - 1)), this.groqBlockedUntil || 0)).toISOString();
    this.runtime.pendingDates[key] = { kind, attempts, retryAt, legacySources: Boolean(options.legacySources) };
  }

  async clearDatePending(date) {
    if (this.runtime?.pendingDates?.[date]) {
      delete this.runtime.pendingDates[date];
      await this.savePluginData();
    }
  }

  async runAutomaticRecovery() {
    if (this.unloaded || !this.settings.autoAnalyze || this.activeScan || this.checkingGroq || this.automaticRecoveryRunning) return;
    this.automaticRecoveryRunning = true;
    try {
      if (Object.entries(this.runtime.pendingWrites || {}).some(([key]) => !this.runtime.pendingDates?.[key] || Date.parse(this.runtime.pendingDates[key].retryAt) <= Date.now())) await this.recoverPendingWrites({ background: true });
      // Periodic reconciliation catches edits made while closed, missed events, and sync recovery.
      if (!this.lastAutomaticReconcileAt || Date.now() - this.lastAutomaticReconcileAt >= 300000) {
        this.lastAutomaticReconcileAt = Date.now();
        await this.analyzeAll({ background: true, silent: true });
      } else {
        let retries = 0;
        for (const [key, pending] of Object.entries(this.runtime.pendingDates || {})) {
          if (this.unloaded || !this.settings.autoAnalyze) break;
          if (Date.parse(pending.retryAt) <= Date.now() && !this.runtime.pendingWrites?.[key]) {
            await this.analyzeDate(dateFromKey(key), { background: true, legacySources: pending.legacySources, recordKey: key });
            if (++retries >= 5) break;
          }
        }
      }
    } catch { /* Retain pending work; next scheduled pass can recover storage/network errors. */ }
    finally { this.automaticRecoveryRunning = false; }
  }

  async analyzeDateNow(date, options = {}) {
    const assertCurrent = this.analysisGuard(options);
    assertCurrent();
    let key = options.recordKey || this.recordKey(date, options.legacySources);
    const prepared = this.runtime.pendingWrites?.[key];
    if (prepared) {
      await this.commitPreparedRecord(key, prepared, assertCurrent);
      this.refreshRenderers();
      return true;
    }
    if (options.recoveryOnly) return false;
    // A stale persisted queue or caller must not overwrite historical records.
    if (this.records[key]?.dateBasis === HISTORICAL_DATE_BASIS || key.startsWith("created:")) key = this.recordKey(date, options.legacySources);
    const previous = this.records[key];
    const sourceRevision = !options.legacySources ? this.sourceRevision(date, options.dateIndex) : null;
    const revisionAge = Date.now() - Date.parse(previous?.sourceRevisionCheckedAt);
    if (!options.force && !options.forceGroq && !options.onlyFallbacks && !this.runtime.pendingDates?.[key] &&
      sourceRevision && previous?.sourceRevision === sourceRevision &&
      revisionAge >= 0 && revisionAge < 86400000) {
      await this.clearDatePending(key);
      return false;
    }
    const recovering = Boolean(options.onlyFallbacks || options.legacySources);
    const dateBasis = options.legacySources ? LEGACY_DATE_BASIS : CURRENT_DATE_BASIS;
    const skipRecovery = (pending = false) => {
      if (options.runStats) {
        options.runStats.skipped += 1;
        if (pending) options.runStats.pending += 1;
      }
      return false;
    };
    if (recovering && (!this.settings.enableGroq || !this.apiKey() || options.providerDeferred || !options.forceGroq && Date.now() < this.groqBlockedUntil)) {
      const needsGroq = options.force || !previous || previous.status === "complete" && !PROVIDERS.has(previous.analysisSource);
      return skipRecovery(Boolean(this.settings.enableGroq && needsGroq && (!this.apiKey() || options.providerDeferred || !options.forceGroq && Date.now() < this.groqBlockedUntil)));
    }
    const gathered = options.legacySources ? await this.gatherLegacyDate(date, key) : await this.gatherDate(date, options.dateIndex);
    assertCurrent();
    const assertGatheredCurrent = () => { assertCurrent(); gathered?.assertCurrent?.(); };
    // A deleted/moved/excluded last source is not an empty source note.
    // Preserve history, matching scans which no longer discover this date.
    if (gathered && !gathered.sourcePaths.length) {
      await this.clearDatePending(key);
      return skipRecovery();
    }
    if (!gathered || recovering && gathered.analysisText.length < this.settings.minimumCharacters) {
      return skipRecovery(Boolean(recovering && this.settings.enableGroq && previous?.status === "complete" && !PROVIDERS.has(previous.analysisSource)));
    }
    if (recovering && gathered.localOnly) {
      await this.clearDatePending(key);
      return skipRecovery();
    }
    // An upgraded comment filter can change an otherwise unchanged day's hash.
    // Require a manual scan before replacing these historical cloud results.
    if (options.background && previous && !previous.textPipeline && gathered.hasComments &&
        previous.contentHash !== gathered.contentHash && !gathered.localOnly && this.settings.enableGroq) {
      if (!this.commentNotice) {
        this.commentNotice = true;
        new Notice("Some older days contain comments. Preview the filtered text, then run Analyze changed to refresh them.", 10000);
      }
      return skipRecovery();
    }
    const fingerprint = this.analysisFingerprint(gathered, dateBasis, this.settings.enableGroq && !gathered.localOnly);
    // Changing the default analyzer or disabling cloud analysis must not silently
    // replace an unchanged, previously saved score. Re-evaluate the current
    // local analyzer (and too-short inputs) when its settings change.
    const localSemanticsChanged = previous?.analysisFingerprint && previous.analysisFingerprint !== fingerprint && (
      previous.analysisSource === "none" ||
      !this.settings.enableGroq && previous.scoreScale === SCORE_MAX && previous.analysisSource === "morning-pages-fallback" &&
      previous.analysisFingerprint !== this.analysisFingerprint(gathered, dateBasis, true));
    const retryNonGroqResult = !gathered.localOnly && (options.force || options.forceGroq || options.onlyFallbacks || this.runtime.pendingDates?.[key]) && this.settings.enableGroq && (previous?.status === "complete" || previous?.analysisSource === "morning-pages-fallback") && !PROVIDERS.has(previous?.analysisSource) &&
      (dateBasis === LEGACY_DATE_BASIS || ["local", "local-fallback", "morning-pages-fallback"].includes(previous?.analysisSource)) &&
      !options.providerDeferred && (options.forceGroq || Date.now() >= this.groqBlockedUntil);
    if (!options.force && !retryNonGroqResult && !localSemanticsChanged && previous?.contentHash === gathered.contentHash) {
      if (previous.dateBasis === dateBasis) {
        if (sourceRevision) {
          previous.sourceRevision = sourceRevision;
          previous.sourceRevisionCheckedAt = new Date().toISOString();
        }
        if (!options.providerDeferred) await this.clearDatePending(key);
        return false;
      }
      const promoted = { ...previous, dateBasis };
      const pending = await this.prepareRecord(key, promoted, assertGatheredCurrent);
      await this.commitPreparedRecord(key, pending, assertGatheredCurrent);
      this.refreshRenderers();
      return true;
    }

    let record;
    if (gathered.analysisText.length < this.settings.minimumCharacters) {
      record = {
        date,
        status: "insufficient",
        analysisSource: "none",
        model: "none",
        moodScore: null,
        energyScore: null,
        connectionScore: null,
        intensityScore: null,
        valence: "unknown",
        emotions: [],
        summary: "Not enough written text to infer a mood reliably.",
        drivers: [],
        confidence: "none",
        confidenceReason: "Notes assigned to this date were empty or contained only non-text material."
      };
    } else {
      let analysis;
      let analysisSource;
      let model;
      let providerIssue;
      const canTryGroq = !gathered.localOnly && this.settings.enableGroq && !options.providerDeferred && (options.forceGroq || Date.now() >= this.groqBlockedUntil);
      if (canTryGroq) {
        try {
          analysis = await this.analyzeWithGroq(date, gathered.analysisText, { ...options, assertCurrent: assertGatheredCurrent });
          assertGatheredCurrent();
          analysisSource = this.providerId;
          model = this.settings.model;
          this.recordGroqSuccess();
        } catch (error) {
          if (error.code === "analysis_cancelled") throw error;
          assertGatheredCurrent();
          const issue = this.recordGroqFailure(error);
          this.markDatePending(date, options, issue.kind);
          if (options.runStats) {
            options.runStats.failures += 1;
            options.runStats.pending += 1;
          }
          // Provider failure is not new evidence. Preserve any unchanged saved
          // score, including older local engines, on automatic and manual retries.
          if (recovering || previous?.status === "complete" && previous.contentHash === gathered.contentHash) {
            await this.savePluginData();
            this.refreshRenderers();
            return false;
          }
          providerIssue = issue;
        }
      }
      if (!analysis) {
        if (!gathered.localOnly && this.settings.enableGroq && !providerIssue) {
          providerIssue = this.runtime.lastGroqIssue || { kind: "paused", provider: this.providerId, message: `${this.provider.name} retry is temporarily paused.` };
          if (!this.runtime.pendingDates?.[key]) this.markDatePending(date, options, "paused");
          if (options.runStats) options.runStats.pending += 1;
        }
        analysis = morningPagesSentiment(gathered.analysisText, gathered.topic);
        analysisSource = "morning-pages-fallback";
        model = MORNING_PAGES_ANALYZER_VERSION;
      }
      record = exemptUnscorableAssessment({
        date,
        status: "complete",
        analysisSource,
        model,
        ...analysis,
        ...(providerIssue ? { providerIssue } : {})
      });
    }

    Object.assign(record, {
      scoreScale: SCORE_MAX,
      dateBasis,
      recordIdentity: `v2:${dateBasis}:${date}`,
      analysisFingerprint: fingerprint,
      ...(sourceRevision ? { sourceRevision } : {}),
      ...(sourceRevision ? { sourceRevisionCheckedAt: new Date().toISOString() } : {}),
      contentHash: gathered.contentHash,
      sourcePaths: gathered.sourcePaths,
      textPipeline: TEXT_PIPELINE_VERSION,
      coverageLabel: gathered.coverageLabel,
      localOnly: Boolean(gathered.localOnly),
      analyzedAt: new Date().toISOString(),
      ...(previous?.entryPath ? { entryPath: previous.entryPath } : {})
    });
    assertGatheredCurrent();
    const pending = await this.prepareRecord(key, record, assertGatheredCurrent);
    await this.commitPreparedRecord(key, pending, assertGatheredCurrent);
    this.refreshRenderers();
    if (options.runStats) {
      options.runStats[record.status === "insufficient" ? "insufficient" : PROVIDERS.has(record.analysisSource) ? "groq" : record.analysisSource === "local" ? "local" : "fallback"] += 1;
    }
    return true;
  }

  async analyzeAll(options = {}) {
    if (this.unloaded) return;
    if (this.checkingGroq) {
      new Notice(`Automatic Mood History: wait for the ${this.provider.name} connection check to finish.`);
      return;
    }
    if (this.activeScan) {
      new Notice("Automatic Mood History: an analysis is already running.");
      return this.activeScan;
    }
    const task = this.analyzeAllNow(options);
    this.activeScan = task;
    this.refreshRenderers();
    try { return await task; } finally {
      this.activeScan = null;
      this.refreshRenderers();
    }
  }

  async analyzeAllNow(options) {
    if (options.resetHistory) {
      const assertCurrent = this.analysisGuard();
      const reset = (this.analysisQueue || Promise.resolve()).then(async () => {
        assertCurrent();
        await this.savePluginData({ resetAt: new Date().toISOString() });
        this.refreshRenderers();
      });
      this.analysisQueue = reset.catch(() => {});
      await reset;
      assertCurrent();
    }
    if (Object.keys(this.runtime.pendingWrites || {}).length) await this.recoverPendingWrites(options);
    if (options.background) this.lastAutomaticReconcileAt = Date.now();
    // An explicit retry bypasses an old pause once. A new rate limit pauses
    // the remaining dates in the same run instead of hammering the provider.
    if (options.forceGroq) this.clearGroqPause();
    const assertCurrent = this.analysisGuard(options);
    const runStats = { groq: 0, local: 0, fallback: 0, insufficient: 0, failures: 0, pending: 0, skipped: 0, cancelled: 0 };
    const dateIndex = this.app?.vault?.getMarkdownFiles ? this.buildDateIndex() : undefined;
    const dateOptions = { ...options, forceGroq: false, runStats, assertCurrent, dateIndex };
    const targets = this.getAnalysisTargets({ ...options, dateIndex });
    if (!options.silent && targets.length) new Notice(`Automatic Mood History: checking ${targets.length} history groups (${targets.filter((target) => target.legacySources).length} saved legacy sources)…`);
    let changed = 0;
    let providerRetries = 0;
    for (const [index, target] of targets.entries()) {
      try { assertCurrent(); } catch { runStats.cancelled += targets.length - index; break; }
      if (this.runtime.pendingWrites?.[target.recordKey]) { runStats.pending++; continue; }
      const pending = this.runtime.pendingDates?.[target.recordKey];
      const isProviderRetry = pending && !["source", "storage"].includes(pending.kind) && Date.parse(pending.retryAt) <= Date.now();
      const deferProvider = options.background && isProviderRetry && providerRetries >= 5;
      if (isProviderRetry && !deferProvider) providerRetries++;
      if (await this.analyzeDate(target.date, { ...dateOptions, deferProvider, legacySources: target.legacySources, recordKey: target.recordKey })) changed += 1;
      if (index % 20 === 19) await new Promise(resolve => setTimeout(resolve, 0));
    }
    try {
      assertCurrent();
      if (this.entryOutput === "monthly") await this.exportMonthlyHistory({ reconcile: true });
      assertCurrent();
      await this.ensureSupportFiles();
      assertCurrent();
      await this.savePluginData();
    } catch (error) { if (error.code !== "analysis_cancelled") throw error; }
    const suffix = runStats.pending ? ` ${runStats.pending} groups await recovery; available fallback scores are shown on the dashboard.` : runStats.groq ? ` ${runStats.groq} used ${this.provider.name}.` : "";
    const pendingFallbacks = this.fallbackRecords().length;
    const pending = this.settings.enableGroq && pendingFallbacks ? ` ${pendingFallbacks} saved fallback entries still await a successful ${this.provider.name} result.` : "";
    if (!options.silent && !this.unloaded && !targets.length && !options.onlyFallbacks &&
        !this.settingsValidationError && !this.settingsSaveFailed && !this.storageReadFailed) {
      const message = this.settings.folderScope === "include" && !this.settings.includeFolders?.length
        ? "Add a folder under Settings → Automatic Mood History → Include folders to start analysis."
        : "No eligible notes were found. Check Analysis scope in Settings.";
      new Notice("Automatic Mood History: " + message, 9000);
    } else if (!options.silent && !this.unloaded) new Notice(`Automatic Mood History: ${changed} history groups updated.${runStats.cancelled ? ` ${runStats.cancelled} groups cancelled; run again with your current settings.` : ""}${suffix}${pending}`, 9000);
    return { updated: changed, ...runStats, pendingFallbacks };
  }

  async checkGroqConnection() {
    if (this.unloaded) return false;
    if (!this.settings.enableGroq || !this.apiKey()) {
      new Notice(`Automatic Mood History: enable ${this.provider.name} analysis and add a ${this.provider.name} API key before checking the connection.`);
      return false;
    }
    if (this.activeScan || this.checkingGroq) {
      new Notice("Automatic Mood History: wait for the current analysis or connection check to finish.");
      return false;
    }
    this.checkingGroq = true;
    const assertCurrent = this.analysisGuard();
    const initialPause = this.groqBlockedUntil;
    this.refreshRenderers();
    new Notice(`Automatic Mood History: checking ${this.provider.name} with sample text…`);
    const task = (this.analysisQueue || Promise.resolve()).then(async () => {
      try {
      assertCurrent();
      if (this.groqBlockedUntil !== initialPause && Date.now() < this.groqBlockedUntil) this.cancelAnalysis();
      await this.analyzeWithGroq("2030-03-14", "This is a fictional connection-check sample. The writer feels calm, hopeful, and supported after a friendly conversation.", { forceGroq: true, assertCurrent });
      assertCurrent();
      this.recordGroqSuccess();
      new Notice(`Automatic Mood History: ${this.provider.name} connection works. No vault notes were sent.`);
      return true;
    } catch (error) {
      if (this.unloaded || error.code === "analysis_cancelled") return false;
      try { assertCurrent(); } catch { return false; }
      const issue = this.recordGroqFailure(error);
      new Notice(`Automatic Mood History: connection check failed. ${issue.message}`, 9000);
      return false;
    } finally {
      this.checkingGroq = false;
      if (!this.unloaded) {
        try { assertCurrent(); await this.savePluginData(); } catch { /* Cancellation/storage cannot keep the provider queue stuck. */ }
      }
      this.refreshRenderers();
    }
    });
    this.analysisQueue = task.catch(() => {});
    return task;
  }

  async retryAllWithGroq() {
    if (!this.settings.enableGroq || !this.apiKey()) {
      new Notice(`Automatic Mood History: enable ${this.provider.name} analysis and add a ${this.provider.name} API key before reanalyzing history.`);
      return;
    }
    await this.analyzeAll({ force: true, forceGroq: true });
  }

  async recoverFallbacksWithGroq() {
    if (!this.settings.enableGroq || !this.apiKey()) {
      new Notice(`Automatic Mood History: enable ${this.provider.name} analysis and add a ${this.provider.name} API key in settings before retrying fallbacks.`);
      return;
    }
    return this.analyzeAll({ onlyFallbacks: true, forceGroq: true });
  }

  groqStatus() {
    if (this.settingsValidationError || this.settingsSaveFailed || this.storageReadFailed) return { kind: "warning", text: this.settingsValidationError || "Analysis paused: restore plugin storage and save settings or reload." };
    const conflictCount = Object.keys(this.runtime.monthlyExportConflicts || {}).length;
    if (conflictCount) return { kind: "warning", text: `${conflictCount} monthly export(s) need review. Check for newer or unreadable recovery data before refreshing from saved history.` };
    const pendingCount = Object.keys(this.runtime.pendingDates || {}).length;
    if (pendingCount) return { kind: "warning", text: `${pendingCount} date groups await recovery. Available Morning Pages fallback scores are shown. ${this.settings.autoAnalyze ? "Automatic recovery is enabled with retry backoff." : "Automatic analysis is off; use Analyze changed to retry."} ${Object.values(this.runtime.pendingDates).some(p => p.kind === "source") ? "Some source notes are unreadable; make cloud files available locally and check vault sync." : ""}` };
    if (!this.settings.enableGroq) return { kind: "local", text: `MORNING PAGES FALLBACK · ${this.provider.name} is disabled. Analysis stays on this device.` };
    if (!this.apiKey()) return { kind: "warning", text: `${this.provider.name.toUpperCase()} KEY MISSING · Add a ${this.provider.name} API key in Automatic Mood History settings (Obsidian 1.11.4+), or set ${this.provider.env} on desktop.` };
    if (this.checkingGroq) return { kind: "ready", text: `CHECKING ${this.provider.name.toUpperCase()} · Sending fictional sample text.` };
    if (this.activeScan) return { kind: "ready", text: "ANALYZING · Notes are grouped by detected filename date or creation date." };
    const issue = this.runtime.lastGroqIssue;
    if (issue) {
      const remaining = Math.max(0, Math.ceil((this.groqBlockedUntil - Date.now()) / 1000));
      return { kind: "warning", text: `${issue.message}${remaining ? ` Retry pause: ${remaining}s; Morning Pages fallback is used for new or changed writing.` : ` Run Analyze changed to retry with ${this.provider.name}.`}` };
    }
    if (this.runtime.lastGroqSuccessAt && this.runtime.lastGroqModel === this.settings.model) {
      const pending = this.fallbackRecords().length;
      return { kind: "ready", text: `${this.provider.name.toUpperCase()} CONNECTED · ${this.settings.model} · Last valid response ${new Date(this.runtime.lastGroqSuccessAt).toLocaleString()}.${pending ? ` ${pending} saved fallback entries await reanalysis. Use Retry fallback entries.` : ""}` };
    }
    return { kind: "ready", text: `${this.provider.name.toUpperCase()} READY TO CHECK · ${this.settings.model} · Use Check ${this.provider.name} to test with sample text.` };
  }

  async ensureFolder(path) {
    const assertCurrent = this.analysisGuard();
    assertCurrent();
    const normalized = vaultPath(path);
    this.assertOutputPath(normalized);

    const folderExists = async (folderPath) => {
      const abstractFile = this.app.vault.getAbstractFileByPath(folderPath);
      if (abstractFile) {
        if (!(abstractFile instanceof TFolder)) {
          throw new Error(`Expected a folder at "${folderPath}".`);
        }
        return true;
      }

      // The adapter can see folders on disk before Obsidian's abstract-file
      // cache indexes them. Check it before creating folders during startup.
      const stat = await this.app.vault.adapter.stat(folderPath);
      if (!stat) return false;
      if (stat.type !== "folder") throw new Error(`Expected a folder at "${folderPath}".`);
      return true;
    };

    const parts = normalized.split("/");
    let current = "";
    for (const part of parts) {
      assertCurrent();
      current = current ? `${current}/${part}` : part;
      if (await folderExists(current)) continue;
      assertCurrent();
      try {
        await this.app.vault.createFolder(current);
      } catch (error) {
        // Another startup task may create the same directory between the
        // existence check and createFolder. Ignore only a confirmed folder.
        if (await folderExists(current)) continue;
        throw error;
      }
    }
  }

  async writeTextFile(path, content, overwrite = false) {
    this.analysisGuard()();
    this.assertOutputPath(path);
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (existing instanceof TFile) {
      if (overwrite) await this.app.vault.modify(existing, content);
      return existing;
    }
    return this.app.vault.create(path, content);
  }

  async writeEntryNote(record, options = {}) {
    const assertCurrent = options.assertCurrent || this.analysisGuard();
    assertCurrent();
    if (this.entryOutput === "daily") await this.ensureFolder(this.entriesFolder);
    assertCurrent();
    let path = options.pending ? record.entryPath : await this.resolveEntryPath(record);
    this.assertOutputPath(path, true);
    const content = buildEntryMarkdown(record);
    let existing = this.app.vault.getAbstractFileByPath(path);
    if (options.pending && existing instanceof TFile) {
      const current = await this.app.vault.cachedRead(existing);
      assertCurrent();
      if (current === content) return;
      if (sha256(current) !== options.pending.expectedHash) {
        path = await this.unusedEntryPath(record);
        assertCurrent();
        record.entryPath = path;
        options.pending.expectedHash = null;
        await this.savePluginData();
        existing = null;
      }
    }
    assertCurrent();
    if (existing instanceof TFile) {
      await this.app.vault.process(existing, (current) => {
        assertCurrent();
        if (options.pending && current === content) return current;
        if (options.pending && sha256(current) !== options.pending.expectedHash) {
          throw new Error("Entry changed during recovery; existing text was preserved.");
        }
        if (!this.isOwnedEntryContent(current, record.date, record.dateBasis)) {
          throw new Error("Entry ownership changed before writing; existing text was preserved.");
        }
        return content;
      });
    } else {
      // create fails safely if another file appears at this path meanwhile.
      await this.app.vault.create(path, content);
    }
    record.entryPath = path;
  }

  async unusedEntryPath(record) {
    for (let suffix = 1; suffix <= 1000; suffix += 1) {
      const candidate = `${this.entriesFolder}/${record.date} (Recovered ${suffix}).md`;
      if (!this.app.vault.getAbstractFileByPath(candidate)) return candidate;
    }
    throw new Error("Could not find an unused entry path for recovery.");
  }

  async isOwnedEntry(file, date, dateBasis) {
    if (!(file instanceof TFile)) return false;
    const content = await this.app.vault.cachedRead(file);
    return this.isOwnedEntryContent(content, date, dateBasis);
  }

  isOwnedEntryContent(content, date, dateBasis) {
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!match) return false;
    const fields = new Set(match[1].split(/\r?\n/).map((line) => line.trim()));
    if (dateBasis && !(fields.has(`date_basis: ${JSON.stringify(dateBasis)}`) || dateBasis === LEGACY_DATE_BASIS && !Array.from(fields).some(field => field.startsWith("date_basis: ")))) return false;
    const hasPluginType = fields.has(`type: ${JSON.stringify("automatic-mood-entry")}`);
    const hasDate = fields.has(`date: ${JSON.stringify(date)}`);
    const hasOwnershipMarker = fields.has("automatic_mood_history: true");
    const isLegacyPluginEntry = hasPluginType && Array.from(fields).some((field) => field.startsWith("analysis_source: "));
    return hasDate && (hasOwnershipMarker || isLegacyPluginEntry);
  }

  async resolveEntryPath(record) {
    if (!validDate(record.date)) throw new Error("Entry date is invalid.");
    const defaultPath = `${this.entriesFolder}/${record.date}.md`;
    let storedPath = defaultPath;
    if (typeof record.entryPath === "string") {
      try { storedPath = this.assertOutputPath(record.entryPath, true); } catch { /* Never follow unsafe stored paths. */ }
    }
    const existing = this.app.vault.getAbstractFileByPath(storedPath);
    if (!existing || await this.isOwnedEntry(existing, record.date, record.dateBasis)) return storedPath;

    for (let suffix = 1; suffix <= 1000; suffix += 1) {
      const label = suffix === 1 ? "" : " " + suffix;
      const candidate = `${this.entriesFolder}/${record.date} (Automatic Mood History${label}).md`;
      const candidateFile = this.app.vault.getAbstractFileByPath(candidate);
      if (!candidateFile || await this.isOwnedEntry(candidateFile, record.date, record.dateBasis)) return candidate;
    }
    throw new Error(`Could not find a safe entry filename for ${record.date}.`);
  }

  assertOutputPath(value, entry = false) {
    const path = vaultPath(value);
    const folder = entry ? this.entriesFolder : this.outputFolder;
    if (!(path === folder && !entry || path.startsWith(`${folder}/`)) || entry && !/\.md$/i.test(path)) throw new Error("Write path is outside the configured history folder.");
    return path;
  }

  async ensureSupportFiles() {
    const assertCurrent = this.analysisGuard();
    assertCurrent();
    await this.ensureFolder(this.outputFolder);
    assertCurrent();
    if (this.entryOutput === "daily") await this.ensureFolder(this.entriesFolder);
    assertCurrent();
    const dashboard = `---\ntype: "mood-history-dashboard"\naliases:\n  - "Mood Tracker"\n---\n\n# Mood History\n\nThis dashboard groups eligible Markdown notes by their detected filename date, or by their local creation date when the name has no recognized date. The Analysis scope setting controls which notes are analyzed. Generated Mood History files and the Obsidian trash folder are excluded. Scores are text inferences, not diagnoses.\n\n\`\`\`automatic-mood-history\n\`\`\`\n\n## Optional Base view\n\n[[${this.outputFolder}/Mood History.base|Open the optional Base table]]\n\nThe complete history is shown above without horizontal scrolling. The separate native Base is available for custom table views.\n\n## How it works\n\n- [[${this.outputFolder}/Methodology|Methodology and scoring]]\n- Use the command **Automatic Mood History: Reanalyze all notes with selected provider** to retry cloud analysis or refresh every date group.\n`;
    const base = `filters:\n  and:\n    - file.inFolder("${this.entriesFolder}")\n    - type == "automatic-mood-entry"\nproperties:\n  mood:\n    displayName: Mood\n  energy:\n    displayName: Energy\n  connection:\n    displayName: Connection\n  intensity:\n    displayName: Intensity\n  score_scale:\n    displayName: Score scale\n  analysis_source:\n    displayName: Analyzer\nviews:\n  - type: table\n    name: Mood history\n    order:\n      - date\n      - mood\n      - energy\n      - connection\n      - intensity\n      - score_scale\n      - emotions\n      - confidence\n      - analysis_source\n      - source_notes\n`;
    const legacyScoreGuide = `- **Mood:** 1 strongly negative or severe distress; 3 mixed or neutral; 5 strongly positive.\n- **Energy:** 1 depleted or inert; 5 highly activated.\n- **Connection:** 1 isolated or unseen; 5 deeply connected or supported.\n- **Intensity:** 1 emotionally muted; 5 extremely forceful or emotionally charged.`;
    const scoreGuide = `- **Mood:** 1 strongly negative or severe distress, 5–6 mixed or neutral, 10 strongly positive.\n- **Energy:** 1 depleted or inert to 10 highly activated.\n- **Connection:** 1 isolated or unseen to 10 deeply connected or supported.\n- **Intensity:** 1 emotionally muted to 10 extremely forceful or emotionally charged.\n\nThe dashboard converts older 1–5 results for comparison without reanalysis. Older daily exports keep their original values. In daily note properties, a missing score_scale indicates 1–5.`;
    const methodology = `---\ntype: "guide"\n---\n\n# Mood History methodology\n\n[[${this.outputFolder}/Mood History|Back to Mood History]]\n\n## Date grouping\n\nEligible Markdown notes use an unambiguous date detected in their filename, using the Daily Notes format and common date formats. Undated names use the local calendar day of their Obsidian creation timestamp. Ambiguous numeric dates are skipped by default. Use Ambiguous numeric dates in settings to choose a convention. Include/exclude folder settings determine eligibility; frontmatter dates and aliases do not change the group. Generated Mood History files and notes in the Obsidian trash folder are excluded. Undated notes without a valid creation timestamp are skipped. Records created by earlier filename/frontmatter-based versions are preserved and labeled as legacy in the dashboard. Legacy records are retried with their original saved source notes, while keeping their legacy date.\n\n## Scores\n\n${scoreGuide}\n\n## Evidence rules\n\nThe analyzer consolidates allowed Markdown notes assigned to the same date, removes duplicate paragraphs, and hashes the result. It runs again only when that day's source changes. Empty and image-only dates are recorded as insufficient evidence.\n\nThe prompt distinguishes the author's feelings from quoted text, abstract analysis, negation, and feelings attributed to other people. The result is still an inference. It is not a medical assessment or an objective fact.\n\n## Cloud analysis and fallback\n\nWhen cloud analysis is disabled, unavailable, paused, or returns an unusable response, new or changed writing is scored locally with Morning Pages Analytics built-in feelings and topics word lists and marked Morning Pages fallback. Counts determine mood, energy, connection, and intensity; the result is a low-confidence estimate using short negation rules and reduced weighting for repeated words. Provider retries respect the existing retry pause; an unchanged saved result is preserved if its retry fails. The API key comes from the selected provider’s desktop environment variable or Obsidian secret storage (1.11.4+). It is never written to plugin data or generated notes. Every completed entry records its analyzer.\n`;
    await this.writeTextFile(this.dashboardPath, this.entryOutput === "daily" ? dashboard : this.compactDashboardText(dashboard), false);
    assertCurrent();
    await this.upgradeDashboardLayout();
    assertCurrent();
    if (this.entryOutput === "daily") await this.writeTextFile(`${this.outputFolder}/Mood History.base`, base, false);
    assertCurrent();
    const guideFile = await this.writeTextFile(`${this.outputFolder}/Methodology.md`, methodology, false);
    if (guideFile instanceof TFile) {
      const guide = await this.app.vault.cachedRead(guideFile);
      const newline = guide.includes("\r\n") ? "\r\n" : "\n";
      const oldBlock = legacyScoreGuide.replace(/\n/g, newline);
      if (guide.includes(oldBlock)) {
        await this.app.vault.process(guideFile, current => {
          assertCurrent();
          return current.replace(oldBlock, scoreGuide.replace(/\n/g, newline));
        });
      }
    }
  }

  async upgradeDashboardLayout() {
    const assertCurrent = this.analysisGuard();
    assertCurrent();
    const file = this.app.vault.getAbstractFileByPath(this.dashboardPath);
    if (!(file instanceof TFile)) return;
    const embed = `![[${this.outputFolder}/Mood History.base]]`;
    const isOwnedDashboard = (text) => {
      const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
      return Boolean(frontmatter && /^type:\s*["']?mood-history-dashboard["']?\s*$/m.test(frontmatter[1]));
    };
    const content = await this.app.vault.cachedRead(file);
    assertCurrent();
    if (this.entryOutput !== "daily") {
      if (isOwnedDashboard(content) && this.compactDashboardText(content) !== content) {
        await this.app.vault.process(file, current => {
          assertCurrent();
          return isOwnedDashboard(current) ? this.compactDashboardText(current) : current;
        });
      }
      return;
    }
    const compactNotice = "Daily Markdown exports are disabled. Browse daily details in the dashboard above.";
    if (isOwnedDashboard(content) && content.includes(compactNotice)) {
      await this.app.vault.process(file, current => {
        assertCurrent();
        if (!isOwnedDashboard(current)) return current;
        return current.replace(compactNotice, `[[${this.outputFolder}/Mood History.base|Open the optional Base table]]`)
          .replace("Monthly exports, when enabled, are saved in the Months folder. The native Base table requires daily Markdown exports.", "The complete history is shown above without horizontal scrolling. The separate native Base is available for custom table views.");
      });
      return;
    }
    if (!isOwnedDashboard(content) || !content.includes(embed)) return;
    // Only migrate this exact plugin-created embed. Atomic processing keeps
    // concurrent edits and every other line of the dashboard intact.
    await this.app.vault.process(file, (current) => {
      assertCurrent();
      if (!isOwnedDashboard(current)) return current;
      return current.replace(embed, `[[${this.outputFolder}/Mood History.base|Open the optional Base table]]\n\nThe complete history is shown above without horizontal scrolling. The separate native Base is available for custom table views.`);
    });
  }

  compactDashboardText(text) {
    return text.replace(`![[${this.outputFolder}/Mood History.base]]`, "Daily Markdown exports are disabled. Browse daily details in the dashboard above.")
      .replace(`[[${this.outputFolder}/Mood History.base|Open the optional Base table]]`, "Daily Markdown exports are disabled. Browse daily details in the dashboard above.")
      .replace("The complete history is shown above without horizontal scrolling. The separate native Base is available for custom table views.", "Monthly exports, when enabled, are saved in the Months folder. The native Base table requires daily Markdown exports.");
  }

  async openDashboard() {
    if (this.unloaded) return;
    // Startup/settings own migrations; an existing dashboard opens without I/O.
    if (!(this.app.vault.getAbstractFileByPath(this.dashboardPath) instanceof TFile)) await this.ensureSupportFiles();
    if (this.unloaded) return;
    const file = this.app.vault.getAbstractFileByPath(this.dashboardPath);
    if (!(file instanceof TFile)) return;
    const leaf = this.app.workspace.getLeaf(false);
    await leaf.openFile(file);
    await leaf.setViewState({ type: "markdown", state: { file: file.path, mode: "preview" } });
  }

  refreshRenderers() {
    if (this.unloaded) return;
    // A scan may commit hundreds of records. Render its final snapshot once.
    if (this.activeScan) return;
    // Markdown renderers may be detached temporarily while Obsidian builds or
    // moves a view. Their Component unload callback owns deregistration.
    for (const element of Array.from(this.renderContainers)) this.renderDashboard(element);
  }

  rememberDashboardRange(rangeState) {
    this.runtime ||= {};
    const next = rangeState.custom ? { custom: { start: rangeState.custom.start, end: rangeState.custom.end } } : { days: rangeState.days };
    if (JSON.stringify(this.runtime.lastDashboardRange) === JSON.stringify(next)) return;
    this.runtime.lastDashboardRange = next;
    void this.savePluginData().catch(() => new Notice("Automatic Mood History: could not save the last dashboard range."));
  }

  disposeDashboard(element) {
    for (const [svg] of this.chartSeriesViews || []) {
      if (!element || element.contains(svg)) this.chartSeriesViews.delete(svg);
    }
    for (const [svg, observer] of this.chartObservers || []) {
      if (!element || element.contains(svg)) {
        observer.disconnect();
        this.chartObservers.delete(svg);
      }
    }
  }

  average(records, property) {
    const values = records.map((record) => record[property]).filter((value) => Number.isFinite(value));
    return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
  }

  partitionHistory(records = Object.values(this.records || {})) {
    // Compare source membership, not scores. Renames and deletions must not
    // leave a result on the current chart under its former day.
    const index = this.app?.vault?.getMarkdownFiles ? this.buildDateIndex().filesByDate : null;
    const current = [], previous = [], legacy = [];
    for (const record of records) {
      if (record.dateBasis === HISTORICAL_DATE_BASIS) { previous.push(record); continue; }
      if (record.dateBasis !== CURRENT_DATE_BASIS) { legacy.push(record); continue; }
      const expected = index?.get(record.date)?.map(file => file.path).sort() || [];
      const saved = Array.isArray(record.sourcePaths) ? [...new Set(record.sourcePaths)].sort() : null;
      if (index && (!saved || JSON.stringify(saved) !== JSON.stringify(expected) || !expected.length)) previous.push(record);
      else current.push(record);
    }
    return { current, previous, legacy };
  }

  renderDashboard(element) {
    this.disposeDashboard(element);
    element.empty();
    element.classList.add("auto-mood-render-root");
    const wrapper = element.createDiv({ cls: "auto-mood-dashboard" });
    const records = Object.values(this.records).sort((a, b) => a.date.localeCompare(b.date));
    const partitions = this.partitionHistory(records);
    // A saved detected-date result remains useful when another source for
    // that day changes. Show its original score with explicit provenance.
    const savedDays = partitions.previous.filter(record => record.dateBasis === CURRENT_DATE_BASIS);
    const timestampRecords = [...partitions.current, ...savedDays].map(displayScores).sort((a, b) => a.date.localeCompare(b.date));
    if (savedDays.length) wrapper.createEl("p", { text: `Showing saved scores for ${savedDays.length} days whose source notes have changed. Analyze changed refreshes these results.` });
    const complete = timestampRecords.filter((record) => record.status === "complete" && !hasNoEmotionalEvidence(record) && Number.isFinite(record.moodScore));
    const toolbar = wrapper.createDiv({ cls: "auto-mood-toolbar" });
    toolbar.createEl("strong", { text: "AUTOMATIC MOOD HISTORY" });
    const actions = toolbar.createDiv({ cls: "auto-mood-actions" });
    const changedButton = actions.createEl("button", { text: "Analyze changed" });
    changedButton.addEventListener("click", () => void this.analyzeAll({ force: false, forceGroq: false }));
    const checkButton = actions.createEl("button", { text: `Check ${this.provider.name}` });
    checkButton.addEventListener("click", () => void this.checkGroqConnection());
    const fallbackButton = actions.createEl("button", { text: "Retry fallback entries" });
    fallbackButton.addEventListener("click", () => void this.recoverFallbacksWithGroq());
    checkButton.disabled = !this.settings.enableGroq || Boolean(this.activeScan) || Boolean(this.checkingGroq);
    fallbackButton.disabled = checkButton.disabled || !this.fallbackRecords().length;
    changedButton.disabled = Boolean(this.activeScan) || Boolean(this.checkingGroq);
    wrapper.createEl("p", { cls: "auto-mood-provenance", text: this.settings.autoAnalyze
      ? "Automatic analysis: ON · changed notes, startup catch-up, and pending retries."
      : "Automatic analysis: OFF · use Analyze changed, or enable automatic analysis in settings." });
    const status = this.groqStatus();
    const statusElement = wrapper.createDiv({ cls: "auto-mood-provider-status", text: status.text });
    statusElement.dataset.kind = status.kind;
    statusElement.setAttribute("role", "status");
    if (this.settingsValidationError || this.storageReadFailed) return;

    if (!records.length) {
      const needsFolders = this.settings.folderScope === "include" && !this.settings.includeFolders?.length;
      const welcome = wrapper.createDiv({ cls: "auto-mood-empty" });
      welcome.createEl("strong", { text: "No history yet" });
      welcome.createDiv({ text: needsFolders
        ? "Choose folders in Settings → Notes & analysis, then select Analyze changed above."
        : "Review your folders in Settings → Notes & analysis, then select Analyze changed above." });
      welcome.createDiv({ text: "Notes from the same date appear together. Select a day on the chart to open its notes." });
      if (this.app?.vault?.getMarkdownFiles) {
        const restoreActions = wrapper.createDiv({ cls: "auto-mood-actions" });
        const restoreButton = restoreActions.createEl("button", { text: "Restore from monthly notes", attr: { type: "button" } });
        restoreButton.addEventListener("click", () => void this.restoreMonthlyHistoryWithNotice());
      }
      return;
    }

    const cards = wrapper.createDiv({ cls: "auto-mood-cards" });
    const cardMetrics = [
      ["DAYS SCORED", null],
      ["AVG MOOD", "moodScore"],
      ["AVG ENERGY", "energyScore"],
      ["AVG CONNECTION", "connectionScore"],
      ["AVG INTENSITY", "intensityScore"]
    ];
    const cardValues = cardMetrics.map(([label, property]) => {
      const card = cards.createDiv({ cls: "auto-mood-card" });
      card.createDiv({ cls: "auto-mood-card-label", text: label });
      return { property, element: card.createDiv({ cls: "auto-mood-card-value" }) };
    });
    cards.hidden = this.settings.showSummary === false;
    const emotionHost = wrapper.createDiv({ cls: "auto-mood-range-emotions" });
    const updateSummaryCards = (visibleRecords, range) => {
      for (const { property, element } of cardValues) {
        element.setText(property ? this.average(visibleRecords, property)?.toFixed(1) || "—" : String(visibleRecords.length));
      }
      this.disposeDashboard(emotionHost);
      emotionHost.empty();
      const ranked = this.rankEmotions(visibleRecords);
      const palette = new Map(ranked.slice(0, COMPOSITION_EMOTION_LIMIT).map(([label]) => [label, this.emotionColor(label)]));
      if (this.settings.showEmotionRanking !== false) this.renderEmotionBars(emotionHost, ranked.slice(0, 8), palette);
      if (this.settings.showEmotionComposition !== false) this.renderEmotionComposition(emotionHost, visibleRecords, palette, range);
    };
    this.dashboardRangeStates ||= new WeakMap();
    let rangeState = this.dashboardRangeStates.get(element);
    if (!rangeState) {
      const last = this.settings.defaultRange == null ? this.runtime?.lastDashboardRange : { days: this.settings.defaultRange };
      rangeState = last?.custom ? { custom: { ...last.custom } } : { days: last?.days ?? 14 };
      this.dashboardRangeStates.set(element, rangeState);
    }
    const plotted = this.settings.hideFallbacks ? complete.filter(record => !["local-fallback", "morning-pages-fallback"].includes(record.analysisSource)) : complete;
    if (this.settings.hideFallbacks) wrapper.createEl("p", { text: "Fallback scores are hidden in charts and summary cards." });
    if (timestampRecords.length) this.renderTrendChart(wrapper, plotted, updateSummaryCards, rangeState, timestampRecords);
    else updateSummaryCards(complete);
    wrapper.appendChild(emotionHost);
    if (this.settings.showHistory !== false) this.renderHistoryCards(wrapper, [...timestampRecords, ...partitions.legacy.map(displayScores)]);
    const historical = partitions.previous.filter(record => record.dateBasis !== CURRENT_DATE_BASIS);
    if (historical.length && this.settings.showHistory !== false) {
      const archive = wrapper.createEl("details", { cls: "auto-mood-historical" });
      archive.createEl("summary", { text: `Previous grouping history (${historical.length})` });
      archive.createEl("p", { text: "These saved results use the previous creation-date grouping and are excluded from charts and averages. Analyze changed builds separate entries using detected dates." });
      this.renderHistoryCards(archive, historical.map(displayScores));
    }

    const provenance = wrapper.createDiv({ cls: "auto-mood-provenance" });
    const providerCounts = [...PROVIDERS].map(([id, provider]) => {
      const count = complete.filter(record => record.analysisSource === id).length;
      return count ? `${count} ${provider.name}` : null;
    }).filter(Boolean);
    const reviewedCount = complete.filter((record) => record.analysisSource === "reviewed-backfill").length;
    const fallbackCount = complete.filter((record) => record.analysisSource === "local-fallback").length;
    const morningPagesCount = complete.filter((record) => record.analysisSource === "morning-pages-fallback").length;
    const localCount = complete.filter((record) => record.analysisSource === "local").length;
    const legacyFallbackCount = records.filter((record) => record.dateBasis === LEGACY_DATE_BASIS && record.analysisSource === "local-fallback").length;
    provenance.setText(`Detected date groups: ${timestampRecords.length} · ${providerCounts.length ? providerCounts.join(" · ") + " · " : ""}${localCount} local · ${reviewedCount} reviewed backfill · ${fallbackCount} local fallback · ${morningPagesCount} Morning Pages fallback · ${timestampRecords.length - complete.length} insufficient evidence. ${records.length - timestampRecords.length} previous-grouping or legacy records appear in history outside the charts.${legacyFallbackCount ? ` ${legacyFallbackCount} legacy fallback entries can be recovered with Retry fallback entries.` : ""}`);
  }

  get hiddenTrendSeries() {
    return this.settings.hiddenChartSeries ?? DEFAULT_HIDDEN_CHART_SERIES;
  }

  installChartSeriesControls(svg, legend, series) {
    const controls = [];
    const empty = legend.parentElement.createEl("p", { cls: "auto-mood-chart-empty", text: "All lines are hidden. Select a series to show it.", attr: { role: "status" } });
    empty.hidden = true;
    Array.from(legend.children).forEach((item, index) => {
      const [label, property] = series[index % series.length];
      const content = Array.from(item.childNodes);
      const button = item.createEl("button", { cls: "auto-mood-series-toggle", attr: { type: "button", "data-series": property } });
      button.append(...content);
      controls.push({ button, label, property });
      button.addEventListener("click", async () => {
        if (this.savingChartVisibility) return;
        this.savingChartVisibility = true;
        const previous = this.settings.hiddenChartSeries;
        const hidden = new Set(this.hiddenTrendSeries);
        if (hidden.has(property)) hidden.delete(property); else hidden.add(property);
        this.settings.hiddenChartSeries = Array.from(hidden);
        this.updateChartSeriesVisibility();
        try { await this.savePluginData(); } catch {
          this.settings.hiddenChartSeries = previous;
          new Notice("Automatic Mood History: could not save chart visibility. Check vault storage and try again.");
        } finally {
          this.savingChartVisibility = false;
          this.updateChartSeriesVisibility();
        }
      });
    });
    this.chartSeriesViews ||= new Map();
    this.chartSeriesViews.set(svg, { controls, empty, series, description: svg.getAttribute("aria-label") });
  }

  updateChartSeriesVisibility() {
    const hidden = new Set(this.hiddenTrendSeries);
    for (const [svg, view] of this.chartSeriesViews || []) {
      for (const { button, label, property } of view.controls) {
        const visible = !hidden.has(property);
        button.setAttribute("aria-pressed", String(visible));
        button.setAttribute("title", `${visible ? "Hide" : "Show"} ${label.toLowerCase()}`);
        button.setAttribute("aria-disabled", String(Boolean(this.savingChartVisibility)));
      }
      for (const mark of svg.querySelectorAll("[data-series]")) {
        mark.style.display = hidden.has(mark.getAttribute("data-series")) ? "none" : "";
      }
      const visibleLabels = view.series.filter(([, property]) => !hidden.has(property)).map(([label]) => label);
      const emptyMessage = visibleLabels.length ? view.noScoreMessage : "All lines are hidden. Select a series to show it.";
      view.empty.setText(emptyMessage || "");
      view.empty.hidden = !emptyMessage;
      svg.setAttribute("aria-label", `${view.description}. Visible series: ${visibleLabels.join(", ") || "none"}.`);
      const signature = visibleLabels.join(",");
      if (view.redraw && view.signature !== signature) {
        view.signature = signature;
        view.redraw();
      }
    }
  }


  renderTrendChart(parent, records, updateSummaryCards, rangeState = { days: 14 }, observed = records) {
    const section = parent.createDiv({ cls: "auto-mood-section" });
    const title = section.createEl("h3", { cls: "auto-mood-trend-title" });
    title.createEl("span", { text: "Trend" });
    const tally = title.createEl("span", { attr: { "aria-live": "polite" } });
    const rangeText = section.createEl("p", { cls: "auto-mood-chart-range" });
    const controls = section.createDiv({ cls: "auto-mood-trend-controls" });
    const filters = controls.createDiv({ cls: "auto-mood-trend-filters" });
    const display = controls.createDiv({ cls: "auto-mood-trend-display" });
    const rangeControls = filters.createDiv({ cls: "auto-mood-range-controls", attr: { role: "group", "aria-label": "Trend time window" } });
    if (!observed.length) { updateSummaryCards([]); return; }
    const first = observed[0].date, end = observed[observed.length - 1].date;
    const maxOffset = days => days ? Math.floor((trendTime(end) - trendTime(first)) / (days * TREND_DAY)) : 0;
    const windowBounds = days => {
      if (!days) return { start: first, end };
      const offset = Math.min(rangeState.offset ?? 0, maxOffset(days));
      const windowEnd = trendTime(end) - offset * days * TREND_DAY;
      return { start: trendDate(Math.max(trendTime("0000-01-01"), windowEnd - (days - 1) * TREND_DAY)), end: trendDate(windowEnd) };
    };
    const method = record => [record.analysisSource || "Unknown analyzer", record.model, "1–" + (record.originalScale || record.scoreScale || SCORE_MAX)].filter(Boolean).join(" · ");
    const options = filters.createDiv({ cls: "auto-mood-trend-options" });
    const choice = (name, choices, cls = "") => {
      const label = options.createEl("label", { text: name, cls });
      const select = label.createEl("select", { attr: { "aria-label": name } });
      for (const [value, text] of choices) select.createEl("option", { text, attr: { value } });
      select.value = choices[0][0];
      return select;
    };
    const aggregation = choice("Group by", [["auto","Automatic"],["day","Day"],["week","Week"],["month","Month"]]);
    const smoothing = choice("Rolling average", [["0","Off"],["auto","Automatic"],["7","7 days"],["30","30 days"]]);
    aggregation.value = rangeState.grouping ?? this.settings.trendGrouping ?? DEFAULT_SETTINGS.trendGrouping;
    const rollingOptions = { off: "0", auto: "auto", days7: "7", days30: "30" };
    smoothing.value = rangeState.rolling ?? rollingOptions[this.settings.trendRolling ?? DEFAULT_SETTINGS.trendRolling];
    const source = choice("Scoring method", [["","All methods"], ...Array.from(new Set(records.map(method))).sort().map(name => [name,name])], "auto-mood-method-field");
    if (rangeState.method && Array.from(source.children).some(option => option.value === rangeState.method)) source.value = rangeState.method;
    let bounds, shown, buckets, unit, rolling, latest;
    const refresh = () => {
      bounds = rangeState.custom || windowBounds(rangeState.days ?? 14);
      const span = (trendTime(bounds.end) - trendTime(bounds.start)) / TREND_DAY + 1;
      const defaults = trendDefaults(rangeState.custom ? span : rangeState.days ?? 14);
      unit = aggregation.value === "auto" ? defaults.unit : aggregation.value;
      rolling = smoothing.value === "auto" ? defaults.rolling : Number(smoothing.value);
      const filtered = source.value ? records.filter(record => method(record) === source.value) : records;
      const inside = record => record.date >= bounds.start && record.date <= bounds.end;
      shown = filtered.filter(inside);
      const latestEligible = filtered[filtered.length - 1];
      latest = latestEligible && inside(latestEligible) ? latestEligible : null;
      const unscoredDates = observed.filter(record => inside(record) && (record.status === "insufficient" || hasNoEmotionalEvidence(record))).map(record => record.date);
      const insufficient = unscoredDates.length;
      // The chart input already omits hidden fallbacks. Count those as filtered, not gaps.
      const excluded = observed.filter(record => inside(record) && record.status === "complete" &&
        !hasNoEmotionalEvidence(record) && Number.isFinite(record.moodScore)).length - shown.length;
      const missing = span - shown.length - insufficient - excluded;
      tally.setText(shown.length + " of " + span + (span === 1 ? " day scored" : " days scored"));
      rangeText.setText([
        bounds.start + " to " + bounds.end, "Grouped by " + unit, rolling && rolling + "-day mean",
        insufficient && insufficient + " insufficient evidence", excluded && excluded + " filtered",
        missing && missing + " missing"
      ].filter(Boolean).join(" · "));
      buckets = trendBuckets(shown, bounds, unit, rolling);
      updateSummaryCards(shown, { ...bounds, unit, unscoredDates });
    };
    refresh();
    const selectDate = (index) => {
      selected = index;
      rangeState.selectedDate = shown[index]?.date;
    };
    let selected = shown.findIndex(record => record.date === rangeState.selectedDate);
    if (selected < 0) selectDate(shown.length - 1);
    const refreshSelection = () => {
      const index = shown.findIndex(record => record.date === rangeState.selectedDate);
      selectDate(index < 0 ? shown.length - 1 : index);
    };
    let redraw = () => {};
    const rangeLabel = rangeControls.createEl("label", { text: "Date range" });
    const rangeSelect = rangeLabel.createEl("select", { cls: "dropdown", attr: { "aria-label": "Date range" } });
    for (const [label, value] of [...DASHBOARD_RANGES, ["Custom", "custom"]]) {
      rangeSelect.createEl("option", { text: label, attr: { value } });
    }
    rangeSelect.value = String(rangeState.custom ? "custom" : rangeState.days ?? 14);
    const navigation = rangeControls.createDiv({ cls: "auto-mood-range-navigation" });
    const previous = navigation.createEl("button", { text: "←", attr: { type: "button", "aria-label": "Previous period", title: "Previous period" } });
    const next = navigation.createEl("button", { text: "→", attr: { type: "button", "aria-label": "Next period", title: "Next period" } });
    const syncNavigation = () => {
      const limit = maxOffset(rangeState.days ?? 14);
      const offset = Math.min(rangeState.offset ?? 0, limit);
      previous.disabled = rangeSelect.value === "custom" || offset >= limit;
      next.disabled = rangeSelect.value === "custom" || offset === 0;
    };
    const updateWindow = () => {
      refresh();
      refreshSelection();
      syncNavigation();
      redraw();
    };
    for (const [button, direction] of [[previous, 1], [next, -1]]) {
      button.addEventListener("click", () => {
        if (button.disabled) return;
        rangeState.offset = Math.min(rangeState.offset ?? 0, maxOffset(rangeState.days ?? 14)) + direction;
        updateWindow();
      });
    }
    syncNavigation();
    const customForm = filters.createEl("form", { cls: "auto-mood-custom-range" });
    customForm.hidden = !rangeState.custom;
    const inputDate = (text, value) => {
      const label = customForm.createEl("label", { text });
      return label.createEl("input", { attr: { type: "date", value, required: "", "aria-label": text } });
    };
    const startDate = inputDate("Start date", rangeState.custom?.start || first);
    const endDate = inputDate("End date", rangeState.custom?.end || end);
    customForm.createEl("button", { text: "Apply range", attr: { type: "submit" } });
    const rangeError = customForm.createEl("p", { cls: "auto-mood-range-error", attr: { role: "status", "aria-live": "polite" } });
    rangeSelect.addEventListener("change", () => {
      customForm.hidden = rangeSelect.value !== "custom";
      if (!customForm.hidden) {
        syncNavigation();
        return;
      }
      rangeError.setText("");
      rangeState.days = Number(rangeSelect.value);
      rangeState.offset = 0;
      delete rangeState.custom;
      this.rememberDashboardRange(rangeState);
      updateWindow();
    });
    customForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!validDate(startDate.value) || !validDate(endDate.value) || startDate.value > endDate.value) {
        rangeError.setText("Choose valid dates with the start on or before the end.");
        return;
      }
      rangeError.setText("");
      rangeState.custom = { start: startDate.value, end: endDate.value };
      rangeState.offset = 0;
      this.rememberDashboardRange(rangeState);
      updateWindow();
    });
    const series = [
      ["Mood", "moodScore", "var(--amh-series-mood)"],
      ["Energy", "energyScore", "var(--amh-series-energy)"],
      ["Connection", "connectionScore", "var(--amh-series-connection)"],
      ["Intensity", "intensityScore", "var(--amh-series-intensity)"]
    ];
    const displayHeader = display.createDiv({ cls: "auto-mood-trend-display-header" });
    displayHeader.createEl("span", { cls: "auto-mood-trend-field-label", text: "Score scale" });
    const scaleControls = displayHeader.createDiv({ cls: "auto-mood-scale-controls", attr: { role: "group", "aria-label": "Trend score scale" } });
    const scaleButtons = [[false, "Shared Detail"], [true, "Full scale (1–10)"]].map(([fullScale, text]) => {
      const button = scaleControls.createEl("button", { text, attr: { type: "button" } });
      button.addEventListener("click", () => { rangeState.fullScale = fullScale; redraw(); });
      return { button, fullScale };
    });
    const legend = display.createEl("ul", { cls: "auto-mood-chart-legend", attr: { "aria-label": "Chart series" } });
    for (const [label, , color] of series) {
      const item = legend.createEl("li");
      const swatch = item.createEl("span", { cls: "auto-mood-legend-swatch", attr: { "aria-hidden": "true" } });
      swatch.style.borderTopColor = color;
      swatch.dataset.series = label.toLowerCase();
      item.createEl("span", { text: label });
    }
    const scaleDescription = display.createEl("p", { cls: "auto-mood-chart-range" });

    const chart = section.createDiv({ cls: "auto-mood-chart" });
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "260");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Mood, energy, connection, and intensity scores by date");
    svg.classList.add("auto-mood-svg");
    chart.appendChild(svg);
    const tooltip = chart.createDiv({ cls: "auto-mood-trend-tooltip", attr: { "aria-hidden": "true" } });
    tooltip.hidden = true;
    const tooltipDate = tooltip.createEl("strong");
    const tooltipScores = tooltip.createEl("div");
    const tooltipPeriod = tooltip.createEl("div", { cls: "auto-mood-tooltip-period" });
    // Compare recorded days, not group means. Jump targets stay valid only for this
    // pane's exact filtered records and metric. Keep the controls mounted for focus.
    const jumps = section.createDiv({ cls: "auto-mood-jumps", attr: { role: "group", "aria-label": "Explore daily scores in this range" } });
    const choose = jumps.createEl("label", { text: "Jump to a day" });
    const metric = choose.createEl("select", { cls: "auto-mood-jump-metric", attr: { "aria-label": "Explore metric" } });
    const help = section.createEl("p", { cls: "auto-mood-jump-help" });
    let chosenJump;
    const targets = ["high", "low", "shift", "latest"].map(kind => {
      const button = jumps.createEl("button", { attr: { type: "button", "data-jump": kind } });
      const caption = button.createEl("span");
      const value = button.createEl("strong");
      const date = button.createEl("span", { cls: "auto-mood-jump-date" });
      const target = { button, caption, value, date };
      button.addEventListener("click", () => {
        if (target.index == null) return;
        chosenJump = target;
        selectDate(target.index);
        redraw();
      });
      return target;
    });
    metric.addEventListener("change", () => { rangeState.jumpMetric = metric.value; redraw(); });
    let cachedRecords, cachedMetric, cachedSeries;
    const syncJumps = active => {
      jumps.hidden = !active.length || !shown.length || this.settings.showDayExplorer === false;
      help.hidden = jumps.hidden;
      if (jumps.hidden) return;
      const signature = active.map(([, key]) => key).join(",");
      const [label, key, color] = active.find(([, key]) => key === rangeState.jumpMetric) || active[0];
      if (signature !== cachedSeries) {
        metric.empty();
        for (const [name, id] of active) metric.createEl("option", { text: name, attr: { value: id } });
        cachedSeries = signature;
      }
      metric.value = key;
      if (shown !== cachedRecords || key !== cachedMetric) {
        chosenJump = null;
        cachedRecords = shown;
        cachedMetric = key;
        jumps.style.setProperty("--jump-color", color);
        let high, low, shift, last, largest = 0;
        shown.forEach((record, index) => {
          const score = record[key];
          if (!Number.isFinite(score)) return;
          last = index;
          if (high == null || score >= shown[high][key]) high = index;
          if (low == null || score <= shown[low][key]) low = index;
          const prior = shown[index - 1];
          if (!Number.isFinite(prior?.[key]) || !record.analysisSource ||
              trendTime(record.date) - trendTime(prior.date) !== TREND_DAY || method(record) !== method(prior)) return;
          const change = Math.abs(score - prior[key]);
          if (change > 0 && change >= largest) { largest = change; shift = index; }
        });
        const distinct = high !== low;
        const show = (target, index, title, score) => {
          target.index = index;
          target.button.hidden = index == null;
          if (index == null) return;
          const day = shown[index];
          const detail = score || day[key] + "/" + SCORE_MAX;
          target.caption.setText(title);
          target.value.setText(detail);
          target.date.setText(day.date);
          const dates = title === "Biggest shift" ? shown[index - 1].date + " to " + day.date : day.date;
          const description = title + " · " + label + " " + detail + " · " + dates;
          target.button.setAttribute("title", description);
          target.button.setAttribute("aria-label", description);
        };
        show(targets[0], distinct ? high : null, "High");
        show(targets[1], distinct ? low : null, "Low");
        show(targets[2], shift, "Biggest shift", shift == null ? null : shown[shift - 1][key] + " → " + shown[shift][key]);
        show(targets[3], last, "Latest");
        if (last == null) {
          targets[3].caption.setText("No daily scores");
          targets[3].value.setText(label);
          targets[3].date.setText("");
          targets[3].button.removeAttribute("title");
          targets[3].button.setAttribute("aria-label", "No daily scores for " + label);
          targets[3].button.hidden = false;
        }
        targets[3].button.disabled = last == null;
        help.setText("Select a day on the chart or use the arrow keys." +
          (shift != null ? " Biggest shift compares consecutive days scored the same way." : "") +
          (distinct ? " Ties show the latest date." : ""));
      }
      // One date can be both a low and the end of the largest shift.
      if (chosenJump?.index !== selected) chosenJump = targets[3].index === selected ? targets[3] : targets.find(target => target.index === selected);
      for (const target of targets) target.button.setAttribute("aria-current", String(target === chosenJump));
    };
    const selection = section.createDiv({ cls: "auto-mood-trend-selection" });
    const selectedDate = selection.createEl("strong", { attr: { "aria-live": "polite" } });
    const sourceLinks = selection.createDiv({ cls: "auto-mood-trend-sources" });
    let linkedRecord;
    const updateSourceLinks = (record) => {
      if (linkedRecord === record) return;
      linkedRecord = record;
      sourceLinks.empty();
      if (!record) return;
      const vault = this.app?.vault;
      const files = [...new Set(record.sourcePaths || [])]
        .map(path => vault?.getAbstractFileByPath(path))
        .filter(file => file instanceof TFile);
      if (!files.length) {
        sourceLinks.createEl("span", { text: "Source note unavailable" });
      }
      for (const file of files) {
        const text = files.length === 1 ? "Open source note" : file.path;
        const button = sourceLinks.createEl("button", { text, attr: { type: "button", title: file.path } });
        button.addEventListener("click", async () => {
          if (vault.getAbstractFileByPath(file.path) !== file) {
            new Notice("This source note is no longer available.");
            return;
          }
          try {
            await this.app.workspace.getLeaf("tab").openFile(file);
          } catch {
            new Notice("Could not open the source note.");
          }
        });
      }
    };
    this.installChartSeriesControls(svg, legend, series);
    const periodLabel = options.createEl("label", { cls: "auto-mood-period-field", text: "Explore period" });
    const period = periodLabel.createEl("select", { attr: { "aria-label": "Explore period" } });
    const coverage = section.createEl("p", { cls: "auto-mood-chart-range", attr: { "aria-live": "polite" } });
    let pickerBucket;
    const explorer = section.createDiv({ cls: "auto-mood-explorer" });
    explorer.hidden = this.settings.showDayExplorer === false;
    const header = explorer.createDiv({ cls: "auto-mood-explorer-header" });
    const heading = header.createDiv({ cls: "auto-mood-explorer-heading" });
    heading.createEl("h4", { text: "Explore a recorded day" });
    const addIcon = (parent, name) => {
      const icon = parent.createEl("span", { cls: "auto-mood-explorer-icon", attr: { "aria-hidden": "true" } });
      setIcon?.(icon, name);
      return icon;
    };
    const picker = header.createDiv({ cls: "auto-mood-explorer-picker" });
    addIcon(picker, "calendar-days");
    const pickerLabel = picker.createEl("span", { cls: "auto-mood-picker-label", text: "Choose a day", attr: { "aria-hidden": "true" } });
    addIcon(picker, "chevron-down").classList.add("auto-mood-picker-chevron");
    const dateSelect = picker.createEl("select", { attr: { "aria-label": "Recorded date" } });
    const readout = explorer.createDiv({ cls: "auto-mood-day-readout", attr: { "aria-live": "polite", "aria-atomic": "true" } });
    const dayEmotions = explorer.createDiv({ cls: "auto-mood-explorer-emotions", attr: { "aria-live": "polite", "aria-atomic": "true" } });
    const metricIcons = { moodScore: "smile", energyScore: "zap", connectionScore: "users", intensityScore: "signal" };
    let pickerRecords;
    const syncPickerOptions = () => {
      const selectedTime = shown[selected] && trendTime(shown[selected].date);
      const bucket = unit === "day" ? null : buckets.find(item => selectedTime >= item.start && selectedTime <= item.end);
      if (pickerRecords === shown && pickerBucket === bucket) return;
      if (pickerRecords !== shown) {
        period.empty();
        periodLabel.hidden = explorer.hidden || unit === "day" || !buckets.length;
        if (!periodLabel.hidden) for (const item of buckets) period.createEl("option", { text: trendDate(item.start) + " to " + trendDate(item.end), attr: { value: String(item.start) } });
      }
      pickerRecords = shown;
      pickerBucket = bucket;
      if (bucket) period.value = String(bucket.start);
      coverage.hidden = explorer.hidden || !bucket;
      coverage.setText(bucket ? series.map(([label,key]) => label + ": " + (bucket.metrics[key]?.count || 0) + "/" + ((bucket.end-bucket.start)/TREND_DAY+1) + " days").join(" · ") : "");
      dateSelect.empty();
      const index = bucket ? shown.findIndex(record => record.date === bucket.days[0]) : 0;
      const dates = bucket ? bucket.days : shown.map(record => record.date);
      dates.forEach((date, offset) => dateSelect.createEl("option", { text: date, attr: { value: String(index + offset) } }));
      if (!shown.length) dateSelect.createEl("option", { text: "No recorded dates", attr: { value: "" } });
      if (!shown.length) pickerLabel.setText("No recorded dates");
      dateSelect.disabled = dates.length < 2;
    };
    const updateReadout = () => {
      const record = shown[selected];
      dateSelect.value = String(selected);
      pickerLabel.setText(record.date);
      readout.empty();
      const addCard = (label, value, icon, property) => {
        const card = readout.createDiv({ cls: property ? "auto-mood-readout-value" : "auto-mood-readout-date" });
        if (property) card.dataset.metric = property;
        const cardHeader = card.createDiv({ cls: "auto-mood-readout-label" });
        cardHeader.createEl("span", { text: label });
        addIcon(cardHeader, icon);
        card.createEl("strong", { cls: "auto-mood-readout-score", text: value });
      };
      addCard("Date", record.date, "calendar-days");
      for (const [label, property] of series) {
        const value = Number.isFinite(record[property]) ? `${record[property]}/${SCORE_MAX}` : "—";
        addCard(label, value, metricIcons[property], property);
      }
      const raw = record.originalScores || record;
      dayEmotions.hidden = false;
      dayEmotions.empty();
      dayEmotions.createEl("p", { text: method(record) + " · Recorded scores: " + series.map(([label, key]) => label + " " + (Number.isFinite(raw[key]) ? raw[key] + "/" + (record.originalScale || SCORE_MAX) : "—")).join(", ") });
      dayEmotions.createEl("strong", { cls: "auto-mood-explorer-emotions-heading", text: "Emotions" });
      const emotions = Array.isArray(record.emotions) ? record.emotions.filter(value => typeof value === "string" && value.trim()) : [];
      if (!emotions.length) {
        dayEmotions.createEl("p", { cls: "auto-mood-explorer-emotions-empty", text: "No emotions recorded for this day." });
      } else {
        const list = dayEmotions.createEl("ul", { cls: "auto-mood-explorer-emotions-list", attr: { "aria-label": "Emotions on selected day" } });
        for (const emotion of emotions) {
          const item = list.createEl("li", { cls: "auto-mood-explorer-emotion" });
          const swatch = item.createEl("span", { cls: "auto-mood-explorer-emotion-swatch", attr: { "aria-hidden": "true" } });
          swatch.style.setProperty("background-color", this.emotionColor(emotion), "important");
          item.createEl("span", { text: emotion });
        }
      }
    };
    period.addEventListener("change", () => {
      const bucket = buckets.find(item => String(item.start) === period.value);
      if (bucket) { selectDate(shown.findIndex(record => record.date === bucket.days[0])); redraw(); }
    });
    dateSelect.addEventListener("change", () => { selectDate(Number(dateSelect.value)); redraw(); });
    let previousWidth = 0;
    let plotHeight = 0;
    let hoverRecord, hoverMark;
    const left = 32, right = 14, top = 16;
    const draw = (availableWidth) => {
      const width = Math.max(1, Math.floor(availableWidth));
      previousWidth = width;
      syncPickerOptions();
      tooltip.hidden = true;
      hoverRecord = null;
      const record = shown[selected];
      selection.hidden = !record;
      const dateLabel = record ? `Selected date · ${record.date}` : "";
      if (selectedDate.textContent !== dateLabel) selectedDate.setText(dateLabel);
      updateSourceLinks(record);
      if (shown.length) updateReadout();
      else {
        readout.empty();
        readout.createEl("p", { text: "No scored days in this range." });
        dayEmotions.empty();
        dayEmotions.hidden = true;
      }
      const hidden = new Set(this.hiddenTrendSeries);
      const active = series.filter(([, property]) => !hidden.has(property));
      syncJumps(active);
      const fullScale = rangeState.fullScale ?? (this.settings.trendScale === "full");
      const activeFields = active.map(([, property]) => property);
      const [min, max] = trendDomain(buckets, activeFields, latest, fullScale);
      const hasScores = activeFields.some(property => buckets.some(bucket => bucket.metrics[property]));
      for (const scale of scaleButtons) {
        scale.button.setAttribute("aria-pressed", String(fullScale === scale.fullScale));
      }
      const latestVisible = latest && activeFields.some(property => Number.isFinite(latest[property]));
      const scaleText = hasScores ? `Score out of ${SCORE_MAX} · Shared axis ${min}–${max}` : "";
      scaleDescription.setText(scaleText + (latestVisible ? ` · Ring: latest actual (${latest.date})` : ""));
      scaleDescription.hidden = !hasScores;
      chartView.noScoreMessage = hasScores ? "" : shown.length ? "No scores for the visible metrics in this range." : "No scored days in this range.";
      if (hasScores) svg.removeAttribute("hidden");
      else svg.setAttribute("hidden", "");
      if (hasScores && record) {
        const scores = active.filter(([, key]) => Number.isFinite(record[key]))
          .map(([label, key]) => label + " " + record[key] + "/" + SCORE_MAX);
        svg.setAttribute("role", "slider");
        svg.setAttribute("tabindex", "0");
        svg.setAttribute("aria-valuemin", "1");
        svg.setAttribute("aria-valuemax", String(shown.length));
        svg.setAttribute("aria-valuenow", String(selected + 1));
        svg.setAttribute("aria-valuetext", [record.date, ...scores].join(", "));
      } else {
        svg.setAttribute("role", "img");
        for (const attr of ["tabindex", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext"]) svg.removeAttribute(attr);
      }
      chartView.description = "Mood, energy, connection, and intensity scores by date. Use arrows to move between scores, Home for first or End for last." + (scaleText ? " " + scaleDescription.textContent : "");
      svg.replaceChildren();
      if (!hasScores) {
        this.updateChartSeriesVisibility();
        return;
      }
      plotHeight = { compact: 150, standard: 220, tall: 320 }[this.settings.trendHeight] ?? 220;
      const height = plotHeight + 52;
      const plotWidth = Math.max(1, width - left - right);
      svg.setAttribute("height", String(height));
      svg.style.height = `${height}px`;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      const make = (name, attributes, text, target = svg) => {
        const node = document.createElementNS("http://www.w3.org/2000/svg", name);
        for (const [key, value] of Object.entries(attributes || {})) node.setAttribute(key, String(value));
        if (text !== undefined) node.textContent = text;
        target.appendChild(node);
        return node;
      };
      const start = trendTime(bounds.start), span = trendTime(bounds.end) - start;
      const x = time => left + (span ? (time - start) * plotWidth / span : plotWidth / 2);
      const selectedX = shown[selected] && x(trendTime(shown[selected].date));
      const y = score => top + (max - score) * plotHeight / (max - min);
      for (let score = min; score <= max; score++) {
        make("line", { x1: left, y1: y(score), x2: width - right, y2: y(score), class: "grid", "data-score": score });
        make("text", { x: 12, y: y(score) + 4, class: "axis-label" }, String(score));
      }
      const bands = make("g", { "aria-hidden": "true", "pointer-events": "none" });
      if (shown[selected]) make("line", { x1: selectedX, y1: top, x2: selectedX, y2: top + plotHeight, class: "selection-guide", "aria-hidden": "true" });
      const traces = make("g", { "pointer-events": "none" });
      const points = make("g");
      const highlights = make("g");
      const markers = buckets.length <= plotWidth / 9;
      for (const [label, property, color] of active) {
        const selectedScore = shown[selected]?.[property];
        let path = "", smooth = "", band = "", previousEnd;
        const extremePoints = [];
        for (const bucket of buckets) {
          const metric = bucket.metrics[property];
          if (!metric) continue;
          const center = x((bucket.start + bucket.end) / 2);
          const connected = previousEnd + TREND_DAY === bucket.start;
          previousEnd = bucket.end;
          const command = connected ? "L" : "M";
          path += command + center + "," + y(metric.mean);
          // A short horizontal tick also keeps isolated dense observations visible.
          if (!connected && !markers) path += "h0.2";
          if (rolling) smooth += command + center + "," + y(metric.rolling) + (connected ? "" : "h0.2");
          if (unit !== "day" && metric.count > 1) {
            extremePoints.push(...metric.extremes);
            const a = x(bucket.start), b = x(bucket.end);
            band += "M" + a + "," + y(metric.low) + "H" + b + "V" + y(metric.high) + "H" + a + "Z";
          }
          if (markers) {
            const description = (unit === "day" ? trendDate(bucket.start) + ": " : trendDate(bucket.start) + " to " + trendDate(bucket.end) + " · ") + label + " " + Number(metric.mean.toFixed(1)) + "/10 · " + metric.count + "/" + ((bucket.end-bucket.start)/TREND_DAY+1) + " days";
            make("circle", { cx: center, cy: y(metric.mean), r: 2.5, fill: color, class: "data-point", opacity: .65, "data-series": property, "aria-label": description }, undefined, points);
          }
        }
        if (band) make("path", { d: band, fill: color, opacity: .08, "data-series": property }, undefined, bands);
        make("path", { d: path, fill: "none", stroke: color, "stroke-width": rolling ? 1 : 1.4, opacity: rolling ? .65 : 1, "stroke-linecap": "round", class: "series", "data-series": property }, undefined, traces);
        if (rolling) make("path", { d: smooth, fill: "none", stroke: color, "stroke-width": 2, "stroke-dasharray": "5 3", "data-series": property }, undefined, traces);
        for (const { time, value } of extremePoints) {
          make("circle", { cx: x(time), cy: y(value), r: 2, fill: color, opacity: .65, class: "trend-extreme", "aria-label": `Recorded ${label} ${value}/${SCORE_MAX} · ${trendDate(time)}` }, undefined, points);
        }
        const latestScore = latest?.[property];
        const latestSelected = Number.isFinite(latestScore) && latest === shown[selected];
        if (Number.isFinite(selectedScore) && !latestSelected) {
          make("circle", { cx: selectedX, cy: y(selectedScore), r: 4, fill: color, stroke: "var(--amh-surface)", "stroke-width": 1.5, class: "selected-point", "aria-hidden": "true" }, undefined, highlights);
        }
        if (Number.isFinite(latestScore)) {
          make("circle", { cx: x(trendTime(latest.date)), cy: y(latestScore), r: 5, fill: "var(--amh-surface)", stroke: color, "stroke-width": 2, class: latestSelected ? "latest-actual selected-point" : "latest-actual", "aria-label": `Latest actual ${label} ${latestScore}/${SCORE_MAX} · ${latest.date}` }, undefined, highlights);
        }
      }
      for (const date of new Set([bounds.start, bounds.end])) {
        make("text", { x: x(trendTime(date)), y: height - 10, class: "date-label", "text-anchor": !span ? "middle" : date === bounds.start ? "start" : "end" }, date);
      }
      this.updateChartSeriesVisibility();
    };
    redraw = () => draw(chart.clientWidth || previousWidth || 640);
    for (const select of [aggregation, smoothing, source]) select.addEventListener("change", () => {
      if (select === aggregation) rangeState.grouping = aggregation.value;
      if (select === source) rangeState.method = source.value;
      if (select === smoothing) rangeState.rolling = smoothing.value;
      refresh(); refreshSelection(); redraw();
    });
    const chartView = this.chartSeriesViews.get(svg);
    chartView.redraw = redraw;
    chartView.signature = series.filter(([, property]) => !this.hiddenTrendSeries.includes(property)).map(([label]) => label).join(",");
    const dayAtPointer = (event) => {
      const rect = svg.getBoundingClientRect();
      if (!shown.length || !rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) * previousWidth / rect.width;
      const py = (event.clientY - rect.top) * (plotHeight + 52) / rect.height;
      if (px < left - 5 || px > previousWidth - right + 5 || py < top - 5 || py > top + plotHeight + 5) return;
      const plotWidth = Math.max(1, previousWidth - left - right);
      const target = trendTime(bounds.start) + Math.max(0, Math.min(1, (px-left)/plotWidth)) * (trendTime(bounds.end)-trendTime(bounds.start));
      const bucket = buckets.find(item => target >= item.start - TREND_DAY/2 && target < item.end + TREND_DAY/2);
      if (!bucket) return;
      const nearest = bucket.days.reduce((a,b) => Math.abs(trendTime(a)-target) <= Math.abs(trendTime(b)-target) ? a : b);
      return shown.findIndex(record => record.date === nearest);
    };
    svg.addEventListener("pointermove", event => {
      const record = shown[dayAtPointer(event)];
      tooltip.hidden = !record;
      if (!record) return;
      const mark = event.target.closest("circle[aria-label]");
      if (hoverRecord !== record || hoverMark !== mark) {
        hoverRecord = record;
        hoverMark = mark;
        tooltipDate.setText(record.date);
        tooltipScores.setText(series.filter(([, key]) => !this.hiddenTrendSeries.includes(key) && Number.isFinite(record[key]))
          .map(([label, key]) => `${label} ${record[key]}/${SCORE_MAX}`).join(" · "));
        const detail = unit !== "day" && mark?.classList.contains("data-point") ? `Period mean · ${mark.getAttribute("aria-label")}` : "";
        tooltipPeriod.setText(detail);
        tooltipPeriod.hidden = !detail;
      }
      const rect = chart.getBoundingClientRect();
      const pointerX = event.clientX - rect.left, pointerY = event.clientY - rect.top;
      const { offsetWidth, offsetHeight } = tooltip;
      const preferredX = pointerX + 12 + offsetWidth <= chart.clientWidth ? pointerX + 12 : pointerX - offsetWidth - 12;
      tooltip.style.left = `${Math.max(0, preferredX)}px`;
      tooltip.style.top = `${Math.max(0, Math.min(pointerY + 12, chart.clientHeight - offsetHeight))}px`;
    });
    svg.addEventListener("pointerleave", () => { tooltip.hidden = true; });
    svg.addEventListener("keydown", event => {
      if (!shown.length || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const index = { ArrowLeft: selected - 1, ArrowDown: selected - 1, ArrowRight: selected + 1,
        ArrowUp: selected + 1, Home: 0, End: shown.length - 1 }[event.key];
      if (!Number.isInteger(index)) return;
      event.preventDefault();
      event.stopPropagation();
      if (index !== selected && index >= 0 && index < shown.length) { selectDate(index); redraw(); }
    });
    svg.addEventListener("click", event => {
      const index = dayAtPointer(event);
      if (index === undefined || index < 0) return;
      selectDate(index);
      redraw();
    });
    redraw();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect.width;
        if (width > 0) draw(width);
      });
      observer.observe(chart);
      this.chartObservers ||= new Map();
      this.chartObservers.set(svg, observer);
    }
  }

  renderEmotionBars(parent, top, colors) {
    if (!top.length) return;
    const section = parent.createDiv({ cls: "auto-mood-section" });
    section.createEl("h3", { text: "COMMON EMOTIONS" });
    const list = section.createDiv({ cls: "auto-mood-bars" });
    const max = top[0][1];
    for (const [emotion, count] of top) {
      const row = list.createDiv({ cls: "auto-mood-bar-row" });
      row.createDiv({ cls: "auto-mood-bar-label", text: emotion });
      const track = row.createDiv({ cls: "auto-mood-bar-track" });
      const bar = track.createDiv({ cls: "auto-mood-bar-fill" });
      bar.style.setProperty("background-color", colors.get(emotion), "important");
      bar.style.width = `${Math.max(8, (count / max) * 100)}%`;
      row.createDiv({ cls: "auto-mood-bar-count", text: String(count) });
    }
  }

  rankEmotions(records) {
    const totals = new Map();
    for (const record of records) for (const label of new Set(record.emotions || [])) totals.set(label, (totals.get(label) || 0) + 1);
    return [...totals].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  }

  emotionColor(label) {
    const key = label.trim().toLowerCase();
    const known = EMOTION_COLORS.get(key);
    if (known) return known;
    // Historical and custom labels use a stable color independent of the other labels shown.
    const hash = parseInt(sha256(key).slice(0, 8), 16);
    const hue = hash % 360;
    const saturation = 45 + ((hash >>> 9) % 30);
    const lightness = 58 + ((hash >>> 17) % 21);
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  }

  renderEmotionComposition(parent, records, colors, range) {
    if (!records.length && !range) return;
    const section = parent.createDiv({ cls: "auto-mood-section auto-mood-composition" });
    section.createEl("h3", { text: "Composition over time" });
    const first = Date.parse(`${range?.start || records[0].date}T00:00:00Z`);
    const last = Date.parse(`${range?.end || records[records.length - 1].date}T00:00:00Z`);
    const day = 86400000, span = Math.floor((last - first) / day) + 1;
    const unit = range?.unit || trendDefaults(span).unit;
    const iso = trendDate;
    const labels = [...colors.keys()], grouped = new Map();
    // Sparse, very large custom intervals keep blank space for missing periods.
    const add = time => {
      const [a,b] = trendPeriod(time, unit), start = Math.max(first,a);
      if (!grouped.has(start)) grouped.set(start, { start, end: Math.min(last,b), counts: new Map(), total: 0, records: 0 });
      return Math.min(last,b) + day;
    };
    if (span <= 5000) for (let time = first; time <= last;) time = add(time);
    for (const record of records) {
      const time = trendTime(record.date);
      if (time < first || time > last) continue;
      add(time);
      const start = Math.max(first,trendPeriod(time,unit)[0]);
      const bucket = grouped.get(start);
      if (!bucket) continue;
      bucket.records++;
      for (const emotion of new Set(record.emotions || [])) {
        if (!colors.has(emotion)) continue;
        bucket.counts.set(emotion, (bucket.counts.get(emotion) || 0) + 1); bucket.total++;
      }
    }
    for (const date of range?.unscoredDates || []) {
      const time = trendTime(date);
      add(time);
      const bucket = grouped.get(Math.max(first,trendPeriod(time,unit)[0]));
      bucket.insufficient = (bucket.insufficient || 0) + 1;
    }
    const periodState = bucket => bucket.records ? "No displayed emotions recorded" : bucket.insufficient ? "Insufficient evidence" : "No scored records";
    const buckets = [...grouped.values()].sort((a, b) => a.start - b.start);
    section.createEl("p", { cls: "auto-mood-composition-caption", text: `Share of displayed emotion labels per ${unit}. Includes up to ${COMPOSITION_EMOTION_LIMIT} of the most frequent emotions in this date range. Gray periods have no displayed emotions. Lighter gray marks insufficient evidence.` });
    const legend = section.createEl("ul", { cls: "auto-mood-composition-legend", attr: { "aria-label": "Emotion colors" } });
    for (const [label, color] of colors) {
      const item = legend.createEl("li");
      const swatch = item.createEl("span", { cls: "auto-mood-composition-swatch", attr: { "aria-hidden": "true" } });
      // Inline priority prevents broad theme SVG/legend styles hiding colors.
      swatch.style.setProperty("background-color", color, "important");
      item.createEl("span", { text: label });
    }
    const chart = section.createDiv({ cls: "auto-mood-composition-chart" });
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%"); svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Emotion composition over time, from zero to one hundred percent. Exact counts and percentages are in Period details below.");
    chart.appendChild(svg);
    const draw = availableWidth => {
      const width = Math.max(240, Math.round(availableWidth)), height = 180, left = 39, right = width - 12, top = 15, bottom = height - 27;
      svg.replaceChildren(); svg.setAttribute("viewBox", `0 0 ${width} ${height}`); svg.setAttribute("height", String(height));
      const make = (tag, attrs, text, parent = svg) => {
        const node = document.createElementNS(svg.namespaceURI, tag);
        for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
        if (text !== undefined) node.textContent = text; parent.appendChild(node); return node;
      };
      const slot = (right - left) / span;
      const x = offset => left + (offset + .5) * slot;
      const y = value => bottom - value * (bottom - top) / 100;
      for (const value of [0, 50, 100]) {
        make("line", { x1: left, x2: right, y1: y(value), y2: y(value), stroke: "var(--amh-frame)", "stroke-width": 1, opacity: ".3" });
        make("text", { x: left - 6, y: y(value) + 4, "text-anchor": "end", fill: "var(--amh-text)", opacity: ".8", "font-size": 11 }, `${value}%`);
      }
      const tickFormatter = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", timeZone: "UTC" });
      const ticks = [...new Set([0, Math.floor((span - 1) / 2), span - 1])];
      ticks.forEach((offset, index) => make("text", { x: x(offset), y: height - 7, "text-anchor": index === 0 ? "start" : index === ticks.length - 1 ? "end" : "middle", fill: "var(--amh-text)", opacity: ".8", "font-size": 11 }, tickFormatter.format(new Date(first + offset * day))));
      // Keep the same spacing between periods at every range.

      buckets.forEach((bucket, index) => {
        const columnWidth = Math.min(30, slot * ((bucket.end - bucket.start) / day + 1) * .7);
        const center = x(((bucket.start + bucket.end) / 2 - first) / day);
        if (!bucket.total) {
          const rect = make("rect", { x: center - columnWidth / 2, y: y(100), width: columnWidth, height: y(0) - y(100), fill: "#9ca3af", "data-period": iso(bucket.start), "data-column": index, "data-empty": "true" });
          rect.style.setProperty("fill", "#9ca3af", "important");
          if (bucket.insufficient) {
            rect.setAttribute("opacity", ".5");
            rect.setAttribute("data-insufficient", String(bucket.insufficient));
          }
          make("title", {}, `${iso(bucket.start)}${bucket.end === bucket.start ? "" : ` to ${iso(bucket.end)}`} · ${periodState(bucket)}`, rect);
          return;
        }
        let used = 0;
        for (const [label, color] of colors) {
          const count = bucket.counts.get(label) || 0;
          if (!count) continue;
          const percent = count / bucket.total * 100;
          const rect = make("rect", { x: center - columnWidth / 2, y: y(used + percent), width: columnWidth, height: y(used) - y(used + percent), fill: color, "data-period": iso(bucket.start), "data-emotion": label, "data-share": percent, "data-column": index });
          rect.style.setProperty("fill", color, "important");
          make("title", {}, `${iso(bucket.start)}${bucket.end === bucket.start ? "" : ` to ${iso(bucket.end)}`} · ${label}: ${count} labels (${percent.toFixed(1)}%)`, rect);
          used += percent;
        }
      });
    };
    draw(chart.clientWidth || 420);
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(entries => { if (entries[0]?.contentRect.width > 0) draw(entries[0].contentRect.width); });
      observer.observe(chart); this.chartObservers ||= new Map(); this.chartObservers.set(svg, observer);
    }
    const details = section.createEl("details"); details.createEl("summary", { text: "Period details" });
    const list = details.createEl("ul", { cls: "auto-mood-composition-details" });
    for (const bucket of buckets) {
      const values = labels.filter(label => bucket.counts.has(label)).map(label => `${label}: ${bucket.counts.get(label)} (${(bucket.counts.get(label) / bucket.total * 100).toFixed(1)}%)`);
      list.createEl("li", { text: `${iso(bucket.start)}${bucket.end === bucket.start ? "" : ` to ${iso(bucket.end)}`}: ${values.join("; ") || (periodState(bucket))}.` });
    }
  }

  renderHistoryCards(parent, records) {
    const section = parent.createDiv({ cls: "auto-mood-section" });
    section.createEl("h3", { text: "DAY BY DAY" });
    const months = new Map();
    for (const record of [...records].sort((a, b) => b.date.localeCompare(a.date))) {
      const month = record.date.slice(0, 7);
      if (!months.has(month)) months.set(month, []);
      months.get(month).push(record);
    }
    const monthLabel = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" });
    for (const [month, entries] of months) {
      const panel = section.createEl("details", { cls: "auto-mood-month" });
      const label = monthLabel.format(new Date(`${month}-01T12:00:00`));
      const summary = panel.createEl("summary");
      summary.createEl("span", { text: label });
      summary.createEl("span", { cls: "auto-mood-month-count", text: `${entries.length} ${entries.length === 1 ? "entry" : "entries"}` });
      let rendered = false;
      panel.addEventListener("toggle", () => {
        if (!panel.open || rendered) return;
        rendered = true;
        this.renderDayCards(panel, entries);
      });
    }
  }

  renderDayCards(parent, records) {
    const list = parent.createDiv({ cls: "auto-mood-history-list" });
    for (const record of records) {
      const card = list.createEl("article", { cls: "auto-mood-day", attr: { "aria-label": `Mood history for ${record.date}` } });
      const header = card.createDiv({ cls: "auto-mood-day-header" });
      const heading = header.createEl("h4", { cls: "auto-mood-day-date" });
      const monthPath = this.entryOutput === "monthly" ? this.monthlyPath(record.date.slice(0, 7)) : null;
      const entryPath = this.entryOutput === "daily" ? String(record.entryPath || (this.entriesFolder + "/" + record.date + ".md")).replace(/[.]md$/i, "") :
        monthPath && this.app?.vault?.getAbstractFileByPath?.(monthPath) instanceof TFile ? monthPath.replace(/[.]md$/i, "") + `#${record.date} (${record.dateBasis || LEGACY_DATE_BASIS})` : null;
      if (entryPath) {
        const link = heading.createEl("a", { text: record.date, cls: "internal-link", attr: { "aria-label": `Open mood entry for ${record.date}` } });
        link.setAttribute("data-href", entryPath);
        link.setAttribute("href", entryPath);
      } else heading.setText(record.date);
      const badges = header.createDiv({ cls: "auto-mood-day-badges" });
      badges.createEl("span", { cls: "auto-mood-badge", text: record.dateBasis === CURRENT_DATE_BASIS ? "Detected date" : record.dateBasis === HISTORICAL_DATE_BASIS ? "Previous creation date" : "Legacy date" });
      const analyzer = badges.createEl("span", { cls: "auto-mood-badge", text: record.analysisSource === "morning-pages-fallback" ? "Morning Pages fallback" : PROVIDERS.get(record.analysisSource)?.name || record.analysisSource || "none" });
      if (record.providerIssue?.message) analyzer.setAttribute("title", record.providerIssue.message);
      if (record.status === "insufficient" || hasNoEmotionalEvidence(record)) {
        card.createEl("p", { cls: "auto-mood-insufficient", text: "Insufficient evidence · no scores assigned" });
        card.createEl("p", { cls: "auto-mood-day-reading", text: record.summary || "No readable text was available for this date." });
        this.renderRecordDetails(card, record);
        continue;
      }
      const scores = card.createEl("dl", { cls: "auto-mood-day-scores" });
      for (const [label, property] of [["Mood", "moodScore"], ["Energy", "energyScore"], ["Connection", "connectionScore"], ["Intensity", "intensityScore"]]) {
        const metric = scores.createDiv({ cls: "auto-mood-day-metric" });
        metric.createEl("dt", { text: label });
        const value = metric.createEl("dd", { text: Number.isFinite(record[property]) ? `${record[property]}/${SCORE_MAX}` : "—" });
        if (property === "moodScore" && Number.isFinite(record[property])) {
          value.classList.add("auto-mood-score");
          value.dataset.scoreBand = String(Math.ceil(record[property] / 2));
        }
      }
      const emotions = card.createDiv({ cls: "auto-mood-day-emotions", attr: { "aria-label": "Emotions" } });
      for (const emotion of record.emotions || []) emotions.createEl("span", { cls: "auto-mood-emotion", text: emotion });
      card.createEl("p", { cls: "auto-mood-day-reading", text: record.summary || "No summary available." });
      this.renderRecordDetails(card, record);
    }
  }

  getDayComparison(date) {
    const record = this.records[date];
    if (!record || record.date !== date) return null;
    return { source: record.analysisSource, score: displayScores(record).moodScore, confidence: record.confidence,
      personal: this.settings.personalRatings?.[date],
      paths: [...(record.sourcePaths || [])], coverage: record.coverageLabel };
  }

  async previewActiveDay() {
    const date = this.getCreationDateForFile(this.app.workspace.getActiveFile());
    if (!date) return new Notice("Open an eligible dated note to preview its day.");
    try {
      const day = await this.gatherDate(date);
      day.assertCurrent();
      const remote = !day.localOnly && this.settings.enableGroq && day.analysisText.length >= this.settings.minimumCharacters;
      const modal = new Modal(this.app);
      modal.titleEl.setText("Analysis preview · " + date);
      modal.contentEl.createEl("p", { text: remote ? this.provider.name + " · potential user prompt. Nothing sent." : "No remote analysis for this day." });
      modal.contentEl.createEl("p", { text: day.coverageLabel });
      const list = modal.contentEl.createEl("ul");
      for (const path of day.sourcePaths) list.createEl("li", { text: path });
      modal.contentEl.createEl("pre", { text: remote ? this.groqPrompt(date, day.analysisText) : day.analysisText });
      modal.open();
    } catch {
      new Notice("Could not preview this day. Check the files and try again.");
    }
  }

  renderRecordDetails(card, record) {
    const details = card.createEl("details", { cls: "auto-mood-record-details" });
    details.createEl("summary", { text: "Signals and source notes" });
    if (record.dateBasis === CURRENT_DATE_BASIS) {
      const label = details.createEl("label", { text: "My mood · " });
      const select = label.createEl("select", { attr: { "aria-label": "My mood for " + record.date } });
      select.createEl("option", { text: "Unrated", attr: { value: "" } });
      for (let score = 1; score <= SCORE_MAX; score++) select.createEl("option", { text: score + "/10", attr: { value: String(score) } });
      select.value = String(this.settings.personalRatings?.[record.date] || "");
      select.addEventListener("change", async () => {
        const ratings = { ...this.settings.personalRatings };
        if (select.value) ratings[record.date] = Number(select.value);
        else delete ratings[record.date];
        await this.updateSetting("personalRatings", ratings);
      });
    }
    if (record.model) details.createEl("p", { text: "Analyzer · " + record.model });
    if (record.coverageLabel) details.createEl("p", { text: record.coverageLabel + (record.localOnly ? " · local only" : "") });
    if (record.confidence || record.confidenceReason) details.createEl("p", { text: `Confidence: ${record.confidence || "unspecified"}. ${record.confidenceReason || ""}` });
    const list = details.createEl("ul");
    for (const driver of record.drivers || []) list.createEl("li", { text: driver });
    for (const source of record.sourcePaths || []) {
      let path;
      try { path = vaultPath(source); } catch { continue; }
      const item = list.createEl("li");
      item.createEl("a", { text: path, cls: "internal-link", attr: { href: path, "data-href": path } });
    }
    if (record.providerIssue?.message) details.createEl("p", { text: record.providerIssue.message });
  }
}

class AutomaticMoodHistorySettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.classList.add("auto-mood-settings");
    containerEl.createEl("h2", { text: "Automatic Mood History" });
    containerEl.createEl("p", {
      text: "Markdown notes use detected filename dates, or their creation date when undated. Choose which folders to analyze. New setups scan all eligible notes except in excluded folders. Local analysis works offline in Obsidian Desktop. Cloud analysis is optional."
    });
    const nav = containerEl.createEl("nav", { cls: "auto-mood-settings-nav", attr: { "aria-label": "Settings sections" } });
    const section = label => {
      const panel = containerEl.createEl("section", { cls: "auto-mood-settings-section", attr: { "aria-label": label } });
      const heading = panel.createEl("h3", { text: label, attr: { tabindex: "-1" } });
      const jump = nav.createEl("button", { text: label, attr: { type: "button" } });
      jump.addEventListener("click", () => {
        heading.focus();
        heading.scrollIntoView({ block: "start" });
      });
      return panel;
    };
    const notes = section("Notes & analysis");
    const updateScopeEditors = () => {
      const scanAll = this.plugin.settings.folderScope === "all";
      includeEditor.settingEl.hidden = scanAll;
      excludeEditor.settingEl.hidden = !scanAll;
    };
    new Setting(notes)
      .setName("Analysis scope")
      .addDropdown(dropdown => dropdown
        .addOptions({ include: "Include specific folders", all: "Scan all except excluded folders" })
        .setValue(this.plugin.settings.folderScope)
        .onChange(async value => {
          await this.plugin.updateSetting("folderScope", value);
          updateScopeEditors();
        }));
    const includeEditor = new Setting(notes)
      .setClass("auto-mood-setting-stacked")
      .setName("Include folders")
      .setDesc("Enter one vault-relative folder per line. Subfolders are included automatically. Use / for notes directly at the vault root. A blank list pauses note analysis.")
      .addTextArea((area) => area
        .setPlaceholder("Journal\nDaily Notes")
        .setValue(this.plugin.settings.includeFolders.join("\n"))
        .onChange(async (value) => {
          await this.plugin.updateFolderFilter("includeFolders", value);
        }));
    const excludeEditor = new Setting(notes)
      .setClass("auto-mood-setting-stacked")
      .setName("Exclude folders")
      .setDesc("Enter one vault-relative folder per line. Exclusions include subfolders. Use / for notes directly at the vault root. A blank list scans every eligible folder.")
      .addTextArea((area) => area
        .setPlaceholder("Work\nPrivate")
        .setValue(this.plugin.settings.excludeFolders.join("\n"))
        .onChange(async (value) => {
          await this.plugin.updateFolderFilter("excludeFolders", value);
        }));
    updateScopeEditors();
    let localDraft = (this.plugin.settings.localFolders || []).join("\n");
    new Setting(notes).setClass("auto-mood-setting-stacked").setName("Local-only folders")
      .setDesc("One included folder per line. A matching note keeps the entire day offline, including retries. You can also set mood-local-only: true in note properties. Save before adding private writing.")
      .addTextArea(area => area.setPlaceholder("Private").setValue(localDraft).onChange(value => { localDraft = value; }))
      .addButton(button => button.setButtonText("Save local rules").onClick(async () => {
        if (await this.plugin.updateSetting("localFolders", localDraft)) new Notice("Local-only folders saved.");
      }));
    new Setting(notes).setName("Hide fallback scores in trends").setDesc("Keep the full day history while filtering charts and summary cards.")
      .addToggle(toggle => toggle.setValue(Boolean(this.plugin.settings.hideFallbacks)).onChange(value => this.plugin.updateSetting("hideFallbacks", value)));
    new Setting(notes).setName("Sample long notes").setDesc("When the daily limit is reached, include the beginning, middle and end of longer notes. Off uses the beginning.")
      .addToggle(toggle => toggle.setValue(Boolean(this.plugin.settings.sampleLongNotes)).onChange(value => this.plugin.updateSetting("sampleLongNotes", value)));
    new Setting(notes).setName("Preview active note’s day").setDesc("View filtered text and sources without sending a request.")
      .addButton(button => button.setButtonText("Preview").onClick(() => this.plugin.previewActiveDay()));
    notes.createEl("p", {
      text: "Folder changes apply to future scans and reanalysis. Saved history is preserved; Analyze changed recalculates eligible dates. Remove older entries manually if you want to delete their previous results."
    });
    new Setting(notes)
      .setName("Ambiguous numeric dates")
      .setDesc("Choose how to read ambiguous filename dates. For example, Year–month–day reads 24-03-04 as March 4, 2024. Four-digit year-first dates and written month names are recognized automatically. Run Analyze changed notes to regroup affected days.")
      .addDropdown(dropdown => dropdown.addOptions({ skip: "Skip ambiguous dates", mdy: "Month–day–year", dmy: "Day–month–year", ymd: "Year–month–day" })
        .setValue(this.plugin.settings.numericDateOrder || "skip").onChange(async value => { await this.plugin.updateSetting("numericDateOrder", value); }));
    new Setting(notes)
      .setName("Analyze note changes automatically")
      .setDesc("Reanalyze the note's detected-date group after any included note changes.")
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.autoAnalyze)
        .onChange(async (value) => {
          await this.plugin.updateSetting("autoAnalyze", value);
        }));
    new Setting(notes)
      .setName("Analyze on startup")
      .setDesc("Check all detected-date groups after Obsidian starts. Unchanged source hashes are skipped.")
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.analyzeOnStartup)
        .onChange(async (value) => {
          await this.plugin.updateSetting("analyzeOnStartup", value);
        }));
    new Setting(notes)
      .setName("Analyze changed notes now")
      .addButton((button) => button.setButtonText("Run").setCta().onClick(() => {
        void this.plugin.analyzeAll({ force: false, forceGroq: false });
      }));
    const limits = notes.createEl("details");
    limits.createEl("summary", { text: "Advanced analysis limits" });
    for (const [name, key] of [["Wait after edits (ms)", "debounceMilliseconds"], ["Minimum characters", "minimumCharacters"], ["Maximum characters per day", "maxCharactersPerDay"]]) {
      const [min, max] = ANALYSIS_LIMITS[key];
      new Setting(limits).setName(name).setDesc("Whole number from " + min + " to " + max + ".")
        .addText(control => {
          const input = control.inputEl;
          input.type = "number";
          input.min = String(min);
          input.max = String(max);
          input.value = String(this.plugin.settings[key] ?? DEFAULT_SETTINGS[key]);
          input.setAttribute("aria-label", name);
          input.addEventListener("change", async () => {
            await this.plugin.updateSetting(key, input.value === "" ? NaN : Number(input.value));
            input.value = String(this.plugin.settings[key]);
          });
        });
    }
    const display = section("Dashboard");
    new Setting(display)
      .setName("Default dashboard range")
      .setDesc("Choose the range when opening the dashboard. Last used remembers your previous preset or custom dates.")
      .addDropdown(dropdown => dropdown.addOptions({
        last: "Last used", days7: "7 days", days14: "14 days", days30: "30 days", days60: "60 days",
        days90: "90 days", days180: "180 days", days365: "1 year", days0: "All"
      }).setValue(this.plugin.settings.defaultRange == null ? "last" : `days${this.plugin.settings.defaultRange}`)
        .onChange(async value => { await this.plugin.updateSetting("defaultRange", value === "last" ? null : Number(value.slice(4))); }));
    for (const [name, key] of [["Opening score scale", "trendScale"], ["Opening grouping", "trendGrouping"], ["Opening rolling average", "trendRolling"], ["Chart height", "trendHeight"]]) {
      new Setting(display).setName(name).addDropdown(dropdown => dropdown.addOptions(DASHBOARD_CHOICES[key])
        .setValue(this.plugin.settings[key] ?? DEFAULT_SETTINGS[key]).onChange(value => this.plugin.updateSetting(key, value)));
    }
    for (const [label, property] of [["Mood", "moodScore"], ["Energy", "energyScore"], ["Connection", "connectionScore"], ["Intensity", "intensityScore"]]) {
      new Setting(display).setName("Show " + label + " in trend")
        .addToggle(toggle => toggle.setValue(!this.plugin.hiddenTrendSeries.includes(property)).onChange(async visible => {
          const hidden = this.plugin.hiddenTrendSeries.filter(value => value !== property);
          if (!visible) hidden.push(property);
          await this.plugin.updateSetting("hiddenChartSeries", hidden);
        }));
    }
    for (const [key, name] of Object.entries(DASHBOARD_SECTIONS)) {
      new Setting(display).setName("Show " + name.toLowerCase()).addToggle(toggle => toggle
        .setValue(this.plugin.settings[key] !== false).onChange(value => this.plugin.updateSetting(key, value)));
    }
    const cloud = section("Cloud provider");
    const provider = this.plugin.provider;
    new Setting(cloud)
      .setName("API provider")
      .setDesc("Switching providers turns off cloud analysis until you enable it for the selected service.")
      .addDropdown(dropdown => dropdown.addOptions(Object.fromEntries([...PROVIDERS].map(([id, item]) => [id, item.name])))
        .setValue(this.plugin.providerId).onChange(async value => {
          const saving = this.plugin.updateSetting("provider", value);
          this.display();
          await saving;
        }));
    let keyInput;
    const keySetting = new Setting(cloud)
      .setName(`${provider.name} API key`)
      .setDesc(`Save to Obsidian secret storage (requires Obsidian 1.11.4+). The key is never saved in plugin data or notes. Desktop ${provider.env} takes precedence. Saving a key does not enable ${provider.name} or send notes.`)
      .addText(text => {
        keyInput = text;
        text.inputEl.type = "password";
        text.inputEl.autocomplete = "off";
        text.inputEl.spellcheck = false;
        text.inputEl.setAttribute("autocapitalize", "none");
        text.inputEl.setAttribute("aria-label", `${provider.name} API key`);
        text.inputEl.placeholder = `Paste a ${provider.name} API key`;
      })
      .addButton(button => button.setButtonText("Save key").onClick(() => {
        if (!keyInput.getValue().trim()) {
          new Notice(`Automatic Mood History: enter a ${provider.name} API key first.`);
          return;
        }
        if (this.plugin.setGroqKey(keyInput.getValue())) {
          keyInput.setValue("");
          new Notice(`Automatic Mood History: ${provider.name} key saved in Obsidian secret storage. Enable ${provider.name} analysis when you want to use it.`);
        }
      }))
      .addButton(button => button.setButtonText("Clear saved key").onClick(() => {
        if (this.plugin.setGroqKey("")) {
          keyInput.setValue("");
          new Notice(`Automatic Mood History: saved ${provider.name} key cleared. Any desktop ${provider.env} remains active.`);
        }
      }));
    if (typeof this.plugin.app?.secretStorage?.setSecret !== "function") {
      keySetting.setDesc(`Update to Obsidian 1.11.4 or newer to save a ${provider.name} key in Obsidian. Local analysis works without a key. You can also set ${provider.env}.`);
    }
    new Setting(cloud)
      .setName(`Enable ${provider.name} analysis`)
      .setDesc(`Only text from notes allowed by folder rules is sent to ${provider.name}. When ${provider.name} is off, fails or is paused, Morning Pages fallback scores new or changed writing. This setting is off by default.`)
      .addToggle((toggle) => toggle
        .setValue(this.plugin.settings.enableGroq)
        .onChange(async (value) => {
          await this.plugin.updateSetting("enableGroq", value);
        }));
    new Setting(cloud)
      .setName(`${provider.name} model`)
      .setDesc("Enter a model ID available to your API account.")
      .addText((text) => text
        .setValue(this.plugin.settings.model)
        .onChange(async (value) => {
          await this.plugin.updateSetting("model", value.trim() || provider.model);
        }));
    new Setting(cloud)
      .setName(`Retry fallback entries with ${provider.name}`)
      .setDesc(`Retry saved fallback results, including legacy entries using their original source notes. Successful cloud results are not rerun; missing sources and failed retries keep the existing result.`)
      .addButton((button) => button.setButtonText("Retry fallbacks").onClick(() => {
        void this.plugin.recoverFallbacksWithGroq();
      }));
    const history = section("History & storage");
    new Setting(history)
      .setName("Markdown history output")
      .setDesc("Monthly is the default and keeps one readable note per month with recovery records. Use Export months for existing history. Dashboard only creates no entry notes. Existing daily notes are preserved; Bases needs daily notes.")
      .addDropdown(dropdown => dropdown.addOptions({ daily: "Daily notes", monthly: "Monthly notes (recommended)", none: "Dashboard only" })
        .setValue(this.plugin.entryOutput).onChange(async value => {
          const saved = await this.plugin.updateSetting("entryOutput", value);
          dropdown.setValue(this.plugin.entryOutput);
          if (saved && value === "monthly") {
            try { new Notice(await this.plugin.exportMonthlyHistory()); }
            catch (error) { new Notice(`Automatic Mood History: ${error.message}`, 9000); }
          }
          if (saved && value === "daily") {
            try { await this.plugin.exportDailyHistory(); new Notice("Automatic Mood History: daily history exported. Existing notes were preserved."); }
            catch (error) { new Notice(`Automatic Mood History: ${error.message}`, 9000); }
          }
          if (saved && value === "none") {
            try { await this.plugin.ensureSupportFiles(); }
            catch (error) { new Notice(`Automatic Mood History: ${error.message}`, 9000); }
          }
        }));
    new Setting(history)
      .setName("Refresh monthly exports")
      .setDesc("Write already analyzed days to the Months folder. To add recent days, run Analyze changed notes now. Include the Months folder and plugin data in your backups; verify your sync service includes both.")
      .addButton(button => button.setButtonText("Export months").onClick(async () => {
        button.setDisabled(true).setButtonText("Exporting...");
        try { new Notice(await this.plugin.exportMonthlyHistory(), 9000); }
        catch (error) { new Notice(error.message, 12000); }
        finally { button.setDisabled(false).setButtonText("Export months"); }
      }));
    new Setting(history)
      .setName("Output folder")
      .setDesc("A nonempty vault-relative folder for generated history files.")
      .addText((text) => text.setValue(typeof this.plugin.settings.outputFolder === "string" ? this.plugin.settings.outputFolder : "")
        .onChange(async value => { await this.plugin.updateSetting("outputFolder", value); }));
    new Setting(history).setName("Restore from monthly notes")
      .setDesc("Recover saved records from existing monthly exports.")
      .addButton(button => button.setButtonText("Restore history").onClick(() => {
        void this.plugin.restoreMonthlyHistoryWithNotice();
      }));
    new Setting(history)
      .setName("Reset mood history")
      .setDesc("Clear all saved mood entries and rescan every note in your current analysis scope. Your settings, source notes and existing Markdown exports are kept.")
      .addButton((button) => button.setButtonText("Reset and rescan").onClick(async () => {
        if (!window.confirm("Clear all saved mood history and rescan with your current settings?")) return;
        try {
          await this.plugin.analyzeAll({ resetHistory: true, force: true });
        } catch (error) {
          new Notice("Automatic Mood History: reset and rescan could not finish. " + error.message, 9000);
        }
      }));
    const support = containerEl.createEl("footer", { cls: "auto-mood-settings-support" });
    support.createEl("p", {
      text: "If this plugin adds value for you and you would like to help support continued development, please use the button below:"
    });
    support.createEl("a", {
      cls: "auto-mood-settings-coffee",
      text: "Buy Me a Coffee",
      attr: { href: "https://buymeacoffee.com/remriel", target: "_blank", rel: "noopener noreferrer" }
    });
  }
}

module.exports = AutomaticMoodHistoryPlugin;
