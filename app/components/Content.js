import React from "react"
import {SectionContentList, SectionImage, SectionTitle, SectionUnderTitle} from "@/app/components/Section";
import {Info, Restricted, Warning} from "@/app/components/Rules";
export class ZakladniPojmy extends React.Component {
    render() {
        return (
            <div>
                <SectionImage
                    src="https://1246635211-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FTyWdRV9urfhbdduFnaQr%2Fuploads%2FMgAi17xiC7aJSbwlpiCd%2FZakladni_pojmy_edit.jpg?alt=media&token=b33cafb2-1ee7-4083-abf3-c4ed2098bf02"/>
                <br/>
                <div className="SqK9h">
                    <div className="npMb0">
                        <div className="Wuzi0">
                            <SectionTitle emoji="📘" name="ZÁKLADNÍ PRAVIDLA"/>
                            <div id="rp-roleplay">
                                <SectionUnderTitle title="RP | ROLEPLAY"/>
                                <Info info="Hraní za fiktivní postavu ve smyšleném herním světě."/>
                                <br/>
                                <Info info="Reagujeme na situace tak, jako v běžném životě."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="in-character">
                                <SectionUnderTitle title="IC │ IN CHARACTER"/>
                                <Info info="Jedná se o veškeré záležitosti, které se týkají věcí v herním světě."/>
                                <br/>
                                <Info info="Hráč v průběhu hry zůstává v roli své postavy a nepřenáší do hry své osobní názory, postoje nebo informace."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="out-of-character">
                                <SectionUnderTitle title="OOC │ OUT OF CHARACTER"/>
                                <Info info="Komunikace mezi hráči mimo roleplay."
                                      list={["Komunikace na Discordu atd..", "Všechno co se děje mimo hru."]}/>
                                <br/>
                                <br/>
                            </div>
                            <div id="command-me">
                                <SectionUnderTitle title="COMMAND - /ME"/>
                                <Info
                                    info="Příkaz nahrazuje animaci, která v hře není viditelná. Je používaná v 3. osobě v přítomném čase."/>
                                <br/>
                                <Restricted info="Je zakázáno zde sdělovat své myšlenky a pocity."/>
                                <br/>
                                <Warning info="PŘÍKLAD:" list={["/me otvírá peněženku", "/me dává krabici na stůl"]}/>
                                <br/>
                                <br/>
                            </div>
                            <div id="command-do">
                                <SectionUnderTitle title="COMMAND - /DO"/>
                                <Info
                                    info="Slouží k popisu vykonání činnosti s očekáváním reakce jiného hráče, popřípadě k širšímu popisu situace."/>
                                <br/>
                                <Restricted info="Je zakázáno:"
                                            list={["Lhaní do /do.", "Erpit /do za ostatní hráče.", "Zde projevovat své myšlenky a pocity."]}/>
                                <br/>
                                <Warning info="PŘÍKLAD:"
                                         list={["/do jaký je stav pacienta ?", "/do sedí fotka na ID card ?"]}/>
                                <br/>
                                <br/>
                            </div>
                            <div id="local-out-of-character">
                                <SectionUnderTitle title="LOOC │ LOCAL OUT OF CHARACTER"/>
                                <br/>
                                <Info
                                    info="Lokální chat, který se nachází přímo ve hře slouží výhradně pro sdělení důležitých informací - neslouží ke komunikaci a nadávkám!"/>
                                <br/>
                                <Warning info="PŘÍKLAD:"
                                         list={["V kolik hodin je restart ?", "Jdu si pro pití, vydržte chvilku."]}/>
                                <br/>
                                <br/>
                            </div>
                            <div id="command-try">
                                <SectionUnderTitle title="COMMAND - /try"/>
                                <Info info="Náhodné vygenerování odpovědi ANO nebo NE do /do."/>
                                <br/>
                                <Info info="Nelze pomocí /try rozhodovat o zdraví jiného hráče."/>
                                <br/>
                                <Warning info="Nelze pomocí /try rozhodovat o zdraví jiného hráče."
                                         list={["/do Krvácí z tržné rány na čele ? ", "/try"]}/>
                                <br/>
                                <br/>
                            </div>
                            <div id="metagaming">
                                <SectionUnderTitle title="METAGAMING"/>
                                <Info info="Je využití OOC informace v prospěch IC."/>
                                <br/>
                                <Info info="Stream Sniping je u nás brán taktéž jako metagaming."/>
                                <br/>
                                <Warning info="PŘÍKLAD:"
                                         list={["Oznámím kamarádům na Discordu, že mě někdo unáší, aby mi přišli na dané místo pomoct."]}/>
                                <br/>
                                <br/>
                            </div>
                            <div id="nabadani-k-metagamingu">
                                <SectionUnderTitle title="NABÁDÁNÍ K METAGAMINGU"/>
                                <Info
                                    info="Nabádání k metagamingu, tzn. vypisování informací, které se postavy nemají jak dozvědět, pokud nebyly součástí jejich RP."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="mixing">
                                <SectionUnderTitle title="MIXING"/>
                                <Info info="Mixování z OOC do IC"/>
                                <br/>
                                <Restricted info="Je zakázáno:"
                                            list={["Vyjadřování OOC pojmů do IC.", "Využívat informace z jedné postavy na druhou."]}/>
                                <br/>
                                <br/>
                            </div>
                            <div id="mixing-majetku">
                                <SectionUnderTitle title="MIXING MAJETKU"/>
                                <Restricted
                                    info="Je zakázáno přenášet jakkoli svůj majetek z jedné postavy na druhou."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="kill-on-sight">
                                <SectionUnderTitle title="KOS │ KILL ON SIGHT"/>
                                <Restricted info="Je zakázáno zabíjet hráče bez předešlé interakce na první pohled."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="vehicle-deathmatch">
                                <SectionUnderTitle title="VDM │ VEHICLE DEATHMATCH"/>
                                <Info info="Úmyslné / bezdůvodné narážení do okolních hráčů, vozidel a objektů."/>
                                <br/>
                                <Info info="Použití auta jako zbraň je povoleno, pokud k tomu má hráč pádný RP důvod."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="character-kill">
                                <SectionUnderTitle title="CK │ CHARACTER KILL"/>
                                <Info info="Usmrcení postavy nastálo a nelze už za ní hrát."/>
                                <br/>
                                <Info info="CK si schvaluje každý sám."/>
                                <br/>
                                <Warning info="VÝJIMKY:" list={
                                    ["Pokud hráč několikrát neschválí CK, je možné si založit support ticket.",
                                        "Na provedení CK schválené ticketem, máte 7 dní od schválení.",
                                        "CK je automaticky povolené na pozemku jiné nelegální organizace.",
                                        "CK je automaticky povolené na území/hoodu gangu.",
                                        "CK je automaticky povolené vaším Bossem frakce a dvouma pověřenýma lidma, které si určí sám Boss frakce.",
                                        "JailCK – Po dosažení 150ti odsezených let, je CK automaticky povolené soudem."
                                    ]
                                } dots="true"/>
                                <br/>
                                <br/>
                            </div>
                            <div id="player-kill">
                                <SectionUnderTitle title="PK │ PLAYER KILL"/>
                                <Info info="Na serveru se pravidlo PK nenachází."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="revenge-kill">
                                <SectionUnderTitle title="REVENGE KILL"/>
                                <Info
                                    info="Po Deadscreenu se lze mstít po 1 hodině a hráč je během toho povinný si řádně zaerpit své zranění."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="non-rp-driving">
                                <SectionUnderTitle title="NON RP DRIVING"/>
                                <Info
                                    info="Používání vozu neadekvátním nebo nepřiměřeným způsobem v podmínkách nevhodných k jízdě daným vozem."/>
                                <br/>
                                <Info
                                    info="Na serveru se nachází jak pravidlo NonRP driving tak script."/>
                                <br/>
                                <Warning info="PŘÍKLAD: " list={
                                    ["Je přísně zakázáno jezdit sportovním autě po horách atd.."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="non-rp-acting-failrp">
                                <SectionUnderTitle title="NONRP ACTING / FailRP"/>
                                <Info
                                    info="Je považováno veškeré RP, které nedává smysl a není reálné k uplynulé situaci."/>
                                <br/>
                                <Info
                                    info="Jedná se o případ, kdy se nechováte v RP tak, jak by jste se doopravdy měli chovat a neměli by jste vybočovat z hraní Vaší postavy."/>
                                <br/>
                                <Info
                                    info="Nutno se držet loru své postavy a její frakce, zkrátka RPit loajalitu. "/>
                                <br/>
                                <Restricted
                                    info="Je zakázáno zdržovat se na místě určeném pro nelegální aktivity (sběr/předěl drog, blackmarket) za účelem vyhledáváním konfliktů."/>
                                <br/>
                                <Restricted info="Je zakázáno vynášení informací z jiných discordů."/>
                                <br/>
                                <Restricted
                                    info="Je zakázáno RPení slavných či českých jmen - Zákaz používat česká jména jakožto František Krupička či Zdeněk Máchal. Taktéž platí zákaz RPit jména jako Cristiano Ronaldo, Lionel Messi či Lebron James atd."/>
                                <br/>
                                <Restricted info="Je zakázáno RPit šifrovaní telefonu."/>
                                <br/>
                                <Warning info="PŘÍKLAD: " list={
                                    ["/me Zabezpečuje cloud přes aplikaci TOR.",
                                        "/me Zadává IP Adresu 162.122.1245",
                                        "/me Zadává kód",
                                        "/me Po několikanásobném zadání špatného hesla se resetoval telefon a zneškodnila se aplikace, aktuální lokace se zaslala na cloud.",]
                                }/>
                                <br/>
                                <Restricted info="Je zakázáno přehrávání určitých videí a hudby viz. příklad"/>
                                <br/>
                                <Warning info="PŘÍKLAD: " list={
                                    ["NSFW obsah", "CZ/SK YouTubeři", "CZ/SK Interpreti"]
                                }/>
                                <br/>
                                <Restricted info="Je zakázáno spamování, bindování /carry"/>
                                <br/>
                                <Warning info="PŘÍKLAD: " list={
                                    ["/me bere/pokládá"]
                                }/>
                                <br/>
                                <Restricted info="Je zakázáno bindování INJURIES."/>
                                <br/>
                                <Warning info="PŘÍKLAD: " list={
                                    ["/me bouchl se o palubovku", "/do praštil se"]
                                }/>
                                <br/>
                            </div>
                            <br/>
                            <div id="g-signal">
                                <SectionUnderTitle title="G - SIGNAL"/>
                                <Info
                                    info="Lze použít tehdy, kdy se nacházíte na místě, kde je možné, že se v okolí nachází místní (NPC), které by vám zavolalo pomoc."/>
                                <br/>
                                <Restricted info="Je zakázáno zneužívat G-signál při únosu a podobných situacích."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="combat-log">
                                <SectionUnderTitle title="COMBAT LOG"/>
                                <Info
                                    info="Odpojení se z RP za účelem vyhnutí se nějaké interakce, např. únosu, vězení, atd.."/>
                                <br/>
                                <Info info="Ze serveru se lze odpojit po uplynutí 15 minut po RP akci."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="combat-comeback">
                                <SectionUnderTitle title="COMBAT COMEBACK"/>
                                <Restricted
                                    info="Je zakázáno navrácení se do probíhající RP akce, které se dotyčný hráč zúčastnil a byl v ní postřelen (“death screen”)"/>
                                <br/>
                                <Info info="Pravidlo platí pro všechny hráče !!"/>
                                <br/>
                                <br/>
                            </div>
                            <div id="fear-rp">
                                <SectionUnderTitle title="FEAR RP"/>
                                <Info
                                    info="Hráč se v každé životní situaci musí bát o ztrátu svého života, usmrcení nebo ublížení blízké osoby."/>
                                <br/>
                                <Info info="Strach RPíš pomocí voice-chatu či pomocí /me a /do."/>
                                <br/>
                                <Info info="Hráč musí mít strach z divokých zvířat (pes, puma, divoké prase)"/>
                                <br/>
                                <Warning info="PŘÍKLADY:" list={
                                    ["Vytažení zbraně nebo pokus o útěk, když je na vaši postavu namířená zbraň.",
                                        "Při únosu nebudete mít strach o svůj život.",
                                        "Z křehké servírky se stane z minuty na minutu ostřílená vražedkyně."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="fear-jail">
                                <SectionUnderTitle title="FEAR JAIL"/>
                                <Info
                                    info="Hráč má povinnost předvádět určitý strach vůči vězení, bude tedy dělat vše proto, aby ve vězení neskončil."/>
                                <br/>
                                <Warning info="PŘÍKLAD:" list={
                                    ["Nebudete státním složkám říkat, že chcete raději Jail než pokuty atd.."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="fear-job">
                                <SectionUnderTitle title="FEAR JOB"/>
                                <Info info="Hráč musí mít strach ze ztráty svého zaměstnání."/>
                                <br/>
                                <Info
                                    info="Strach ze státních a ozbrojených složek, kdy jsou hráči povinni adekvátně reagovat na RP situace se členy policejního sboru, zejména pokud jsou v nevýhodě. Respektovat je, spolupracovat s nimi a neignorovat je, pokud to RP situace nevyžaduje."/>
                                <br/>
                                <Warning info="PŘÍKLAD:" list={
                                    ["Hrozí vám několikaletý trest odnětí svobody a v případě spolupráce vám může být snížen. Fear RP je v tomto případě zvážení vypovídání a plná spolupráce s policií apod.."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="no-value-of-life">
                                <SectionUnderTitle title="NVL │ NO VALUE OF LIFE"/>
                                <Info info="Hráč si musí vážit svého života a musí erpit strach."/>
                                <br/>
                                <Warning info="PŘÍKLAD:" list={
                                    ["Uslyšíte střelbu zpovzdálí, nepoběžíte za ní, ale poběžíte na druhou stranu nebo se někde schováte."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="injuries">
                                <SectionUnderTitle title="INJURIES"/>
                                <Info info="Každý hráč je povinen řádně erpit své zranění."/>
                                <br/>
                                <Info info="Nelze erpit zranění za druhé hráče."/>
                                <br/>
                                <Warning info="PŘÍKLAD:" list={
                                    ["Pokud hráč byl postřelen a byl převezen místníma, je povinen si řádně zarpit své zranění a následně pomocí příkazu /911 zavolat PD, že se v nemocnici nachází osoba se střelným zraněním a vyčkat na příjezd PD."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="gross-rp">
                                <SectionUnderTitle title="GROSS RP"/>
                                <Info
                                    info="Jde o nechutné RP, které musí být schválené od všech hráčů které jsou během toho do akce zapojeni."/>
                                <br/>
                                <Info info="Je možné plně souhlas odvolat."/>
                                <br/>
                                <Info
                                    info="Výjimkou jsou nelegální frakce, kdy gross je mezi nimi automaticky povolený a nelze gross odvolat, pouze zmírnit."/>
                                <br/>
                                <Info info="Pod Gross také spadá SexRP a nelze bez souhlasu RPit."/>
                                <br/>
                                <Info
                                    info="Při mučení je možné vykonávat jen takové zranění, které se mohou zahojit, přišít, skrýt nebo jiným způsobem, který neovlivňuje běh RP hráče. Není možné vykonávat takové zranění, které by hráče nutilo si schválit CK -> forceCK pokud ho nemá dotyčný schválený."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="igross">
                                <SectionUnderTitle title="iGross"/>
                                <Info
                                    info="Toto pravidlo se týká výhradně nelegálních frakcí a skupin. (schválených i neschválených)."/>
                                <br/>
                                <Info
                                    info="V případě že se vám Gross zdá, byť příliš nechutný, můžete si požádat o zmírněni Grossu (ne o zrušení) a protistrana tak musí učinit."/>
                                <br/>
                                <Info
                                    info="Pokud jste členem nelegální frakce/skupinky a odchytí si vás konkurenční nelegální frakce, automaticky je povolený Gross i když nechcete."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="doba-v-cpz">
                                <SectionUnderTitle title="DOBA V CPZ"/>
                                <Info info="Maximální doba držení v CPZ je 6 hodin."/>
                                <br/>
                                <Warning info="VÝJIMKA:" list={
                                    ["Maximální dobu v CPZ lze prodloužit IC cestou pomocí DOJ."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="pravidla-unosu">
                                <SectionUnderTitle title="PRAVIDLA ÚNOSU"/>
                                <Info info="Maximální doba pro únos je 12 hodin."/>
                                <br/>
                                <Restricted info="Je zakázáno unášet hráče do interiéru na port."/>
                                <br/>
                                <Info info="S hráčem musí být během únosu neustále udržována interakce."/>
                                <br/>
                                <Info
                                    info="Po celou dobu únosu jste povinni obstarat unešené osobě dostatek jídla a pití."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="pravidlo-vykradani">
                                <SectionUnderTitle title="PRAVIDLO VYKRÁDÁNÍ"/>
                                <Info info="Maximální požadovaná částka za jednoho rukojmího je 20,000$"/>
                                <br/>
                                <Info info="Maximální cena celkově za všechny rukojmí je zastropována na 60,000$"/>
                                <br/>
                                <Restricted
                                    info="Je zakázáno započít vykrádání 30 minut před i po plánovaném restartu."/>
                                <br/>
                                <Restricted info="Nelze požadovat po PD lodě, vrtulníky či letadla."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="pravidlo-okradani">
                                <SectionUnderTitle title="PRAVIDLO OKRÁDÁNÍ"/>
                                <Restricted info="Zákaz okrádaní jakékoli státní složky o jejich výbavu."/>
                                <br/>
                                <Restricted
                                    info="Nelze nutit/vyžadovat po hráči, aby vám vybral/zaslal peníze z bankovního účtu."/>
                                <br/>
                                <Restricted
                                    info="Nelze nutit/vyžadovat po hráči, aby vám daroval/přepsal svůj majetek."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="powergaming">
                                <SectionUnderTitle title="POWERGAMING"/>
                                <Info
                                    info="Využívání nadlidských sil, využívání herní mechaniky, která nedávají v reálném světě smysl."/>
                                <br/>
                                <Info
                                    info="Zahrnuje pravidlo Asspullingu – vytažení velkých věcí z kapes, bez adekvátního zaRPení."/>
                                <br/>
                                <Warning info="PŘÍKLAD:" list={
                                    ["/me zvedá kamion a hází ho na něj."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="cop-baiting">
                                <SectionUnderTitle title="COP BAITING"/>
                                <Restricted info="Zákaz úmyslné provokace státních složek"/>
                                <br/>
                                <Warning info="PŘÍKLAD:" list={
                                    ["Troubení po státních složkách, Do cop baitingu spadá i úmyslné zapnutí vykrádačky a následný útěk."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="passive-roleplay">
                                <SectionUnderTitle title="PASSIVE ROLEPLAY"/>
                                <Info
                                    info="Každý hráč musí myslet na to, že na veřejných místech se musí erpit, že se zde mohou nacházet místní/NPC. Podle toho je nutné, zvážit své kroky které učiníte."/>
                                <br/>
                                <Warning info="Výjimkou jsou opuštěné lokace, hory, lesy, atd…"/>
                                <br/>
                                <Restricted info="Nelze zneužívat passive ve svůj prospěch."/>
                                <br/>
                                <Warning info="PŘÍKLAD:" list={
                                    ["Jsi zavřený v CPZ, není u tebe hráč a rozhodneš se jen tak odejít. Nelze odejít, jelikož na stanici je několik místních.", "PD zarpí v nemocnici u suspecta /do Hlídá ho místní security."]
                                }/>
                                <br/>
                                <br/>
                            </div>
                            <div id="poznavani-hracu">
                                <SectionUnderTitle title="POZNÁVÁNÍ HRÁČŮ"/>
                                <Info
                                    info="Poznávání hráčů dle hlasu, oblečení či vzhledu není možné, pokud jste s daným hráčem neměli dostatečnou interakci. Jako dostatečná interakce je brán vztah postav (rodina, kolega, partner, atd.) nebo dlouhodobé RP mezi postavami."/>
                                <br/>
                                <Info
                                    info="V případě, že chcete RPit poznání hráče, je nutné tuto interakci provést pomocí /do"/>
                                <br/>
                                <Restricted
                                    info="Zákaz poznávání příslušníků státních složek bez potvrzení z jejich strany pomocí /do."/>
                                <br/>
                                <Restricted
                                    info="Zakázáno poznávání hráčů dle sociálních sítí bez předchozí interakce."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="pravidla-pedu">
                                <SectionUnderTitle title="PRAVIDLA PEDŮ"/>
                                <Info info="Pravidla pro děti do věku 12 let:" list={[
                                    "Je zakázáno u sebe nosit a využívat zbraně, pakliže k tomu neodpovídají adekvátní RP důvody.",
                                    "Taktéž je zakázáno svévolně se pohybovat po neadekvátních místech, které nejsou určeny pro vaši postavu.",
                                    "Je zakázáno být zaměstnán.",
                                    "Zákaz jezdit v autě."
                                ]}/>
                                <br/>
                                <Info info="Pravidla pro psy:"
                                      list={["Je zakázáno nosit K9 vesty, pokud nejste součástí PD sboru."]}/>
                            </div>
                            <br/>
                            <br/>
                            <br/>
                        </div>
                    </div>
                </div>
                <div className="ylabg">
                    <SectionContentList/>
                </div>
            </div>
        )
    }
}

export class VseobecnaPravidla extends React.Component {
    render() {
        return (
            <div>
                <div className="SqK9h">
                    <div className="npMb0">
                        <div className="Wuzi0">
                            <SectionTitle emoji="📕" name="VŠEOBECNÁ PRAVIDLA PORTÁLU"/>
                            <div id="pravidla">
                                <SectionUnderTitle title="OBECNÁ"/>
                                <Info info="Na serveru se nenachází žádná safezóna."/>
                                <br/>
                                <Info info="Bugy, které se nemají vliv na váš prospěch se “erpí“"/>
                                <br/>
                                <Restricted info="Je přísně zakázáno vykrádat sklady státních složek."/>
                                <br/>
                                <Restricted
                                    info="Je přísně zakázáno zneužívat bugy ve svůj prospěch nebo využívat jakékoliv programy třetích stran."/>
                                <br/>
                                <Info
                                    info="Pro vypálení podniků či jiných nemovitostí je vaší povinností založit ticket kde vše důkladně rozepíšete a vyčkáte na schválení admin týmu. (Neschválené vypálení je trestáno banem)."/>
                                <br/>
                                <Info info="Maximální doba pro omezení nemovitosti po vypálení je stanovena na 4 dny."/>
                                <br/>
                                <Info
                                    info="Při raidování cizí vily je taktéž vaší povinností založit ticket a vyčkat na schválení."/>
                                <br/>
                                <Info
                                    info="Při raidování podniku / dílny je taktéž vaší povinností založit ticket a vyčkat na schválení."/>
                                <br/>
                                <Info info="Počet lidí v nelegální organizaci není početně omezen."/>
                                <br/>
                                <Restricted info='Korupce se na serveru nenachází - Tudíž ji je zakázáno "RPit".'/>
                                <br/>
                                <Info
                                    info="Je zakázáno zneužívat mechaniky hry, např. Bunnyhopping (spamování mezerníku), Spamování při mlácení, atp…"/>
                                <br/>
                                <br/>
                            </div>
                            <div id="multichar">
                                <SectionUnderTitle title="MULTICHAR"/>
                                <Info info="Lze mít postavu u legálních složek a zároveň u nelegální organizace."/>
                                <br/>
                                <Info info="Nelze hrát za více postav ve stejné frakci."/>
                                <br/>
                                <Info info="Nelze mít více postav ve více legálních/nelegálních frakcí."/>
                                <br/>
                                <Info info="Nelze RPit rodinného/známého příslušníka své druhé postavy."/>
                                <br/>
                                <Restricted
                                    info='Je přísně zakázané zneužívat switchování postav, za důvodem zvýhodnění jedné ze svých postav.'/>
                                <br/>
                                <br/>
                            </div>
                            <div id="hrani-za-pedy">
                                <SectionUnderTitle title="HRANÍ ZA PEDY"/>
                                <Info info="Pro hraní za PED je nutné si založit ticket na našem Discord serveru."/>
                                <br/>
                                <Info
                                    info="Nelze zneužívat mechaniky hry, která vůči pedům vzniká viz. Spamming, animace apod."/>
                                <br/>
                                <br/>
                            </div>
                            <div id="n-word">
                                <SectionUnderTitle title="NWORD"/>
                                <Info info="N-word mohou používat pouze gangy a to v hoodech či blízkém okolí."/>
                                <br/>
                                <Info info="N-word lze použít v případě: užití slangu, beefu aj."/>
                                <br/>
                                <Restricted
                                    info='Je zakázano použít N-word v rasistickém podtextu.'/>
                                <br/>
                                <Restricted
                                    info='Je zakázano použít český výraz viz „negr, negře“ aj.'/>
                                <br/>
                                <br/>
                            </div>
                            <div id="pvp-pravidla">
                                <SectionUnderTitle title="PVP PRAVIDLA"/>
                                <Info info="Střelba z neprůstřelných vozidel je zakázána."/>
                                <br/>
                                <Info info="Střelba z vozidel s otevřenou kapotou či kufrem je zakázáno."/>
                                <br/>
                                <Info info="Spamování pěstního útoku je zakázano. Viz. zneužívání mechaniky hry."/>
                                <br/>
                                <Info info="Zákaz používání tazeru při PVP."/>
                                <br/>
                                <Info info="Zákaz zneužívání animací při PVP, např. prone, atp..."/>
                                <br/>
                            </div>
                            <div id="pravidlo-inventare">
                                <SectionUnderTitle title="PRAVIDLO INVENTÁŘE"/>
                                <Info
                                    info="Veškeré věci co má osoba u sebe, má u sebe, nelze RPit pomocí /me že se předmět nachází někde jinde."/>
                                <br/>
                                <br/>
                                <br/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="ylabg">
                    <SectionContentList/>
                </div>
            </div>
    )
    }
}