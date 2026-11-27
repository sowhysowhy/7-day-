const lessons = [
 ['星光與看見','A star still gives light when no one looks up.','縱然無人仰望，星星依然發光。','A star 是主詞，gives 是動詞，light 是受詞。Still 放在 gives 前，表示「依然」。When no one looks up 是時間副詞子句。',[
 ['star','stɑr','名詞','星星','古英語 steorra','a bright star','I saw a bright star.','A star produces energy through nuclear fusion.'],
 ['light','laɪt','名詞','光、光線','古英語 lēoht','give off light','Please turn off the light.','Light travels faster than sound.'],
 ['still','stɪl','副詞','仍然、依然','古英語 stille，原有靜止之意','still remember','I still remember that night.','The results are still uncertain.']]],
 ['注意力與感知','When we focus on the moon, we notice how slowly it moves.','當我們專注望著月亮，才察覺它移動得多慢。','When 引出時間背景。Focus on 表示專注於某事。How slowly it moves 是 notice 的受詞，it moves 維持陳述句語序。',[
 ['notice','ˈnoʊtɪs','動詞','察覺、留意到','經古法語源自拉丁語 notitia，意為認識','notice a change','Did you notice the new sign?','Participants may notice a change in brightness.'],
 ['focus','ˈfoʊkəs','動詞','集中注意、專注','拉丁語 focus 原指爐火或壁爐','focus on a task','I need to focus on my work.','The study focuses on visual attention.'],
 ['sense','sɛns','動詞','感覺到、感知','經古法語源自拉丁語 sensus，意為感覺','sense a change','I could sense her excitement.','The skin can sense changes in temperature.']]],
 ['記憶與痕跡','A memory leaves a trace, even as its colors begin to fade.','記憶留下痕跡，即使它的色彩已開始褪去。','Leaves a trace 是留下痕跡。Even as 表示兩件事同時發生，帶有對比。Its 指前面那段 memory。',[
 ['memory','ˈmɛməri','名詞','記憶、回憶','經古法語源自拉丁語 memoria','a vivid memory','That song brings back a memory.','Sleep supports memory.'],
 ['trace','treɪs','名詞','痕跡、微量','古法語 trace，與路徑、足跡有關','leave a trace','The cat left traces in the snow.','The sample contained a trace of iron.'],
 ['fade','feɪd','動詞','褪色、逐漸消失','經中古英語，與古法語 fader 的變淡義有關','slowly fade','The colors faded in the sun.','The effect may fade over time.']]],
 ['大腦與改變','The mind can learn a new pattern and adapt as the world changes.','世界變動時，心智可以學會新的模式，隨之調整。','Can 同時支配 learn 和 adapt。As the world changes 表示「隨著世界改變」。',[
 ['pattern','ˈpætərn','名詞','模式、規律','源自古法語 patron，意指模型或範本','recognize a pattern','I see a pattern in these tiles.','The researchers identified a pattern in the data.'],
 ['adapt','əˈdæpt','動詞','適應、調整','拉丁語 adaptare，意為使合適','adapt to change','It took me a week to adapt to the new schedule.','Organisms adapt to changing environments.'],
 ['respond','rɪˈspɑnd','動詞','回應、起反應','拉丁語 respondere，意為回答','respond to a signal','She responded to my message.','Neurons respond to signals.']]],
 ['真理與探尋','To seek the truth, without needing to possess it.','追尋真理，卻無須將它據為己有。','To seek 引出探尋這個行動，整句是刻意保留的片語。Without 後接動名詞 needing。To possess 是 need 的補語，it 指 the truth。',[
 ['seek','sik','動詞','尋求、探求','古英語 sēcan','seek evidence','I went to seek advice.','Scientists seek evidence for their claims.'],
 ['truth','truθ','名詞','真相、真理','古英語 trēowth，亦有忠誠之意','tell the truth','She told me the truth.','Philosophers debate the nature of truth.'],
 ['possess','pəˈzɛs','動詞','擁有、具有','拉丁語 possidere，意為持有、佔有','possess a quality','She possesses a rare talent.','Some materials possess magnetic properties.']]],
 ['視角與不確定性','When doubt shifts our perspective, what we assume may begin to look unfamiliar.','當懷疑改變我們的視角，原本以為理所當然的事，可能開始變得陌生。','When 子句描述條件背景。What we assume 是名詞子句，當主句主詞。May 表示可能，look unfamiliar 中的 look 是連綴動詞。',[
 ['perspective','pərˈspɛktɪv','名詞','視角、觀點','源自拉丁語 perspicere，意為看透','from a different perspective','Try to see it from her perspective.','The paper examines learning from a social perspective.'],
 ['doubt','daʊt','名詞','懷疑、疑慮','經古法語源自拉丁語 dubitare，意為猶豫','have doubts about','I have doubts about the plan.','The new evidence casts doubt on the hypothesis.'],
 ['assume','əˈsum','動詞','假設、以為','拉丁語 assumere，意為取用、採納','assume that','I assumed that you were home.','The model assumes that the variables are independent.']]],
 ['宇宙與求知','The universe is so vast that what we cannot yet comprehend can still fill us with wonder.','宇宙如此浩瀚，縱使我們尚無法理解，也依舊能感到驚奇。','So vast that 帶出結果。What we cannot yet comprehend 是 that 子句裡的主詞。Fill someone with something 表示使某人充滿某種感受。',[
 ['vast','væst','形容詞','廣闊的、浩瀚的','拉丁語 vastus，意為巨大或荒蕪','a vast ocean','We crossed a vast desert.','The telescope surveys a vast region of space.'],
 ['wonder','ˈwʌndər','名詞','驚奇、驚嘆','古英語 wundor，意為奇蹟或奇事','a sense of wonder','The night sky filled me with wonder.','A sense of wonder can motivate scientific inquiry.'],
 ['comprehend','ˌkɑmprɪˈhɛnd','動詞','理解、領會','拉丁語 comprehendere，原意為一起抓住','comprehend the meaning','I could not comprehend his reply.','It is difficult to comprehend scales far beyond everyday experience.']]]
];

