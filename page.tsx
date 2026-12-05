import { Page, Section, Text, Rows, Quote, Steps, TableOfContents, Properties, NumberedList, Callout } from "grok/canvas";

type U = { says: string; key: string; ot: string; nt: string; luke: string };
const Unit = ({ u }: { u: U }) => (
  <Rows
    rows={[
      { lead: "Says", title: "What it says", detail: u.says },
      { lead: "Key", title: "Key verses", detail: u.key },
      { lead: "OT", title: "Old Testament background", detail: u.ot },
      { lead: "NT", title: "Across the New Testament", detail: u.nt },
      { lead: "Luke", title: "Sermon on the Plain", detail: u.luke },
    ]}
  />
);

export default function App() {
  return (
    <Page
      width="column"
      title="The life of Jesus Christ and the Sermon on the Mount"
      summary="A distillation of the four Gospels on the life of Jesus, how the Old Testament points to him, and the Sermon on the Mount (Matthew 5 to 7, with Luke 6) section by section. Scripture is quoted from the World English Bible (public domain), with every quotation checked by script against the saved text."
      sources={["https://ebible.org/Scriptures/eng-web_vpl.zip", "https://ebible.org/web/", "https://www.newadvent.org/fathers/16011.htm", "https://www.newadvent.org/fathers/200115.htm", "https://www.newadvent.org/fathers/0714.htm", "https://ccel.org/ccel/calvin/calcom31/calcom31.ix.xli.html", "https://ccel.org/ccel/anonymous/westminster3/westminster3.i.xxiv.html", "https://www.vatican.va/archive/ENG0015/__P6W.HTM", "https://www.gutenberg.org/ebooks/43302"]}
    >
      <TableOfContents
        items={[
          { label: "The short version", id: "short" },
          { label: "The life of Jesus across the Gospels", id: "life" },
          { label: "His teaching, parables and signs", id: "teaching" },
          { label: "How the four Gospels differ", id: "gospels" },
          { label: "How the Old Testament points to him", id: "ot" },
          { label: "The Sermon on the Mount", id: "sermon" },
          { label: "How Christians have read the Sermon", id: "readings" },
          { label: "The core", id: "core" },
          { label: "Translation, method and gaps", id: "method" },
        ]}
      />

      <Section heading="The short version" id="short">
        <Callout lead="In the Gospels' own words">
          “The Word became flesh and lived among us. We saw his glory, such glory as of the only born Son of the Father, full of grace and truth.” (John 1:14)
        </Callout>
        <Rows
          rows={[
            { lead: "1", title: "He is the one the Scriptures were about", detail: "Jesus reads the Law, the Prophets and the Psalms as written “concerning me” (Luke 24:44), and the Gospels tell his life as their fulfilment." },
            { lead: "2", title: "He announced and brought the Kingdom", detail: "“The time is fulfilled, and God’s Kingdom is at hand! Repent, and believe in the Good News.” (Mark 1:15). His healings, forgiveness of sins and table fellowship with sinners are its signs." },
            { lead: "3", title: "He came to die and rise", detail: "“to give his life as a ransom for many” (Mark 10:45). All four Gospels give their longest space to his last week, his cross and the empty tomb." },
            { lead: "4", title: "The Sermon is the life of the Kingdom", detail: "It begins with blessing on the poor in spirit, not with demands, and ends with a call to hear “these words of mine” and do them (Matthew 7:24)." },
            { lead: "5", title: "He fulfils the Law; he does not abolish it", detail: "“I didn’t come to destroy, but to fulfill.” (Matthew 5:17). The six “But I tell you” sayings carry the commandments into the heart: anger, lust, oaths, retaliation and love of enemies." },
            { lead: "6", title: "Its centre is the Father", detail: "“Your Father” runs through the Sermon. Giving, prayer and fasting are for the Father who sees in secret, and the Lord’s Prayer and the call to “seek first God’s Kingdom” (Matthew 6:33) sit at its heart." },
          ]}
        />
      </Section>

      <Section heading="The life of Jesus across the Gospels" id="life">
        <Steps
          steps={[
            { title: "The Word before all things", detail: "John begins before creation: “In the beginning was the Word, and the Word was with God, and the Word was God.” (John 1:1). Matthew traces his line from Abraham (Matthew 1:1-17), Luke back to Adam (Luke 3:23-38). Mark starts with John the Baptist (Mark 1:1-8)." },
            { title: "Birth and childhood", detail: "Matthew tells it from Joseph's side: the angel's dream, Immanuel, the Magi, the flight to Egypt (Matthew 1:18-2:23). Luke tells it from Mary's: the annunciation, the Magnificat, the manger and the shepherds, Simeon and Anna (Luke 1:26-2:40). At twelve he is found in the temple: “Didn’t you know that I must be in my Father’s house?” (Luke 2:49)." },
            { title: "Baptism", detail: "In the Jordan, the Spirit descends and the Father speaks: “This is my beloved Son, with whom I am well pleased.” (Matthew 3:17; Mark 1:9-11; Luke 3:21-22). In John, the Baptist testifies: “Behold, the Lamb of God, who takes away the sin of the world!” (John 1:29)." },
            { title: "Temptation", detail: "Forty days in the wilderness (Matthew 4:1-11; Mark 1:12-13; Luke 4:1-13). He answers each temptation from Deuteronomy: “Man shall not live by bread alone” (Matthew 4:4, from Deuteronomy 8:3), then Deuteronomy 6:16 and 6:13." },
            { title: "Galilean ministry", detail: "He preaches the Kingdom (Mark 1:14-15), calls fishermen (Mark 1:16-20) and the Twelve (Mark 3:13-19), and reads Isaiah 61 in Nazareth: “Today, this Scripture has been fulfilled in your hearing.” (Luke 4:21). John records his first sign at Cana (John 2:1-11)." },
            { title: "Confession and transfiguration", detail: "At Caesarea Philippi Peter confesses, “You are the Christ, the Son of the living God.” (Matthew 16:16; Mark 8:27-30; Luke 9:18-21). Jesus then begins to foretell his death and rising (Mark 8:31; 9:31; 10:33-34). On the mountain he is transfigured with Moses and Elijah (Matthew 17:1-8; Mark 9:2-8; Luke 9:28-36)." },
            { title: "To Jerusalem", detail: "“He intently set his face to go to Jerusalem” (Luke 9:51). He enters on a donkey (Matthew 21:1-11; Mark 11:1-11; Luke 19:28-40; John 12:12-19), clears the temple (Mark 11:15-17), and teaches daily there, including the great commandments (Mark 12:28-34)." },
            { title: "The Last Supper", detail: "At Passover he gives the bread and cup as his body and the blood of the covenant (Matthew 26:26-29; Mark 14:22-25; Luke 22:14-20; also 1 Corinthians 11:23-26). John records the foot washing and the new commandment: “love one another. Just as I have loved you” (John 13:34), and the farewell discourses and prayer (John 14-17)." },
            { title: "The passion", detail: "Gethsemane: “not what I desire, but what you desire.” (Mark 14:36). Betrayal, arrest, trials before the council and Pilate (Mark 14:43-15:15; John 18:1-19:16). He is crucified (Matthew 27:32-56; Mark 15:21-41; Luke 23:26-49; John 19:17-37). From the cross: “Father, forgive them, for they don’t know what they are doing.” (Luke 23:34), and “It is finished.” (John 19:30). He is buried by Joseph of Arimathea (Mark 15:42-47; John 19:38-42)." },
            { title: "Resurrection", detail: "On the first day of the week the women find the tomb empty (Matthew 28:1-10; Mark 16:1-8; Luke 24:1-12; John 20:1-18): “He is not here, for he has risen, just like he said.” (Matthew 28:6). He appears to Mary Magdalene, the disciples on the Emmaus road (Luke 24:13-35), the Eleven and Thomas (John 20:19-29), and by the sea (John 21). Paul lists the witnesses (1 Corinthians 15:3-8)." },
            { title: "Commission and ascension", detail: "“Go and make disciples of all nations” (Matthew 28:19), with the promise “I am with you always, even to the end of the age.” (Matthew 28:20). He is taken up into heaven near Bethany (Luke 24:50-51; Acts 1:9-11), and the angels promise he will come again in the same way (Acts 1:11)." },
          ]}
        />
      </Section>

      <Section heading="His teaching, parables and signs" id="teaching">
        <Section heading="Key teachings">
          <Rows
            rows={[
              { title: "The two great commandments", detail: "Love God with all your heart, soul, mind and strength (Deuteronomy 6:4-5) and your neighbour as yourself (Leviticus 19:18): “There is no other commandment greater than these.” (Mark 12:31)." },
              { title: "New birth and the love of God", detail: "To Nicodemus: “unless one is born anew, he can’t see God’s Kingdom.” (John 3:3), and “For God so loved the world, that he gave his only born Son” (John 3:16)." },
              { title: "The “I am” sayings in John", detail: "Bread of life (John 6:35), light of the world (John 8:12), the door (John 10:9), the good shepherd (John 10:11), the resurrection and the life (John 11:25), the way, the truth and the life (John 14:6), the true vine (John 15:1). “Before Abraham came into existence, I AM.” (John 8:58)." },
              { title: "Servanthood and the cross", detail: "“Whoever wants to come after me, let him deny himself, and take up his cross, and follow me.” (Mark 8:34). The greatest is the servant of all (Mark 10:43-45)." },
              { title: "Forgiveness", detail: "Seventy times seven (Matthew 18:21-22) and the unforgiving servant (Matthew 18:23-35). He forgives sins on his own authority (Mark 2:5-12)." },
            ]}
          />
        </Section>
        <Section heading="Parables">
          <Rows
            rows={[
              { title: "The sower", detail: "The word sown on four soils (Matthew 13:1-23; Mark 4:1-20; Luke 8:4-15)." },
              { title: "Mustard seed, leaven, treasure, pearl", detail: "The Kingdom starts small and is worth everything (Matthew 13:31-33, 44-46; Mark 4:30-32)." },
              { title: "The good Samaritan", detail: "Asked “who is my neighbor?”, he tells of a Samaritan who showed mercy (Luke 10:25-37)." },
              { title: "Lost sheep, lost coin, lost son", detail: "The Father's joy over one sinner who repents (Luke 15)." },
              { title: "The Pharisee and the tax collector", detail: "“God, be merciful to me, a sinner!” (Luke 18:13)." },
              { title: "The wicked tenants", detail: "The vineyard owner sends his beloved son; “The stone which the builders rejected” (Mark 12:10, from Psalm 118:22)." },
              { title: "Readiness and judgment", detail: "The ten virgins, the talents, and the sheep and goats: “because you did it to one of the least of these my brothers, you did it to me.” (Matthew 25:40)." },
            ]}
          />
        </Section>
        <Section heading="Miracles and signs">
          <Rows
            rows={[
              { title: "Over nature", detail: "Stilling the storm (Mark 4:35-41); walking on the sea (Matthew 14:22-33; Mark 6:45-52; John 6:16-21); feeding the five thousand, the one miracle in all four Gospels (Matthew 14:13-21; Mark 6:30-44; Luke 9:10-17; John 6:1-14); water into wine (John 2:1-11)." },
              { title: "Healing", detail: "The leper (Mark 1:40-45), the paralytic let down through the roof (Mark 2:1-12), the centurion's servant (Matthew 8:5-13; Luke 7:1-10), blind Bartimaeus (Mark 10:46-52), the man born blind (John 9)." },
              { title: "Over evil spirits", detail: "The man in the Capernaum synagogue (Mark 1:21-28) and the Gerasene demoniac (Mark 5:1-20)." },
              { title: "Over death", detail: "Jairus' daughter (Mark 5:21-43), the widow's son at Nain (Luke 7:11-17), and Lazarus: “I am the resurrection and the life.” (John 11:25; 11:1-44)." },
            ]}
          />
        </Section>
      </Section>

      <Section heading="How the four Gospels differ" id="gospels">
        <Rows
          rows={[
            { lead: "Matthew", title: "The King and the fulfilment of Scripture", detail: "Opens with the genealogy of “Jesus Christ, the son of David, the son of Abraham” (Matthew 1:1). Repeats that events happened so that what the prophets spoke might be fulfilled (for example Matthew 1:22; 2:15). Gathers the teaching into five great discourses: the Sermon (5-7), the mission (10), parables (13), the community (18) and the end (24-25)." },
            { lead: "Mark", title: "The suffering Son of God, in haste", detail: "The shortest. It begins at the baptism, moves quickly from scene to scene, and Jesus often tells those he heals to keep silent (for example Mark 1:44). About a third of the book is the final week. The oldest manuscripts end at Mark 16:8; the World English Bible prints 16:9-20." },
            { lead: "Luke", title: "An orderly account; the Saviour of the lowly", detail: "Written “in order” for Theophilus (Luke 1:3). It alone has the shepherds, the Good Samaritan, the prodigal son and Zacchaeus. It stresses prayer, the Holy Spirit, women, the poor and outsiders, and a long journey to Jerusalem (from Luke 9:51). Acts continues it." },
            { lead: "John", title: "The Word made flesh", detail: "Opens before creation (John 1:1-14). Built around signs and long discourses, with the “I am” sayings. It names three Passovers (John 2:13; 6:4; 11:55) and places the temple cleansing early (John 2:13-17). Its purpose: “that you may believe that Jesus is the Christ, the Son of God, and that believing you may have life in his name.” (John 20:31)." },
            { lead: "Together", title: "Shared and distinct", detail: "Matthew, Mark and Luke share much of their material and order. John is largely distinct, with a different arrangement and much teaching found nowhere else. The Sermon on the Mount is Matthew's; Luke has a shorter parallel delivered on “a level place” (Luke 6:17), and other parts of the Sermon appear elsewhere in Luke (for example the Lord's Prayer in Luke 11:2-4)." },
          ]}
        />
      </Section>

      <Section heading="How the Old Testament points to him" id="ot" caption="Old Testament passage, then where the New Testament applies it to Jesus.">
        <Section heading="Prophecies">
          <Rows
            rows={[
              { title: "The offspring of the woman", detail: "“He will bruise your head, and you will bruise his heel.” (Genesis 3:15). Long read in the Church as the first promise of the Redeemer." },
              { title: "Blessing to all nations through Abraham's offspring", detail: "Genesis 12:3 and 22:18; applied to Christ in Galatians 3:8 and 3:16." },
              { title: "A prophet like Moses", detail: "Deuteronomy 18:15; applied in Acts 3:22." },
              { title: "David's son and an everlasting throne", detail: "2 Samuel 7:12-16 and Isaiah 9:6-7; the angel to Mary: “he will reign over the house of Jacob forever” (Luke 1:33)." },
              { title: "The virgin and Immanuel", detail: "Isaiah 7:14; Matthew 1:23." },
              { title: "Born in Bethlehem", detail: "“But you, Bethlehem Ephrathah ... out of you one will come out to me who is to be ruler in Israel” (Micah 5:2); Matthew 2:6." },
              { title: "The voice in the wilderness and the messenger", detail: "Isaiah 40:3 and Malachi 3:1; applied to John the Baptist in Mark 1:2-3." },
              { title: "Good news to the poor", detail: "Isaiah 61:1-2, read by Jesus in Nazareth (Luke 4:18-21)." },
              { title: "The king on a donkey", detail: "Zechariah 9:9; Matthew 21:5 and John 12:15." },
              { title: "The suffering servant", detail: "“But he was pierced for our transgressions. He was crushed for our iniquities.” (Isaiah 53:5). Philip explains Isaiah 53 as good news of Jesus (Acts 8:32-35)." },
              { title: "The forsaken righteous one", detail: "Psalm 22: the cry of 22:1 on the cross (Matthew 27:46; Mark 15:34), and the garments divided by lot, 22:18 (John 19:24)." },
              { title: "The pierced one", detail: "Zechariah 12:10; John 19:37." },
              { title: "The Son of Man on the clouds", detail: "Daniel 7:13-14; Jesus before the high priest (Mark 14:62)." },
              { title: "The Lord at God's right hand", detail: "Psalm 110:1, which Jesus himself raises (Mark 12:35-37); and the priest forever after the order of Melchizedek, Psalm 110:4 (Hebrews 7)." },
              { title: "A new covenant", detail: "Jeremiah 31:31-34; the cup of the new covenant (Luke 22:20) and Hebrews 8." },
            ]}
          />
        </Section>
        <Section heading="Types and patterns">
          <Rows
            rows={[
              { title: "Isaac and the ram", detail: "“God will provide himself the lamb for a burnt offering, my son.” (Genesis 22:8)." },
              { title: "The Passover lamb", detail: "Exodus 12; “Behold, the Lamb of God” (John 1:29); “Christ, our Passover, has been sacrificed in our place.” (1 Corinthians 5:7); no bone broken (Exodus 12:46; John 19:36)." },
              { title: "Manna", detail: "Exodus 16; “I am the bread of life.” (John 6:35; 6:31-35)." },
              { title: "The bronze serpent", detail: "Numbers 21:8-9; “As Moses lifted up the serpent in the wilderness, even so must the Son of Man be lifted up” (John 3:14)." },
              { title: "Jonah", detail: "Three days and nights in the fish (Jonah 1:17); the sign of Jonah (Matthew 12:40)." },
              { title: "Adam", detail: "Christ as the last Adam, bringing life where the first brought death (Romans 5:12-21; 1 Corinthians 15:22, 45)." },
              { title: "Jesus' own reading", detail: "On the Emmaus road, “Beginning from Moses and from all the prophets, he explained to them in all the Scriptures the things concerning himself.” (Luke 24:27)." },
            ]}
          />
        </Section>
      </Section>

      <Section heading="The Sermon on the Mount" id="sermon" caption="Matthew 5:1-7:29, with the parallels in Luke's Sermon on the Plain (Luke 6:17-49).">
        <Text>Setting: “Seeing the multitudes, he went up onto the mountain. When he had sat down, his disciples came to him.” (Matthew 5:1). It closes with the crowds astonished, “for he taught them with authority, and not like the scribes.” (Matthew 7:29). As Moses received the Law on a mountain (Exodus 19-20), Jesus gives his teaching from a mountain, speaking in his own name: “But I tell you.”</Text>

        <Section heading="1. The Beatitudes (5:3-12)">
          <Unit u={{
            says: "Eight blessings on those whom the world counts least: the poor in spirit, mourners, the gentle, the hungry for righteousness, the merciful, the pure in heart, peacemakers and the persecuted. The first and eighth share one promise, the Kingdom of Heaven. Then a direct word to the disciples: blessed are you when you are persecuted for my sake.",
            key: "“Blessed are the poor in spirit, for theirs is the Kingdom of Heaven.” (Matthew 5:3). “Blessed are the pure in heart, for they shall see God.” (Matthew 5:8). “Blessed are the peacemakers, for they shall be called children of God.” (Matthew 5:9).",
            ot: "Isaiah 61:1-3 (good news to the poor, comfort for those who mourn). “But the humble shall inherit the land” (Psalm 37:11), the source of 5:5. Clean hands and a pure heart ascend the Lord's hill (Psalm 24:3-4).",
            nt: "“Didn’t God choose those who are poor in this world to be rich in faith, and heirs of the Kingdom” (James 2:5). Blessed if you suffer for righteousness' sake (1 Peter 3:14) or are insulted for the name of Christ (1 Peter 4:14). Christ himself is “gentle and humble in heart” (Matthew 11:29).",
            luke: "Four blessings and four woes, in the second person: “Blessed are you who are poor, for God’s Kingdom is yours.” (Luke 6:20) and “But woe to you who are rich!” (Luke 6:24). Luke 6:20-26.",
          }} />
        </Section>

        <Section heading="2. Salt and light (5:13-16)">
          <Unit u={{
            says: "The disciples are what they are by his word: salt that must keep its flavour, light that must not be hidden. The aim of their good works is not their own glory but the Father's.",
            key: "“You are the light of the world. A city located on a hill can’t be hidden.” (Matthew 5:14). “let your light shine before men, that they may see your good works and glorify your Father who is in heaven.” (Matthew 5:16).",
            ot: "Salt with every offering, “the salt of the covenant of your God” (Leviticus 2:13). Israel's servant as “a light to the nations” (Isaiah 49:6; 42:6), and the mountain of the Lord's house raised above the hills (Isaiah 2:2-3).",
            nt: "Jesus is himself “the light of the world” (John 8:12). Believers “are seen as lights in the world” (Philippians 2:15) and walk “as children of light” (Ephesians 5:8); speech “seasoned with salt” (Colossians 4:6).",
            luke: "Not in the Sermon on the Plain. Salt appears in Luke 14:34-35 and the lamp in Luke 8:16 and 11:33.",
          }} />
        </Section>

        <Section heading="3. Fulfilling the Law (5:17-20)">
          <Unit u={{
            says: "Jesus has not come to abolish the Law and the Prophets but to fulfil them; not the smallest letter passes until all is accomplished. The righteousness of his disciples must exceed that of the scribes and Pharisees.",
            key: "“Don’t think that I came to destroy the law or the prophets. I didn’t come to destroy, but to fulfill.” (Matthew 5:17). “unless your righteousness exceeds that of the scribes and Pharisees, there is no way you will enter into the Kingdom of Heaven.” (Matthew 5:20).",
            ot: "The promised new covenant writes the law on the heart (Jeremiah 31:33); the delight in the law of Psalm 119; the prophets' call for mercy over ritual (Hosea 6:6, which Jesus quotes in Matthew 9:13).",
            nt: "“Do we then nullify the law through faith? May it never be! No, we establish the law.” (Romans 3:31). “Love therefore is the fulfillment of the law.” (Romans 13:10; Galatians 5:14). The righteousness is a gift as well as a call: “Christ is the fulfillment of the law for righteousness to everyone who believes.” (Romans 10:4). James: whoever stumbles in one point “has become guilty of all” (James 2:10).",
            luke: "Not in Luke 6. Compare “it is easier for heaven and earth to pass away, than for one tiny stroke of a pen in the law to fall.” (Luke 16:17).",
          }} />
        </Section>

        <Section heading="4. The six antitheses (5:21-48)">
          <Rows
            rows={[
              { lead: "Anger", title: "You shall not murder (5:21-26)", detail: "Anger and contempt already stand under judgment; reconciliation with a brother comes before the gift at the altar (Matthew 5:23-24). From Exodus 20:13. Compare “whoever hates his brother is a murderer” (1 John 3:15) and James 1:19-20." },
              { lead: "Lust", title: "You shall not commit adultery (5:27-30)", detail: "“everyone who gazes at a woman to lust after her has committed adultery with her already in his heart.” (Matthew 5:28). From Exodus 20:14 and the tenth commandment (Exodus 20:17)." },
              { lead: "Divorce", title: "A certificate of divorce (5:31-32)", detail: "Deuteronomy 24:1 had regulated divorce; Jesus allows it only “for the cause of sexual immorality” (Matthew 5:32). He returns to creation in Matthew 19:3-9 (Genesis 2:24); Paul passes on the Lord's charge in 1 Corinthians 7:10-11; Luke 16:18." },
              { lead: "Oaths", title: "You shall not make false vows (5:33-37)", detail: "From Leviticus 19:12, Numbers 30:2 and Deuteronomy 23:21. “But let your ‘Yes’ be ‘Yes’ and your ‘No’ be ‘No.’” (Matthew 5:37). James repeats it almost word for word (James 5:12)." },
              { lead: "Retaliation", title: "An eye for an eye (5:38-42)", detail: "From Exodus 21:24, Leviticus 24:20 and Deuteronomy 19:21, a limit on vengeance given to judges. “But I tell you, don’t resist him who is evil; but whoever strikes you on your right cheek, turn to him the other also.” (Matthew 5:39). Paul: “Repay no one evil for evil.” (Romans 12:17-21). Peter points to Christ: “When he was cursed, he didn’t curse back.” (1 Peter 2:23). Luke 6:29-30." },
              { lead: "Enemies", title: "Love your neighbour (5:43-48)", detail: "Leviticus 19:18 commands love of neighbour; the words “hate your enemy” are not in the Law's text. “love your enemies, bless those who curse you, do good to those who hate you, and pray for those who mistreat you and persecute you” (Matthew 5:44). The goal: “Therefore you shall be perfect, just as your Father in heaven is perfect.” (Matthew 5:48), echoing “You shall be holy; for I, Yahweh your God, am holy.” (Leviticus 19:2). Luke has “be merciful, even as your Father is also merciful.” (Luke 6:36). Christ prays for those who crucify him (Luke 23:34), and Paul says God loved us “while we were yet sinners” (Romans 5:8)." },
            ]}
          />
        </Section>

        <Section heading="5. Giving, prayer and fasting (6:1-8, 16-18)">
          <Unit u={{
            says: "Three acts of devotion, each with the same pattern: not as the hypocrites, to be seen by people, but in secret before the Father, who will reward. Prayer is not heaping up words, “for your Father knows what things you need before you ask him.” (Matthew 6:8).",
            key: "“don’t let your left hand know what your right hand does” (Matthew 6:3). “enter into your inner room, and having shut your door, pray to your Father who is in secret” (Matthew 6:6). “anoint your head and wash your face” (Matthew 6:17).",
            ot: "Open-handed giving to the poor (Deuteronomy 15:7-11). “Come, my people, enter into your rooms, and shut your doors behind you.” (Isaiah 26:20). The fast the Lord chooses: “to let the oppressed go free” (Isaiah 58:6).",
            nt: "The early church prayed and fasted before sending out Barnabas and Saul (Acts 13:2-3). The Spirit cries “Abba, Father!” in believers' hearts (Galatians 4:6).",
            luke: "Not in Luke 6. Luke's Jesus warns against the scribes' long prayers for show (Luke 20:46-47).",
          }} />
        </Section>

        <Section heading="6. The Lord's Prayer (6:9-15)">
          <Unit u={{
            says: "The pattern prayer: first God's name, Kingdom and will; then our bread, our forgiveness and our deliverance. Jesus adds one comment, on forgiveness.",
            key: "“Our Father in heaven, may your name be kept holy. Let your Kingdom come. Let your will be done on earth as it is in heaven. Give us today our daily bread. Forgive us our debts, as we also forgive our debtors. Bring us not into temptation, but deliver us from the evil one.” (Matthew 6:9-13). “For if you forgive men their trespasses, your heavenly Father will also forgive you.” (Matthew 6:14).",
            ot: "God sanctifying his great name (Ezekiel 36:23); manna given day by day (Exodus 16:4); God as Father of his people (Isaiah 63:16).",
            nt: "Luke's shorter form, given when a disciple asks “Lord, teach us to pray” (Luke 11:1-4). Jesus prays “not what I desire, but what you desire” in Gethsemane (Mark 14:36). “even as Christ forgave you, so you also do.” (Colossians 3:13).",
            luke: "Not in Luke 6; see Luke 11:2-4. The World English Bible prints the closing doxology in Matthew 6:13 (“For yours is the Kingdom, the power, and the glory forever. Amen.”), which many manuscripts lack.",
          }} />
        </Section>

        <Section heading="7. Treasure and worry (6:19-34)">
          <Unit u={{
            says: "Store treasure in heaven, keep the eye single, serve one master. Do not be anxious for food or clothing: the Father feeds the birds and clothes the lilies. Seek his Kingdom first, and live one day at a time.",
            key: "“for where your treasure is, there your heart will be also.” (Matthew 6:21). “You can’t serve both God and Mammon.” (Matthew 6:24). “But seek first God’s Kingdom and his righteousness; and all these things will be given to you as well.” (Matthew 6:33).",
            ot: "“He who has a generous eye will be blessed” (Proverbs 22:9), background for the sound eye of 6:22. God feeds the young ravens (Psalm 147:9); Solomon's splendour (1 Kings 10).",
            nt: "“In nothing be anxious” (Philippians 4:6); “casting all your worries on him, because he cares for you.” (1 Peter 5:7); the love of money (1 Timothy 6:10, 17-19); be content, for he has said “I will in no way leave you” (Hebrews 13:5).",
            luke: "Not in Luke 6. Luke has the rich fool and the ravens and lilies (Luke 12:13-34) and the two masters (Luke 16:13).",
          }} />
        </Section>

        <Section heading="8. Judging (7:1-6)">
          <Unit u={{
            says: "Do not judge, for the measure you use will be used on you. Remove the beam from your own eye first; then you can help your brother. Yet discernment remains: do not throw what is holy to dogs.",
            key: "“Don’t judge, so that you won’t be judged.” (Matthew 7:1). “First remove the beam out of your own eye, and then you can see clearly to remove the speck out of your brother’s eye.” (Matthew 7:5).",
            ot: "Judge your neighbour in righteousness, without partiality (Leviticus 19:15).",
            nt: "“you are without excuse, O man, whoever you are who judge.” (Romans 2:1). “Who are you to judge another?” (James 4:12; Romans 14:10-13).",
            luke: "“Don’t judge, and you won’t be judged. Don’t condemn, and you won’t be condemned.” (Luke 6:37), with the blind guide and the speck and beam (Luke 6:37-42).",
          }} />
        </Section>

        <Section heading="9. Ask, seek, knock (7:7-11)">
          <Unit u={{
            says: "Pray with confidence, because God is a Father who gives good things, far better than earthly fathers who give their children bread, not stones.",
            key: "“Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.” (Matthew 7:7). “how much more will your Father who is in heaven give good things to those who ask him!” (Matthew 7:11).",
            ot: "“You shall seek me and find me, when you search for me with all your heart.” (Jeremiah 29:13).",
            nt: "Luke has “how much more will your heavenly Father give the Holy Spirit to those who ask him?” (Luke 11:13). “But if any of you lacks wisdom, let him ask of God” (James 1:5); “You don’t have, because you don’t ask.” (James 4:2); asking according to his will (1 John 5:14-15).",
            luke: "Not in Luke 6; see Luke 11:9-13.",
          }} />
        </Section>

        <Section heading="10. The Golden Rule (7:12)">
          <Unit u={{
            says: "One sentence that gathers everything since 5:17: treat others as you want to be treated. “The law and the prophets” here closes the bracket opened in 5:17.",
            key: "“Therefore, whatever you desire for men to do to you, you shall also do to them; for this is the law and the prophets.” (Matthew 7:12).",
            ot: "“you shall love your neighbor as yourself” (Leviticus 19:18). On the two great commandments “the whole law and the prophets depend” (Matthew 22:40).",
            nt: "“Owe no one anything, except to love one another” (Romans 13:8-10); “For the whole law is fulfilled in one word” (Galatians 5:14); the “royal law” (James 2:8).",
            luke: "“As you would like people to do to you, do exactly so to them.” (Luke 6:31), placed among the sayings on enemies.",
          }} />
        </Section>

        <Section heading="11. The narrow gate (7:13-14)">
          <Unit u={{
            says: "Two ways, two gates, two destinies. The way to life is narrow and few find it.",
            key: "“Enter in by the narrow gate; for the gate is wide and the way is broad that leads to destruction” (Matthew 7:13). “How narrow is the gate and the way is restricted that leads to life! There are few who find it.” (Matthew 7:14).",
            ot: "“I have set before you life and death, the blessing and the curse. Therefore choose life” (Deuteronomy 30:19); the two ways of Psalm 1 and Jeremiah 21:8.",
            nt: "“I am the door. If anyone enters in by me, he will be saved” (John 10:9); “I am the way, the truth, and the life.” (John 14:6); “Strive to enter in by the narrow door” (Luke 13:24).",
            luke: "Not in Luke 6; see Luke 13:23-24.",
          }} />
        </Section>

        <Section heading="12. Trees and fruit (7:15-23)">
          <Unit u={{
            says: "False prophets are known by their fruit, as trees are. Calling him Lord, and even doing mighty works in his name, is not enough without doing the Father's will.",
            key: "“By their fruits you will know them.” (Matthew 7:16). “Not everyone who says to me, ‘Lord, Lord,’ will enter into the Kingdom of Heaven, but he who does the will of my Father who is in heaven.” (Matthew 7:21).",
            ot: "Tests for prophets (Deuteronomy 13:1-5; 18:21-22); the blessed man like a tree planted by the waters (Jeremiah 17:7-8; Psalm 1:3).",
            nt: "“the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control.” (Galatians 5:22-23). “Can a fig tree, my brothers, yield olives?” (James 3:12). Faith without works is dead (James 2:17).",
            luke: "“For each tree is known by its own fruit.” (Luke 6:44), with the good treasure of the heart (Luke 6:43-45).",
          }} />
        </Section>

        <Section heading="13. The wise and foolish builders (7:24-29)">
          <Unit u={{
            says: "The Sermon ends with Jesus' own words as the foundation. Hearing and doing builds on the rock; hearing without doing builds on sand, and the storm reveals which is which.",
            key: "“Everyone therefore who hears these words of mine and does them, I will liken him to a wise man who built his house on the rock.” (Matthew 7:24). “and it fell—and its fall was great.” (Matthew 7:27).",
            ot: "The Lord as rock (Psalm 18:2); the wall daubed with whitewash that falls in the storm (Ezekiel 13:10-14).",
            nt: "“But be doers of the word, and not only hearers” (James 1:22-25). “For no one can lay any other foundation than that which has been laid, which is Jesus Christ.” (1 Corinthians 3:11).",
            luke: "“Why do you call me, ‘Lord, Lord,’ and don’t do the things which I say?” (Luke 6:46). The builder “dug and went deep and laid a foundation on the rock” (Luke 6:48). Luke 6:46-49.",
          }} />
        </Section>
      </Section>

      <Section heading="How Christians have read the Sermon" id="readings" caption="Only readings checked against a saved copy of the writer's own text are given here.">
        <Rows
          rows={[
            { lead: "c. 100", title: "The Didache: a rule to pray and fast by", detail: "The early church manual gives the Lord's Prayer, with a doxology, and says to pray it three times a day; it moves the fast days to Wednesday and Friday (Didache 8)." },
            { lead: "c. 390", title: "John Chrysostom: humility first", detail: "In Homily 15 on Matthew he reads the poor in spirit as the humble and contrite, and the reward of the Kingdom as belonging to all the Beatitudes together." },
            { lead: "c. 393", title: "Augustine: the pattern of the whole Christian life", detail: "In Our Lord's Sermon on the Mount, Book I, he calls it a perfect standard of the Christian life and maps the Beatitudes onto the sevenfold gifts of the Holy Spirit in Isaiah (Isaiah 11:2-3), in reverse order." },
            { lead: "1555", title: "John Calvin: a summary of Christ's teaching", detail: "In his Harmony of the Gospels he treats Matthew 5-7 as a brief summary collected from many discourses. He reads 5:17 as Christ confirming the one covenant, not replacing it." },
            { lead: "1646", title: "Westminster Confession: oaths lawful in weighty matters", detail: "Reformed churches read 5:34 as forbidding vain or rash swearing, not all oaths: an oath imposed by lawful authority in matters of weight ought to be taken (WCF on Lawful Oaths, §2)." },
            { lead: "1894", title: "Leo Tolstoy: non-resistance taken literally", detail: "In The Kingdom of God Is Within You he reads 5:39 as a command of “non-resistance to evil by force”, and reports that the Quakers had professed this for more than two hundred years." },
            { lead: "1992", title: "Catechism of the Catholic Church: the New Law", detail: "The Law of the Gospel is “expressed particularly in the Sermon on the Mount”, fulfilling rather than abolishing the moral law of the Old Covenant (CCC 1965-1968)." },
          ]}
        />
        <Quote cite="Augustine, Our Lord's Sermon on the Mount, Book I, ch. 1 (NPNF, newadvent.org)">perfect standard of the Christian life</Quote>
        <Quote cite="John Chrysostom, Homily 15 on Matthew (NPNF, newadvent.org)">What is meant by the poor in spirit? The humble and contrite in mind.</Quote>
        <Quote cite="Didache 8 (ANF, newadvent.org)">Thrice in the day thus pray.</Quote>
        <Quote cite="John Calvin, Commentary on a Harmony of the Evangelists, on Matthew 5:1 (CCEL)">a brief summary of the doctrine of Christ placed before their eyes, collected out of his many and various discourses</Quote>
        <Quote cite="Westminster Confession, Of Lawful Oaths and Vows, §2 (CCEL)">a lawful oath, being imposed by lawful authority, in such matters ought to be taken</Quote>
        <Quote cite="Leo Tolstoy, The Kingdom of God Is Within You, ch. 1 (tr. Constance Garnett, Project Gutenberg)">professed the teaching of Christ on non-resistance to evil by force</Quote>
        <Quote cite="Catechism of the Catholic Church 1968 (vatican.va)">the Lord's Sermon on the Mount, far from abolishing or devaluing the moral prescriptions of the Old Law, releases their hidden potential and has new demands arise from them</Quote>
      </Section>

      <Section heading="The core" id="core">
        <NumberedList
          items={[
            "Jesus is the Word made flesh, the Son the Father calls beloved, the one the Law, the Prophets and the Psalms were written about (John 1:14; Matthew 3:17; Luke 24:44).",
            "He lived the Kingdom he announced, gave his life as a ransom for many, rose on the third day, and reigns with the promise to be with his people always (Mark 10:45; Matthew 28:6, 20).",
            "The Sermon on the Mount is his own description of life under that reign: blessed in poverty of spirit, righteous from the heart, loving enemies, living before the Father in secret, seeking first his Kingdom (Matthew 5:3; 5:20; 5:44; 6:6; 6:33).",
            "It ends by making him the foundation: everyone who hears these words of his and does them builds on the rock (Matthew 7:24).",
          ]}
        />
      </Section>

      <Section heading="Translation, method and gaps" id="method">
        <Properties
          items={[
            { label: "Translation", value: "World English Bible (WEB), public domain, from ebible.org (eng-web_vpl.zip, verse-per-line edition), saved locally with a SHA-256 checksum" },
            { label: "Verification", value: "Every Bible quotation on this page was checked by script against the saved WEB text at the cited chapter:verse; every quotation from a Christian writer was checked against a saved copy of that writer's text" },
            { label: "Files", value: "/workspace/projects/bible-distill/ (page.tsx, verify.py, refs_check.txt, src/ with the WEB and the writers' texts, README.md)" },
          ]}
        />
        <NumberedList
          items={[
            "WEB follows the Majority Text in a few places: it prints the doxology in Matthew 6:13, “without a cause” in Matthew 5:22 and the longer ending of Mark (16:9-20), which many manuscripts lack.",
            "WEB uses “Yahweh” for the divine name in the Old Testament and “gentle” in Matthew 5:5, where the KJV has “meek”.",
            "Prophecy and type links follow the New Testament's own citations. Where a link is a traditional reading rather than an explicit New Testament citation (Genesis 3:15; Genesis 22), it is marked as such or stated without a fulfilment claim.",
            "Readings by tradition are a small, sourced sample (Didache, Augustine, Chrysostom, Calvin, Westminster, Tolstoy, the Catechism). Luther, Bonhoeffer, Wesley and the Anabaptist confessions are not represented because no checkable public-domain text was saved.",
            "This is a distillation of the Gospels' account, not a commentary. Dating, authorship and harmonisation debates are left aside.",
          ]}
        />
      </Section>
    </Page>
  );
}