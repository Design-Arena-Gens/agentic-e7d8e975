type DialogueEntry = {
  speaker: "Narrator" | "Listener";
  mood:
    | "गंभीर लेकिन सहज"
    | "हल्की जिज्ञासा"
    | "चौंकते हुए"
    | "मुस्कुराकर"
    | "आवाज़ थोड़ी भारी"
    | "सवालिया लहज़ा"
    | "धीमे स्वर में";
  line: string;
};

const dialogues: DialogueEntry[] = [
  {
    speaker: "Narrator",
    mood: "गंभीर लेकिन सहज",
    line: "आज मैं तुम्हें एक खबर नहीं… एक कहानी सुनाने वाला हूं।"
  },
  {
    speaker: "Listener",
    mood: "हल्की जिज्ञासा",
    line: "अरे, खबर नहीं? फिर क्या है?"
  },
  {
    speaker: "Narrator",
    mood: "आवाज़ थोड़ी भारी",
    line: "एक पिता की लड़ाई… अपनी ही सात साल की बेटी के लिए।"
  },
  {
    speaker: "Listener",
    mood: "चौंकते हुए",
    line: "सात साल? इतनी छोटी?"
  },
  {
    speaker: "Narrator",
    mood: "गंभीर लेकिन सहज",
    line: "हां… सूरत शहर का रहने वाला एक आम आदमी। उसका सपना था—बेटी पढ़े, खेले, हंसे… और एक दिन डॉक्टर बने।"
  },
  {
    speaker: "Listener",
    mood: "मुस्कुराकर",
    line: "हर पिता का वही सपना होता है…"
  },
  {
    speaker: "Narrator",
    mood: "आवाज़ थोड़ी भारी",
    line: "लेकिन सपना तब टूट गया, जब उसे पता चला कि बेटी को पढ़ाई से दूर… दीक्षा दिलाने की तैयारी हो चुकी है।"
  },
  {
    speaker: "Listener",
    mood: "सवालिया लहज़ा",
    line: "दीक्षा? वो भी इतनी छोटी उम्र में?"
  },
  {
    speaker: "Narrator",
    mood: "गंभीर लेकिन सहज",
    line: "हां… मां का फैसला था। मुंबई में सामूहिक दीक्षा समारोह। तारीख भी तय।"
  },
  {
    speaker: "Listener",
    mood: "धीमे स्वर में",
    line: "और पिता?"
  },
  {
    speaker: "Narrator",
    mood: "गंभीर लेकिन सहज",
    line: "वह चुप नहीं रहा। उसने कहा— “मेरी बेटी अभी बच्ची है… उसका बचपन मत छीनो।”"
  },
  {
    speaker: "Narrator",
    mood: "आवाज़ थोड़ी भारी",
    line: "यहां तक बात आ गई कि पत्नी ने कह दिया— “दीक्षा दिलाओगे तभी घर लौटूंगी।”"
  },
  {
    speaker: "Narrator",
    mood: "गंभीर लेकिन सहज",
    line: "बेटी को पिता से दूर भेज दिया गया। मिलने तक नहीं दिया गया।"
  }
];

const timeline = [
  {
    title: "सपना",
    detail:
      "पिता ने बेटी की पढ़ाई, खेलकूद और एक संतुलित बचपन का सपना देखा। वह चाहता था कि एक दिन वह सफेद कोट पहने डॉक्टर बने।"
  },
  {
    title: "फैसला",
    detail:
      "मां धार्मिक आस्था के प्रभाव में आई और बेटी को दीक्षा दिलाने की ठान ली। समारोह की तारीख तय हो गई—मुंबई में सामूहिक दीक्षा।"
  },
  {
    title: "टकराव",
    detail:
      "पिता ने रोकने की पूरी कोशिश की। बेटी रोती रही, पर उसकी आवाज़ सुनने वाला कोई नहीं था। परिवार का दबाव बढ़ता गया।"
  },
  {
    title: "जुदाई",
    detail:
      "बेटी को पिता से दूर भेज दिया गया। मिलने की इजाज़त तक नहीं मिली। पिता ने कहा: “मेरी बेटी अभी बच्ची है… उसका बचपन मत छीनो।”"
  },
  {
    title: "लड़ाई",
    detail:
      "अगर ज़रूरत पड़ी तो वह अदालत के दरवाज़े तक जाने को तैयार था। उसकी लड़ाई सिर्फ एक रस्म के खिलाफ नहीं, अपनी बेटी की मुस्कान के लिए थी।"
  }
];