const exampleTranslations = [
 ['我看到一顆明亮的星星。','恆星透過核融合產生能量。'],
 ['請關燈。','光的傳播速度比聲音快。'],
 ['我仍記得那個夜晚。','結果仍不確定。'],
 ['你有注意到新招牌嗎？','受試者可能會察覺亮度變化。'],
 ['我需要專心工作。','這項研究聚焦於視覺注意力。'],
 ['我能感覺到她的興奮。','皮膚能感知溫度的變化。'],
 ['那首歌喚起了我的一段回憶。','睡眠有助於記憶。'],
 ['貓在雪地留下足跡。','樣本含微量鐵。'],
 ['顏色在陽光下褪去了。','效果可能隨時間消退。'],
 ['我看出這些磁磚的排列有規律。','研究人員在資料中找出一種規律。'],
 ['我花了一週才適應新作息。','生物會適應不斷變化的環境。'],
 ['她回覆了我的訊息。','神經元會對訊號產生反應。'],
 ['我去尋求建議。','科學家尋找支持其主張的證據。'],
 ['她告訴我真相。','哲學家辯論真理的本質。'],
 ['她擁有一種罕見的天賦。','有些材料具有磁性。'],
 ['試著從她的角度看這件事。','這篇論文從社會視角探討學習。'],
 ['我對這個計畫有疑慮。','新證據讓這項假說受到質疑。'],
 ['我以為你在家。','此模型假設各變數彼此獨立。'],
 ['我們穿越了一片遼闊的沙漠。','望遠鏡探測一片浩瀚的太空區域。'],
 ['夜空讓我滿心驚奇。','驚奇感能激發科學探究的動機。'],
 ['我無法理解他的回答。','遠超日常經驗的尺度很難理解。']
];
lessons.flatMap(lesson => lesson[4]).forEach((word,i) => word.push(...exampleTranslations[i]));
