// წასაკითხი ტექსტები. {{list:სახელი}} ადგილას seo.mjs სვამს უახლოეს ივენთებს, ამიტომ სია ყოველ ღამე ახლდება.
// f: რომელი ივენთები მოჰყვება ტექსტს
const late=[['კაფე დაფნა','Cafe Daphna','ათონელის 29','29 Atoneli St','პარასკევ-შაბათს 06:00-მდე','Fri and Sat till 06:00'],['ხინკლის ფაბრიკა','Khinkali Factory','პუშკინის ქუჩა','Pushkin St','24 საათი','24 hours'],['სარკე','Sarke','სიონის 13','13 Sioni St','24 საათი','24 hours'],['ღები','Ghebi','მარჯანიშვილის მხარეს','Marjanishvili side','24 საათი','24 hours'],['სამიკიტნო მაჭახელა','Samikitno Machakhela','კოსტავას 77','77 Kostava St','24 საათი','24 hours'],['Big Sam’s','Big Sam’s','ყაზბეგის 2','2 Kazbegi Ave','04:30-მდე','till 04:30'],['Mugsy’s Burger','Mugsy’s Burger','ვაჟა-ფშაველას 63','63 Vazha-Pshavela Ave','04:00-მდე','till 04:00']];
const tab=l=>'<ul class="ds">'+late.map(x=>`<li><span><b>${x[l]}</b></span><span>${x[2+l]}</span><span>${x[4+l]}</span></li>`).join('')+'</ul>';
export default[
{s:'bedoba',date:'2027-01-02',f:e=>e.d<=3,
ka:{t:'ბედობა: დღე, როცა დივანზე წოლა სარისკოა',d:'2 იანვარს როგორც გაატარებ, ისეთი წელი გექნებაო. მოკლე ინსტრუქცია მათთვის, ვისაც ბედისა ცოტათი მაინც სჯერა.',
b:`<p>საქართველოში ყველაზე მოკლე ჰოროსკოპი არსებობს და სულ ერთი წინადადებაა: როგორც 2 იანვარს გაატარებ, ისეთი იქნება მთელი წელი. არც პლანეტები სჭირდება, არც დაბადების საათი.</p>
<p>ამიტომ ამ დღეს უცნაური რამე ხდება. ადამიანი, რომელსაც 1 იანვარს ტელევიზორის პულტამდეც ვერ მიაღწევინებდი, უცებ დგება, პერანგს აუთოებს და ამბობს: „გავიდეთ სადმე“.</p>
<h2>რა ითვლება კარგ ბედობად</h2>
<p>წესი არსად წერია, მაგრამ ყველამ ვიცით. კარგად უნდა ჭამო, ვინმეს უნდა გაეცინო და ფული ჯიბეში უნდა გქონდეს. ბოლო პუნქტი წინა ორს ოდნავ ეწინააღმდეგება.</p>
<h2>რას ერიდე</h2>
<p>ჩხუბს, სამსახურის მეილს და ფრაზას „დიეტას დღეს ვიწყებ“. წარმოიდგინე, ეს სამი რამ ყოველდღე, დეკემბრამდე.</p>
<h2>და თუ დღე უკვე გაფუჭდა?</h2>
<p>არა უშავს, საღამო ხომ დაგრჩა. თანაც 14 იანვარს ძველით ახალი წელია და ყველაფერს თავიდან იწყებ. ჩვენ ერთადერთი ქვეყანა არ ვართ, სადაც წელი ორჯერ იწყება, მაგრამ ამას ყველაზე სერიოზულად ალბათ ჩვენ ვეკიდებით.</p>`,l:'სად წახვიდე დღეს და ხვალ'},
en:{t:'Bedoba: the day your sofa becomes a risk',d:'However you spend 2 January is how the year will go, says every Georgian. A short manual for the mildly superstitious.',
b:`<p>Georgia has the shortest horoscope in the world. It is one sentence long: however you spend 2 January is how your whole year will be. No planets, no hour of birth. The day is called Bedoba, from <i>bedi</i>, “fate”.</p>
<p>So something odd happens. A person who could not reach the remote control on 1 January suddenly gets up, irons a shirt and says: “Let’s go somewhere.”</p>
<h2>What counts as a good Bedoba</h2>
<p>Nobody has written the rules down, but everyone knows them. Eat well, make someone laugh, and have money in your pocket. The last one slightly contradicts the first two.</p>
<h2>What to avoid</h2>
<p>Arguments, work email, and the words “my diet starts today”. Picture those three, daily, until December.</p>
<h2>What if the day is already ruined?</h2>
<p>You still have the evening. And 14 January is the Old New Year, when you get to start over. We are not the only country where the year begins twice, but we may be the one that takes it most seriously.</p>`,l:'Where to go today and tomorrow'}},
{s:'first-time-jazz',date:'2027-01-02',f:e=>e.k.includes('jazz'),
ka:{t:'პირველად ჯაზკლუბში: როდის ვტაშოთ და სხვა საშიში კითხვები',d:'როდის უკრავენ ტაშს, რა არის ჯემი და რატომ ნუ მოჰყვები ბიძაშვილის ქორწილს კონტრაბასის სოლოს დროს.',
b:`<p>ჯაზკლუბის მთავარი შიში ასეთია: ყველამ იცის, როდის უნდა დაუკრას ტაში, და მარტო შენ არ იცი. კარგი ამბავი: ნახევარმა დარბაზმაც არ იცის, უბრალოდ მეზობელს უყურებს.</p>
<h2>ტაში შუა სიმღერაში? კი</h2>
<p>კლასიკურ კონცერტზე ბოლომდე ითმენ. ჯაზში ტაში სოლოს შემდეგაც ისმის: მუსიკოსმა თავისი სათქმელი თქვა, მელოდია სხვას გადააბარა, შენ კი მადლობას უხდი. თუ ვერ მიხვდი, სოლო დამთავრდა თუ არა, დაელოდე პირველ მამაცს.</p>
<h2>ლაპარაკი</h2>
<p>შეკვეთა ჩუმად, ამბავი შესვენებაზე. განსაკუთრებით კონტრაბასის სოლოს დროს: ეს ის მომენტია, როცა მთელი დარბაზი გაიგებს, რა თქვა შენმა ბიძაშვილმა ქორწილში.</p>
<h2>რა არის ჯემი</h2>
<p>პროგრამა დამთავრდა და სცენაზე ისინიც ადიან, ვინც აფიშაზე არ წერია. ზოგჯერ ძალიან კარგია, ზოგჯერ ძალიან გრძელი. ორივე შემთხვევაში იმ საღამოს ზუსტად ასე მეორედ აღარ დაუკრავენ.</p>
<h2>რა ჩავიცვა</h2>
<p>რაც გაცვია.</p>`,l:'უახლოესი ჯაზი თბილისში'},
en:{t:'Your first jazz club: when to clap and other scary questions',d:'When people clap, what a jam session is, and why the bass solo is no time for your cousin’s wedding story.',
b:`<p>The main fear in a jazz club is this: everyone knows when to clap except you. Good news. Half the room doesn’t know either, they are just watching the next table.</p>
<h2>Clapping in the middle of a tune? Yes</h2>
<p>At a classical concert you wait until the end. In jazz people also clap after a solo: a musician has said their piece and handed the tune to someone else, and you are saying thanks. Not sure the solo is over? Wait for the first brave person.</p>
<h2>Talking</h2>
<p>Order quietly, save the stories for the break. Above all during the bass solo, the moment when the entire room will hear what your cousin said at the wedding.</p>
<h2>What is a jam session?</h2>
<p>The programme is over, and people who are not on the poster walk on stage. Sometimes it is very good, sometimes it is very long. Either way, nobody will play it exactly like that again.</p>
<h2>What do I wear?</h2>
<p>What you have on.</p>`,l:'Coming up: jazz in Tbilisi'}},
{s:'date-under-30',date:'2027-01-02',f:e=>e.dt==1,
ka:{t:'პაემანი 30 ლარად. იაფი არ გამოჩნდება, პირობა',d:'როგორ წახვიდე პაემანზე ისე, რომ ხელფასამდე კიდევ ერთხელ წასვლაც შეგეძლოს.',
b:`<p>ძვირიან რესტორანს პირველ პაემანზე ერთი ნაკლი აქვს: ორი საათი ერთმანეთს უყურებთ და არსად გაქცევა არ არის. კონცერტზე კი ლაპარაკი აუცილებელი არ არის, მერე კი სალაპარაკო უკვე გაქვთ.</p>
<h2>გეგმა</h2>
<p><b>ჯერ ივენთი, მერე ჭამა.</b> პირიქით თუ გააკეთებ, მეორე ნაწილზე გაჩქარდებით და ხინკალს ცხელს გადაყლაპავ. ამას ვერაფრით გაალამაზებ.</p>
<p><b>აირჩიე ის, რაც ორ საათზე მეტხანს არ გრძელდება.</b> თუ კარგად წავიდა, გააგრძელებთ. თუ არა, „ხვალ ადრე ვდგები“ სრულიად ბუნებრივად ისმის.</p>
<p><b>ბოლოს ფეხით გაისეირნეთ.</b> თბილისში უფასო და ლამაზი რაღაც ყოველთვის არის, უბრალოდ აღმართზეა.</p>
<h2>რა არ თქვა</h2>
<p>„ბილეთი იაფი იყო.“ უთხარი, რომ დიდხანს ეძებდი. რაც, თუ ამას კითხულობ, სიმართლეა.</p>`,l:'30 ლარამდე, ორისთვის კარგი'},
en:{t:'A date for under 30 lari that won’t look cheap. Promise',d:'How to go on a date and still afford a second one before payday.',
b:`<p>An expensive restaurant has one flaw as a first date: you look at each other for two hours and there is nowhere to hide. At a concert you don’t have to talk, and afterwards you have something to talk about.</p>
<h2>The plan</h2>
<p><b>Event first, food second.</b> Do it the other way round and you will be running late, swallowing a boiling khinkali whole. There is no attractive way to do that.</p>
<p><b>Pick something under two hours.</b> If it goes well, you carry on. If not, “I have an early start” sounds perfectly natural.</p>
<p><b>Finish with a walk.</b> Tbilisi always has something free and beautiful. It is just uphill.</p>
<h2>What not to say</h2>
<p>“The ticket was cheap.” Say you spent a long time looking. Which, if you are reading this, is true.</p>`,l:'Under 30 ₾ and good for two'}},
{s:'old-new-year',date:'2027-01-02',f:e=>e.d>=13&&e.d<=14,
ka:{t:'ძველით ახალი წელი: მეორე შანსი მათთვის, ვისაც ჩაეძინა',d:'რატომ ვზეიმობთ ახალ წელს 14 იანვარსაც და რა ვუთხრათ უცხოელ სტუმარს, რომელსაც ეს ვერ გაუგია.',
b:`<p>უცხოელს „ძველით ახალი წელი“ რომ უთარგმნო, ჯერ გაიღიმებს, მერე კი გთხოვს, ნელა გაიმეორო. ძველი. ახალი. წელი. კი, ზუსტად.</p>
<h2>საიდან მოვიდა</h2>
<p>ადრე იულიუსის კალენდრით ვცხოვრობდით. 1918 წელს საქართველო გრიგორიანულზე გადავიდა და სხვაობა 13 დღე აღმოჩნდა. ეკლესია ძველ კალენდარს დარჩა, ამიტომ შობა 7 იანვარს მოდის. ძველი ახალი წელი კი 14-ში აღმოჩნდა და არავის მოუნდა მისი გაუქმება. გასაგებიცაა: უარი დღესასწაულზე?</p>
<h2>რით სჯობს პირველს</h2>
<p>არავინ ითვლის წამებს. საცივი უკვე არავის ენატრება. და თუ 1 იანვარს დადებული პირობა უკვე დაარღვიე, თავიდან დადებ, თან გამოცდილებით.</p>
<h2>როგორ აღვნიშნოთ</h2>
<p>13-ში საღამოს გადი, 14-ში დაიძინე. ეს ის ახალი წელია, რომელზეც მაგიდას ყველა დღესასწაულის შემდეგ დარჩენილი ადამიანი უზის, ანუ ყველაზე გამძლე ხალხი.</p>`,l:'რა ხდება 13 და 14 იანვარს'},
en:{t:'Old New Year: a second chance for anyone who fell asleep',d:'Why Georgians celebrate on 14 January too, and how to explain it to a confused guest.',
b:`<p>Translate “Old New Year” for a visitor and they smile, then ask you to say it again slowly. Old. New. Year. Yes, exactly.</p>
<h2>Where it comes from</h2>
<p>We used to live by the Julian calendar. In 1918 Georgia moved to the Gregorian one, and the gap was 13 days. The Church kept the old calendar, which is why Christmas falls on 7 January. The old New Year ended up on the 14th, and nobody felt like cancelling it. Fair enough. Who turns down a holiday?</p>
<h2>Why it beats the first one</h2>
<p>Nobody counts down the seconds. Nobody misses satsivi (cold turkey in walnut sauce) any more. And if you have already broken your 1 January resolution, you can make it again, this time with experience.</p>
<h2>How to celebrate</h2>
<p>Go out on the evening of the 13th, sleep on the 14th. This is the New Year whose table is filled by whoever survived all the other holidays. The toughest people in town, in other words.</p>`,l:'What’s on, 13 and 14 January'}},
{s:'late-night-food',date:'2027-01-02',f:e=>e.k.includes('dance'),
ka:{t:'ღამის სამი საათია და ხინკალი გინდა',d:'შვიდი ადგილი, რომელიც გვიან ღამითაც ღიაა, და ერთი რჩევა, რომელსაც მაინც არავინ დაიჯერებს.',
b:`<p>ღამის სამ საათზე ადამიანი გულახდილია. დღისით სალათს უკვეთავ, სამზე კი ხუთ ხინკალს და მერე კიდევ ხუთს, რადგან „პატარები იყო“.</p>
<h2>სად</h2>${tab(0)}
<p>საათები Google Maps-იდანაა, 2027 წლის 1 იანვრის მდგომარეობით. დღესასწაულებზე იცვლება, ამიტომ ტაქსიში ჩაჯდომამდე დარეკე.</p>
<h2>სამი წესი</h2>
<p><b>ერთი:</b> შეუკვეთე ერთით ნაკლები, ვიდრე გინდა. ერთს მაინც მეგობარი დაგიტოვებს, რომელიც ამბობდა, არ მშიაო.</p>
<p><b>ორი:</b> პირველი ხინკალი ყოველთვის ძალიან ცხელია. ეს ყველამ იცის და არავის უშველა.</p>
<p><b>სამი:</b> ერთი ჭიქა წყალი დაძინებამდე. ვიცით, რომ არ დალევ. უბრალოდ ხვალ გაგახსენდება, რომ გითხარით.</p>`,l:'და სანამ მოგშივდება, იცეკვე'},
en:{t:'It is 3 am and you want khinkali',d:'Seven places that stay open late, and one piece of advice nobody will take.',
b:`<p>At three in the morning people are honest. By day you order a salad. At three you order five khinkali (big soup dumplings), and then five more, because “they were small”.</p>
<h2>Where</h2>${tab(1)}
<p>Hours come from Google Maps, as of 1 January 2027. They change over the holidays, so call before you get in the taxi.</p>
<h2>Three rules</h2>
<p><b>One:</b> order one fewer than you want. A friend who “wasn’t hungry” will leave you theirs.</p>
<p><b>Two:</b> the first khinkali is always too hot. Everyone knows this and it has never helped anyone.</p>
<p><b>Three:</b> a glass of water before bed. We know you won’t. You will just remember tomorrow that we told you.</p>`,l:'Dance first, get hungry later'}}];