const fatherVows = [
  "बेटी की पढ़ाई जारी रखने का वादा।",
  "बचपन और दोस्ती की छोटी-छोटी खुशियों को बचाने की जिद।",
  "धर्म या दबाव से नहीं, बेटी की इच्छा से निर्णय लेने का संकल्प।",
  "जरूरत पड़ी तो कानूनी रास्ता चुनने का साहस।"
];

export default function Page() {
  return (
    <main>
      <section className="glass hero">
        <div className="hero-content">
          <div className="tag">
            <span className="tag-icon" />
            एक सच्ची कहानी
          </div>
          <h1 className="hero-title">बचपन की रक्षा में पिता की जिद</h1>
          <p className="hero-subtitle">
            सूरत के एक साधारण पिता की असाधारण कहानी—जो अपनी सात साल की बेटी के
            लिए दुनिया से भिड़ने को तैयार हो गया। यह सिर्फ दीक्षा का विरोध नहीं,
            बल्कि बचपन, मुस्कान और सपनों की रक्षा की लड़ाई है।
          </p>
          <blockquote className="hero-quote">
            “मेरी बेटी अभी बच्ची है… उसका बचपन मत छीनो।”
          </blockquote>
        </div>
      </section>

      <section className="section">
        <div>
          <h2 className="section-title">संवाद जो कहानी बयां करता है</h2>
          <p className="section-subtitle">
            एक गंभीर किन्तु सहज कथाकार और एक जिज्ञासु श्रोता की आवाज़ों के बीच
            यह कहानी खुलती जाती है। हर वाक्य इस संघर्ष के किसी अलग आयाम को छूता
            है।
          </p>
        </div>
        <div className="dialogue-grid">
          {dialogues.map((dialogue, index) => (
            <article key={`${dialogue.speaker}-${index}`} className="card dialogue">
              <header>
                <strong>{dialogue.speaker}</strong>
                <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                  {dialogue.mood}
                </div>
              </header>
              <p>{dialogue.line}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div>
          <h2 className="section-title">घटनाक्रम</h2>
          <p className="section-subtitle">
            कुछ दिन, कुछ फैसले और बहुत सारे सवाल—इस टाइमलाइन में पिता की
            यात्राची कथा दर्ज है।
          </p>
        </div>
        <div className="timeline">
          {timeline.map((item) => (
            <article key={item.title} className="timeline-item card">
              <h3 style={{ fontSize: "1.25rem", fontWeight: 600 }}>{item.title}</h3>
              <p style={{ marginTop: "0.5rem", color: "rgba(248, 250, 252, 0.85)" }}>
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="card emotion">
          <h2 className="section-title" style={{ fontSize: "1.5rem" }}>
            पिता की प्रतिज्ञा
          </h2>
          <p>
            यह कहानी सिर्फ विरोध की नहीं, बल्कि एक पिता के दायित्व की पहचान की
            है। आस्था और परंपरा के बीच जिस क्षण बच्चे की इच्छा खोने लगती है, वही
            क्षण माता-पिता के लिए सबसे कठिन इम्तिहान बन जाता है।
          </p>
          <ul style={{ display: "grid", gap: "0.75rem", paddingLeft: "1.1rem" }}>
            {fatherVows.map((vow) => (
              <li key={vow} style={{ color: "var(--text-muted)" }}>
                {vow}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="card emotion">
          <h2 className="section-title" style={{ fontSize: "1.5rem" }}>
            सवाल जो बाकी रह गए
          </h2>
          <p>
            क्या विश्वास अपनी जगह पर मजबूत रह सकता है जब बच्चे की आवाज़ उससे अलग
            हो? और क्या समाज छोटे कंधों पर इतनी बड़ी आज्ञाओं का बोझ डालने को तैयार
            रहता है? पिता का जवाब स्पष्ट था—“विश्वास, तब तक ठीक है जब तक वह
            मासूमियत से बड़ा नहीं हो जाता।”
          </p>
        </div>
      </section>

      <section className="section">
        <div className="glass cta">
          <h2>आख़िरी बात</h2>
          <p>
            यह कहानी किसी एक परिवार तक सीमित नहीं। हर जगह ऐसे माता-पिता हैं जो
            बच्चों की अतुल्य संभावनाओं को बचाना चाहते हैं। यदि आप भी ऐसी किसी
            आवाज़ को जानते हैं, तो उसे सुनिए। शायद उसके भविष्य की दिशा वहीं तय
            हो रही हो।
          </p>
        </div>
      </section>
    </main>
  );
}
