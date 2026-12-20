/**
 * Privacy policy texts for the Authors Example demo.
 *
 * The German version is the legally binding one; English, Turkish and Arabic
 * are translations for convenience. The wording covers the information duties
 * of Art. 13 GDPR and the storage rules of § 25 TDDDG, but it is not legal
 * advice: have it reviewed by a lawyer before production use.
 *
 * Paragraph entries may be a string (rendered as <p>) or an array of strings
 * (rendered as <ul>). Inline `code` and [label](url) links are supported.
 */
export const PRIVACY_LANGUAGES = [
  { code: "de", label: "Deutsch", dir: "ltr", binding: true },
  { code: "en", label: "English", dir: "ltr" },
  { code: "tr", label: "Türkçe", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
];

export const PRIVACY_POLICY = {
  de: {
    title: "Datenschutzerklärung",
    subtitle: "Authors Example · Demo-Anwendung",
    languageLabel: "Sprache",
    close: "Verstanden",
    translationNote: null,
    demoNotice:
      "Demo-Anwendung: Bitte nur fiktive Namen, Test-E-Mail-Adressen und Beispieldaten verwenden. Keine echten personenbezogenen oder sensiblen Daten eingeben. Inhalte, die hier eingegeben werden, können für andere Nutzer dieser Demo sichtbar sein.",
    sections: [
      {
        title: "Verantwortlicher und Kontakt",
        paragraphs: [
          "Verantwortlicher für die Datenverarbeitung im Sinne von Art. 4 Nr. 7 DSGVO ist:",
          "Abdullah Alaswad, Kammerstr. 104, 47057 Duisburg, Deutschland. E-Mail: info@abdullah-alaswad.link. Impressum: [abdullah-alaswad.link/impressum](https://abdullah-alaswad.link/impressum).",
          "Bei Fragen zum Datenschutz oder zur Ausübung Ihrer Rechte können Sie sich jederzeit an diese Adresse wenden.",
        ],
      },
      {
        title: "Zweck und Umfang dieser Anwendung",
        paragraphs: [
          "Authors Example ist eine nicht-kommerzielle Demo-Anwendung zur Verwaltung und Anzeige von Autorinnen und Autoren. Die Anwendung verwendet Anmeldedaten aus dem begleitenden Authentifizierungsdienst user-auth-react und speichert die von Ihnen eingegebenen Autorendatensätze im Backend. Es gibt keine Werbung, kein Tracking und keine Analyse durch Dritte.",
        ],
      },
      {
        title: "Hosting und Server-Logfiles",
        paragraphs: [
          "Die Anwendung läuft auf einem eigenen Server des Verantwortlichen (nginx in einem Docker-Container). Beim Aufruf verarbeitet der Webserver automatisch Daten, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Datei bzw. URL, HTTP-Statuscode, übertragene Datenmenge, Referrer-URL sowie Browser- und Betriebssysteminformationen (User-Agent).",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im technisch fehlerfreien Betrieb, der Stabilität und der Sicherheit der Anwendung (z. B. Abwehr von Angriffen). Die Logdaten werden nicht mit anderen Datenquellen zusammengeführt und nicht an Dritte weitergegeben, außer dies ist gesetzlich vorgeschrieben.",
          "Speicherdauer: Die Logfiles werden nur so lange gespeichert, wie es für die genannten Zwecke erforderlich ist, und danach gelöscht oder anonymisiert, sofern sie nicht zur Aufklärung eines Sicherheitsvorfalls benötigt werden. Die konkrete Aufbewahrungsdauer richtet sich nach der Log-Rotation des Servers.",
        ],
      },
      {
        title: "Anmeldung, Konto und Authentifizierung",
        paragraphs: [
          "Für die Nutzung des Autorenbereichs ist eine Anmeldung über den begleitenden Dienst user-auth-react erforderlich. Nach erfolgreicher Anmeldung speichert diese Anwendung:",
          [
            "`token` im localStorage Ihres Browsers: ein signiertes, aber nicht verschlüsseltes JWT mit Nutzer-ID, Name und E-Mail-Adresse; es wird beim Abmelden oder Ablauf gelöscht.",
            "`jwt_token` als Cookie: Pfad `/`, `SameSite=Lax`, auf HTTPS mit `Secure`, gültig bis zum Ablauf des Tokens; auf der Domain abdullah-alaswad.link für die Subdomains dieses Angebots freigegeben. Das Cookie dient der gemeinsamen Anmeldung zwischen den Anwendungen.",
          ],
          "Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertrag bzw. vorvertragliche Maßnahmen) sowie § 25 Abs. 2 TDDDG für die technisch notwendige Speicherung.",
          "Hinweis: Das JWT ist wie ein Passwort zu behandeln. Bei Verdacht auf Missbrauch bitte abmelden und Kontakt aufnehmen. Speicherdauer: bis zum Ablauf des Tokens oder bis zur Abmeldung.",
        ],
      },
      {
        title: "Autorendatensätze und Profildaten",
        paragraphs: [
          "Wenn Sie im angemeldeten Bereich Autorinnen und Autoren anlegen, verarbeitet das Backend die von Ihnen eingegebenen Angaben: Name, E-Mail-Adresse, Ort, GitHub- und Twitter-Handle sowie den neuesten Artikel. Diese Daten werden in der Datenbank der Demo gespeichert und anderen Nutzern der Demo angezeigt. Bitte geben Sie keine echten personenbezogenen Daten Dritter ein.",
          "Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO für die Bereitstellung der Funktion; Art. 6 Abs. 1 lit. a DSGVO, soweit Sie freiwillig zusätzliche Angaben (z. B. Ort oder Social-Media-Handles) eintragen. Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen.",
          "Pflichtangaben: Ohne Anmeldung können Sie den Autorenbereich nicht nutzen. Innerhalb des Formulars sind die als erforderlich gekennzeichneten Felder nötig, um einen Eintrag zu speichern. Speicherdauer: bis Sie den Eintrag löschen, das Konto gelöscht wird oder die Demo-Daten zurückgesetzt werden.",
        ],
      },
      {
        title: "Cookies und lokale Speicherung",
        paragraphs: [
          "Diese Anwendung setzt keine Marketing- oder Analyse-Cookies ein. Technisch notwendig sind:",
          [
            "`token` (localStorage) zur Verwaltung der Anmeldung,",
            "`jwt_token` (Cookie) zur Sitzungsverwaltung und gemeinsamen Anmeldung mit user-auth-react,",
            "`privacy_consent` (localStorage), um Ihre Entscheidung im Consent-Banner zu speichern.",
          ],
          "Optional, nur mit Ihrer Einwilligung: `privacy_language` (localStorage), um die von Ihnen gewählte Sprache der Anwendung zu speichern. Diese Einwilligung erteilen Sie über das Banner und können sie jederzeit über „Datenschutz-Einstellungen“ im Footer widerrufen.",
          "Die Speicherung technisch notwendiger Informationen erfolgt gemäß § 25 Abs. 2 TDDDG ohne Einwilligung, da sie für die Bereitstellung des ausdrücklich gewünschten Dienstes erforderlich ist. Die optionale Sprachspeicherung erfolgt auf Grundlage Ihrer Einwilligung nach § 25 Abs. 1 TDDDG. Soweit personenbezogene Daten verarbeitet werden, erfolgt dies auf Grundlage von Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO, bei der Sprachspeicherung auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO.",
          "Sie können Cookies und lokale Speicher in Ihren Browsereinstellungen jederzeit löschen. Danach ist eine erneute Anmeldung erforderlich.",
        ],
      },
      {
        title: "Empfänger und Dritte",
        paragraphs: [
          "Eine Weitergabe zu Werbe- oder Analysezwecken findet nicht statt; Daten werden nicht verkauft. Empfänger können sein:",
          [
            "der vom Verantwortlichen betriebene Server bzw. die Hosting-Infrastruktur,",
            "der Authentifizierungsdienst user-auth-react und die zugehörige Auth-API zur Anmeldung,",
            "die Autoren-API zur Verwaltung der Einträge.",
          ],
          "Beim Anklicken externer Links (z. B. GitHub, Twitter/X, Impressum) gelten die Datenschutzbestimmungen der jeweiligen Anbieter. Auf deren Verarbeitung haben wir keinen Einfluss. Bei Kontakt per E-Mail verarbeitet der E-Mail-Anbieter die Nachricht und die darin enthaltenen Daten.",
        ],
      },
      {
        title: "Übermittlung in Drittstaaten",
        paragraphs: [
          "Eine Übermittlung Ihrer Daten in Länder außerhalb der EU/EWR ist durch diese Anwendung nicht vorgesehen. Sollten künftig Dienstleister außerhalb der EU/EWR eingesetzt werden, wird diese Erklärung aktualisiert und es werden die erforderlichen Garantien nach Art. 44 ff. DSGVO sichergestellt.",
        ],
      },
      {
        title: "Ihre Rechte",
        paragraphs: [
          "Sie haben gegenüber dem Verantwortlichen nach der DSGVO folgende Rechte:",
          [
            "Auskunft über die verarbeiteten Daten (Art. 15),",
            "Berichtigung unrichtiger Daten (Art. 16),",
            "Löschung (Art. 17),",
            "Einschränkung der Verarbeitung (Art. 18),",
            "Datenübertragbarkeit (Art. 20),",
            "Widerspruch gegen die Verarbeitung (Art. 21), insbesondere bei Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f,",
            "Widerruf einer Einwilligung (Art. 7 Abs. 3) mit Wirkung für die Zukunft.",
          ],
          "Zur Ausübung genügt eine E-Mail an info@abdullah-alaswad.link.",
          "Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO). Zuständig ist die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2-4, 40213 Düsseldorf, [www.ldi.nrw.de](https://www.ldi.nrw.de).",
        ],
      },
      {
        title: "Keine automatisierte Entscheidungsfindung",
        paragraphs: [
          "Eine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22 DSGVO findet nicht statt.",
        ],
      },
      {
        title: "Datensicherheit",
        paragraphs: [
          "Der Verantwortliche trifft angemessene technische und organisatorische Maßnahmen (Art. 32 DSGVO), um Ihre Daten zu schützen. Bitte beachten Sie, dass die Anwendung eine Demo ist und keine produktionsüblichen Garantien, Backups oder Verfügbarkeitszusagen bietet. Bitte nutzen Sie keine echten sensiblen Daten und teilen Sie Ihr Anmeldetoken nicht.",
        ],
      },
      {
        title: "Änderungen dieser Datenschutzerklärung",
        paragraphs: [
          "Diese Datenschutzerklärung wird bei Änderungen der Verarbeitung oder der Rechtslage angepasst. Es gilt die jeweils auf dieser Seite abrufbare Fassung.",
          "Stand: Dezember 2026. Die deutsche Fassung ist rechtlich verbindlich; die englische, türkische und arabische Fassung sind Übersetzungen zur Information.",
        ],
      },
    ],
  },

  en: {
    title: "Privacy policy",
    subtitle: "Authors Example · demonstration app",
    languageLabel: "Language",
    close: "Got it",
    translationNote:
      "This is a translation. The German version is the legally binding one.",
    demoNotice:
      "Demo application: use fictional names, test email addresses and sample content only. Do not enter real personal or sensitive data. Anything you enter here may be visible to other people using this demo.",
    sections: [
      {
        title: "Controller and contact",
        paragraphs: [
          "The controller for data processing within the meaning of Art. 4(7) GDPR is:",
          "Abdullah Alaswad, Kammerstr. 104, 47057 Duisburg, Germany. Email: info@abdullah-alaswad.link. Imprint: [abdullah-alaswad.link/impressum](https://abdullah-alaswad.link/impressum).",
          "You may contact this address at any time with questions about data protection or to exercise your rights.",
        ],
      },
      {
        title: "Purpose and scope of this application",
        paragraphs: [
          "Authors Example is a non-commercial demo application for managing and displaying author records. It uses sign-in data from the companion authentication service user-auth-react and stores the author records you enter in the backend. There is no advertising, tracking or third-party analytics.",
        ],
      },
      {
        title: "Hosting and server log files",
        paragraphs: [
          "The application runs on the controller's own server (nginx in a Docker container). When you access it, the web server automatically processes data sent by your browser: IP address, date and time of access, requested file or URL, HTTP status code, amount of data transferred, referrer URL, and browser and operating system information (user agent).",
          "The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is the technically error-free operation, stability and security of the application (for example, defending against attacks). Log data is not combined with other data sources and is not shared with third parties unless required by law.",
          "Storage duration: log files are kept only as long as necessary for the purposes above and are then deleted or anonymized, unless they are needed to investigate a security incident. The actual retention period depends on the server's log rotation.",
        ],
      },
      {
        title: "Sign-in, account and authentication",
        paragraphs: [
          "Using the authors area requires signing in through the companion service user-auth-react. After a successful sign-in, this application stores:",
          [
            "`token` in your browser's localStorage: a signed but unencrypted JWT containing your user ID, name and email address; it is deleted on logout or expiry.",
            "`jwt_token` as a cookie: path `/`, `SameSite=Lax`, `Secure` on HTTPS, valid until the token expires; shared on the domain abdullah-alaswad.link across the subdomains of this offering. The cookie provides shared sign-in between the applications.",
          ],
          "Legal basis: Art. 6(1)(b) GDPR (contract or pre-contractual measures) and § 25(2) TDDDG for technically necessary storage.",
          "Note: treat the JWT like a password. If you suspect misuse, log out and contact us. Storage duration: until the token expires or you log out.",
        ],
      },
      {
        title: "Author records and profile data",
        paragraphs: [
          "When you create authors while signed in, the backend processes the details you enter: name, email address, location, GitHub and Twitter handles, and latest article. This data is stored in the demo database and shown to other users of the demo. Do not enter real personal data about other people.",
          "Legal basis: Art. 6(1)(b) GDPR for providing the feature; Art. 6(1)(a) GDPR to the extent you voluntarily provide additional details (such as location or social media handles). You may withdraw consent at any time with effect for the future.",
          "Required information: you cannot use the authors area without signing in. Within the form, fields marked as required are necessary to save a record. Storage duration: until you delete the record, the account is deleted, or the demo data is reset.",
        ],
      },
      {
        title: "Cookies and local storage",
        paragraphs: [
          "This application does not use marketing or analytics cookies. The following are technically necessary:",
          [
            "`token` (localStorage) to manage sign-in,",
            "`jwt_token` (cookie) for session management and shared sign-in with user-auth-react,",
            "`privacy_consent` (localStorage) to remember your choice in the consent banner.",
          ],
          "Optional, only with your consent: `privacy_language` (localStorage) to remember the language you chose for the application. You give this consent through the banner and can withdraw it at any time via “Privacy settings” in the footer.",
          "Storing technically necessary information takes place under § 25(2) TDDDG without consent because it is necessary to provide the service you expressly requested. Optional language storage is based on your consent under § 25(1) TDDDG. Where personal data is processed, this is based on Art. 6(1)(b) or (f) GDPR, and for language storage on Art. 6(1)(a) GDPR.",
          "You can delete cookies and local storage at any time in your browser settings. You will then need to sign in again.",
        ],
      },
      {
        title: "Recipients and third parties",
        paragraphs: [
          "Data is not shared for advertising or analytics purposes and is not sold. Recipients may include:",
          [
            "the server or hosting infrastructure operated by the controller,",
            "the authentication service user-auth-react and its auth API for signing in,",
            "the authors API for managing records.",
          ],
          "When you click external links (for example GitHub, Twitter/X or the imprint), the privacy policies of the respective providers apply. We have no influence over their processing. If you contact us by email, the email provider processes the message and the data it contains.",
        ],
      },
      {
        title: "Transfers to third countries",
        paragraphs: [
          "This application does not intend to transfer your data to countries outside the EU/EEA. If service providers outside the EU/EEA are used in the future, this notice will be updated and the necessary safeguards under Art. 44 et seq. GDPR will be ensured.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "Under the GDPR you have the following rights towards the controller:",
          [
            "access to the data processed (Art. 15),",
            "rectification of inaccurate data (Art. 16),",
            "erasure (Art. 17),",
            "restriction of processing (Art. 18),",
            "data portability (Art. 20),",
            "objection to processing (Art. 21), in particular where processing is based on Art. 6(1)(f),",
            "withdrawal of consent (Art. 7(3)) with effect for the future.",
          ],
          "To exercise them, an email to info@abdullah-alaswad.link is sufficient.",
          "You also have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). The competent authority is the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW), Kavalleriestraße 2-4, 40213 Düsseldorf, [www.ldi.nrw.de](https://www.ldi.nrw.de).",
        ],
      },
      {
        title: "No automated decision-making",
        paragraphs: [
          "No automated decision-making, including profiling, within the meaning of Art. 22 GDPR takes place.",
        ],
      },
      {
        title: "Data security",
        paragraphs: [
          "The controller takes appropriate technical and organizational measures (Art. 32 GDPR) to protect your data. Please note that this application is a demo and offers no production-grade guarantees, backups or availability commitments. Do not use real sensitive data and do not share your sign-in token.",
        ],
      },
      {
        title: "Changes to this privacy policy",
        paragraphs: [
          "This privacy policy is updated when processing or the legal situation changes. The version available on this page applies.",
          "Last updated: December 2026. The German version is legally binding; the English, Turkish and Arabic versions are translations for information.",
        ],
      },
    ],
  },

  tr: {
    title: "Gizlilik Politikası",
    subtitle: "Authors Example · demo uygulaması",
    languageLabel: "Dil",
    close: "Anladım",
    translationNote:
      "Bu bir çeviridir. Hukuken bağlayıcı olan Almanca sürümdür.",
    demoNotice:
      "Demo uygulaması: Lütfen yalnızca hayali isimler, test e-posta adresleri ve örnek içerik kullanın. Gerçek kişisel veya hassas veriler girmeyin. Buraya girdiğiniz içerikler bu demoyu kullanan diğer kişilerce görülebilir.",
    sections: [
      {
        title: "Sorumlu ve iletişim",
        paragraphs: [
          "GDPR Madde 4(7) anlamında veri işlemeden sorumlu olan:",
          "Abdullah Alaswad, Kammerstr. 104, 47057 Duisburg, Almanya. E-posta: info@abdullah-alaswad.link. Impressum (yasal bilgiler): [abdullah-alaswad.link/impressum](https://abdullah-alaswad.link/impressum).",
          "Veri korumayla ilgili sorularınız veya haklarınızı kullanmak için bu adrese istediğiniz zaman başvurabilirsiniz.",
        ],
      },
      {
        title: "Bu uygulamanın amacı ve kapsamı",
        paragraphs: [
          "Authors Example, yazarları yönetmek ve görüntülemek için kullanılan ticari olmayan bir demo uygulamasıdır. Uygulama, yan hizmet olan user-auth-react kimlik doğrulama servisinden giriş bilgilerini alır ve girdiğiniz yazar kayıtlarını arka uçta saklar. Reklam, izleme veya üçüncü taraf analizi yoktur.",
        ],
      },
      {
        title: "Barındırma ve sunucu günlükleri",
        paragraphs: [
          "Uygulama, sorumlunun kendi sunucusunda (Docker konteynerinde nginx) çalışır. Bir sayfayı açtığınızda web sunucusu tarayıcınızın otomatik olarak ilettiği şu verileri işler: IP adresi, erişim tarihi ve saati, açılan dosya/URL, HTTP durum kodu, aktarılan veri miktarı, yönlendiren URL ile tarayıcı ve işletim sistemi bilgileri (user agent).",
          "Hukuki dayanak: GDPR Madde 6(1)(f). Meşru menfaatimiz, uygulamanın teknik olarak sorunsuz çalışması, kararlılığı ve güvenliğidir (ör. saldırıların önlenmesi). Günlük verileri başka veri kaynaklarıyla birleştirilmez ve yasal zorunluluk olmadıkça üçüncü kişilerle paylaşılmaz.",
          "Saklama süresi: Günlük dosyaları yalnızca belirtilen amaçlar için gerekli olduğu sürece saklanır, ardından silinir veya anonimleştirilir; bir güvenlik olayının aydınlatılması için gerekliyse daha uzun süre saklanabilir. Somut süre sunucunun günlük rotasyonuna bağlıdır.",
        ],
      },
      {
        title: "Giriş, hesap ve kimlik doğrulama",
        paragraphs: [
          "Yazarlar bölümünü kullanmak için user-auth-react üzerinden giriş yapmanız gerekir. Başarılı girişten sonra bu uygulama şunları saklar:",
          [
            "Tarayıcınızın localStorage alanında `token`: kullanıcı kimliği, ad ve e-posta içeren, imzalanmış ancak şifrelenmemiş bir JWT; çıkış yapınca veya süresi dolunca silinir.",
            "Çerez olarak `jwt_token`: yol `/`, `SameSite=Lax`, HTTPS'te `Secure`, token süresine kadar geçerli; abdullah-alaswad.link alan adında bu hizmetin alt alan adları için paylaşılır. Çerez, uygulamalar arasında ortak oturum açmaya hizmet eder.",
          ],
          "Hukuki dayanak: GDPR Madde 6(1)(b) (sözleşme veya sözleşme öncesi önlemler) ve teknik olarak gerekli saklama için TDDDG Madde 25(2).",
          "Not: JWT bir parola gibi korunmalıdır. Kötüye kullanım şüphesinde çıkış yapıp bizimle iletişime geçin. Saklama süresi: tokenın süresi dolana veya çıkış yapana kadar.",
        ],
      },
      {
        title: "Yazar kayıtları ve profil verileri",
        paragraphs: [
          "Giriş yaptıktan sonra yazar oluşturduğunuzda arka uç, girdiğiniz şu bilgileri işler: ad, e-posta adresi, konum, GitHub ve Twitter kullanıcı adları ve en son makale. Bu veriler demo veritabanında saklanır ve demonun diğer kullanıcılarına gösterilir. Lütfen üçüncü kişilere ait gerçek kişisel veriler girmeyin.",
          "Hukuki dayanak: işlevin sunulması için GDPR Madde 6(1)(b); gönüllü olarak ek bilgi (ör. konum veya sosyal medya kullanıcı adları) girdiğiniz ölçüde Madde 6(1)(a). Verdiğiniz rızayı geleceğe etkili olmak üzere istediğiniz zaman geri çekebilirsiniz.",
          "Zorunlu bilgiler: Giriş yapmadan yazarlar bölümünü kullanamazsınız. Formda zorunlu olarak işaretlenen alanlar kayıt oluşturmak için gereklidir. Saklama süresi: kaydı silene, hesap silinene veya demo verileri sıfırlanana kadar.",
        ],
      },
      {
        title: "Çerezler ve yerel depolama",
        paragraphs: [
          "Bu uygulama pazarlama veya analiz çerezi kullanmaz. Teknik olarak gerekli olanlar:",
          [
            "oturum yönetimi için `token` (localStorage),",
            "oturum yönetimi ve user-auth-react ile ortak giriş için `jwt_token` (çerez),",
            "onay bannerındaki kararınızı saklamak için `privacy_consent` (localStorage).",
          ],
          "İsteğe bağlı, yalnızca rızanızla: `privacy_language` (localStorage), uygulama için seçtiğiniz dili hatırlamak üzere. Bu rızayı banner üzerinden verirsiniz ve footer'daki “Gizlilik ayarları” üzerinden istediğiniz zaman geri çekebilirsiniz.",
          "Teknik olarak gerekli bilgilerin saklanması, açıkça talep ettiğiniz hizmetin sunulması için gerekli olduğundan TDDDG Madde 25(2) uyarınca rıza olmadan yapılır. İsteğe bağlı dil saklama, TDDDG Madde 25(1) uyarınca verdiğiniz rızaya dayanır. Kişisel veri işlenmesi söz konusu olduğunda GDPR Madde 6(1)(b) veya (f), dil saklama için Madde 6(1)(a) dayanak oluşturur.",
          "Çerezleri ve yerel depolamayı tarayıcı ayarlarınızdan istediğiniz zaman silebilirsiniz; sonrasında yeniden giriş yapmanız gerekir.",
        ],
      },
      {
        title: "Alıcılar ve üçüncü taraflar",
        paragraphs: [
          "Verileriniz reklam veya analiz amacıyla paylaşılmaz ve satılmaz. Alıcılar şunlar olabilir:",
          [
            "sorumlunun işlettiği sunucu veya barındırma altyapısı,",
            "giriş için user-auth-react kimlik doğrulama servisi ve ilgili kimlik doğrulama API'si,",
            "kayıtların yönetimi için yazarlar API'si.",
          ],
          "Harici bağlantılara (ör. GitHub, Twitter/X, Impressum) tıkladığınızda ilgili sağlayıcının gizlilik koşulları geçerlidir; bu işleme üzerinde etkimiz yoktur. E-posta ile iletişime geçerseniz e-posta sağlayıcısı mesajı ve içindeki verileri işler.",
        ],
      },
      {
        title: "Üçüncü ülkelere aktarım",
        paragraphs: [
          "Bu uygulama aracılığıyla verilerinizin AB/AEA dışındaki ülkelere aktarılması öngörülmemiştir. Gelecekte AB/AEA dışında hizmet sağlayıcı kullanılırsa bu bildirim güncellenecek ve GDPR Madde 44 vd. uyarınca gerekli güvenceler sağlanacaktır.",
        ],
      },
      {
        title: "Haklarınız",
        paragraphs: [
          "GDPR uyarınca sorumluya karşı şu haklara sahipsiniz:",
          [
            "işlenen verilere erişim (Madde 15),",
            "yanlış verilerin düzeltilmesi (Madde 16),",
            "silme (Madde 17),",
            "işlemenin kısıtlanması (Madde 18),",
            "veri taşınabilirliği (Madde 20),",
            "işlemeye itiraz (Madde 21), özellikle Madde 6(1)(f) kapsamındaki işlemede,",
            "rızanın geri çekilmesi (Madde 7(3)), geleceğe etkili olmak üzere.",
          ],
          "Haklarınızı kullanmak için info@abdullah-alaswad.link adresine e-posta göndermeniz yeterlidir.",
          "Ayrıca bir veri koruma denetim makamına şikâyet hakkınız vardır (Madde 77 GDPR). Yetkili makam: Kuzey Ren-Vestfalya Eyaleti Veri Koruma ve Bilgi Özgürlüğü Komiseri (LDI NRW), Kavalleriestraße 2-4, 40213 Düsseldorf, [www.ldi.nrw.de](https://www.ldi.nrw.de).",
        ],
      },
      {
        title: "Otomatik karar verme yok",
        paragraphs: [
          "GDPR Madde 22 anlamında profil çıkarma dahil otomatik karar verme gerçekleştirilmez.",
        ],
      },
      {
        title: "Veri güvenliği",
        paragraphs: [
          "Sorumlu, verilerinizi korumak için uygun teknik ve idari önlemler alır (Madde 32 GDPR). Lütfen bunun bir demo olduğunu, üretim düzeyinde garanti, yedekleme veya kullanılabilirlik taahhüdü sunmadığını unutmayın. Gerçek hassas veri kullanmayın ve giriş tokenınızı paylaşmayın.",
        ],
      },
      {
        title: "Bu gizlilik bildirimindeki değişiklikler",
        paragraphs: [
          "Bu gizlilik bildirimi, işleme veya hukuki durum değiştiğinde güncellenir. Bu sayfada yayımlanan son sürüm geçerlidir.",
          "Son güncelleme: Aralık 2026. Almanca sürüm hukuken bağlayıcıdır; İngilizce, Türkçe ve Arapça sürümler bilgilendirme amaçlı çevirilerdir.",
        ],
      },
    ],
  },

  ar: {
    title: "سياسة الخصوصية",
    subtitle: "Authors Example · تطبيق تجريبي",
    languageLabel: "اللغة",
    close: "فهمت",
    translationNote:
      "هذه ترجمة. النسخة الألمانية هي الملزمة قانونًا.",
    demoNotice:
      "تطبيق تجريبي: يرجى استخدام أسماء وهمية وعناوين بريد إلكتروني للاختبار ومحتوى تجريبي فقط. لا تُدخل بيانات شخصية أو حساسة حقيقية. قد يكون المحتوى الذي تدخله هنا مرئيًا لمستخدمين آخرين لهذا التطبيق التجريبي.",
    sections: [
      {
        title: "المسؤول عن المعالجة والتواصل",
        paragraphs: [
          "المسؤول عن معالجة البيانات وفقًا للمادة 4(7) من اللائحة الأوروبية العامة لحماية البيانات (GDPR/DSGVO):",
          "عبد الله الأسود (Abdullah Alaswad)، Kammerstr. 104، 47057 Duisburg، ألمانيا. البريد الإلكتروني: info@abdullah-alaswad.link. بيانات الناشر (Impressum): [abdullah-alaswad.link/impressum](https://abdullah-alaswad.link/impressum).",
          "يمكنك التواصل مع هذا العنوان في أي وقت بشأن حماية البيانات أو لممارسة حقوقك.",
        ],
      },
      {
        title: "الغرض ونطاق هذا التطبيق",
        paragraphs: [
          "Authors Example تطبيق تجريبي غير تجاري لإدارة وعرض بيانات المؤلفين. يستخدم التطبيق بيانات تسجيل الدخول من خدمة المصادقة المرافقة user-auth-react ويحفظ سجلات المؤلفين التي تدخلها في الخادم الخلفي. لا توجد إعلانات ولا تتبع ولا تحليلات من طرف ثالث.",
        ],
      },
      {
        title: "الاستضافة وسجلات الخادم",
        paragraphs: [
          "يعمل التطبيق على خادم خاص بالمسؤول (nginx داخل حاوية Docker). عند فتح الصفحة يعالج خادم الويب تلقائيًا البيانات التي يرسلها متصفحك: عنوان IP، التاريخ والوقت، الملف أو الرابط المطلوب، رمز حالة HTTP، حجم البيانات المنقولة، رابط الإحالة، ومعلومات المتصفح ونظام التشغيل (User-Agent).",
          "الأساس القانوني: المادة 6(1)(f) GDPR. مصلحتنا المشروعة هي التشغيل السليم والمستقر والآمن للتطبيق (مثل منع الهجمات). لا تُجمع بيانات السجل مع مصادر أخرى، ولا تُشارك مع أطراف ثالثة إلا إذا أوجب القانون ذلك.",
          "مدة الحفظ: تُحفظ ملفات السجل فقط للمدة اللازمة للأغراض المذكورة ثم تُحذف أو تُجهَّل الهوية، ما لم تكن مطلوبة لتوضيح حادث أمني. تعتمد المدة الفعلية على إعداد تدوير السجلات في الخادم.",
        ],
      },
      {
        title: "تسجيل الدخول والحساب والمصادقة",
        paragraphs: [
          "لاستخدام قسم المؤلفين يجب تسجيل الدخول عبر user-auth-react. بعد نجاح تسجيل الدخول يحفظ هذا التطبيق:",
          [
            "`token` في localStorage: رمز JWT موقَّع لكنه غير مشفَّر ويحتوي على معرف المستخدم والاسم والبريد الإلكتروني؛ يُحذف عند تسجيل الخروج أو انتهاء الصلاحية.",
            "ملف تعريف الارتباط `jwt_token`: المسار `/`، و`SameSite=Lax`، و`Secure` عند HTTPS، صالح حتى انتهاء صلاحية الرمز، ويُشارك على النطاق abdullah-alaswad.link بين النطاقات الفرعية لهذه الخدمة. يهدف الملف إلى تسجيل دخول مشترك بين التطبيقات.",
          ],
          "الأساس القانوني: المادة 6(1)(b) GDPR (العقد أو الإجراءات قبل التعاقد)، وللتخزين الضروري تقنيًا المادة 25(2) TDDDG.",
          "ملاحظة: يجب التعامل مع JWT ككلمة مرور. عند الاشتباه بسوء الاستخدام، سجّل الخروج وتواصل معنا. مدة الحفظ: حتى انتهاء صلاحية الرمز أو تسجيل الخروج.",
        ],
      },
      {
        title: "سجلات المؤلفين وبيانات الملف الشخصي",
        paragraphs: [
          "عند إنشاء مؤلف بعد تسجيل الدخول، يعالج الخادم البيانات التي تدخلها: الاسم، البريد الإلكتروني، الموقع، حساب GitHub وTwitter، وأحدث مقال. تُحفظ هذه البيانات في قاعدة بيانات التطبيق التجريبي وتُعرض لمستخدمين آخرين. يرجى عدم إدخال بيانات شخصية حقيقية لأشخاص آخرين.",
          "الأساس القانوني: المادة 6(1)(b) GDPR لتقديم الوظيفة؛ والمادة 6(1)(a) بقدر ما تدخل معلومات إضافية طوعًا (مثل الموقع أو حسابات التواصل الاجتماعي). يمكنك سحب موافقتك في أي وقت وبأثر مستقبلي.",
          "البيانات الإلزامية: لا يمكنك استخدام قسم المؤلفين دون تسجيل الدخول. الحقول المعلَّمة كإلزامية في النموذج ضرورية لحفظ السجل. مدة الحفظ: حتى تحذف السجل أو يُحذف الحساب أو تُعاد بيانات التطبيق التجريبي.",
        ],
      },
      {
        title: "ملفات تعريف الارتباط والتخزين المحلي",
        paragraphs: [
          "لا يستخدم هذا التطبيق ملفات تعريف ارتباط تسويقية أو تحليلية. الملفات الضرورية تقنيًا:",
          [
            "`token` (localStorage) لإدارة تسجيل الدخول،",
            "`jwt_token` (ملف تعريف ارتباط) لإدارة الجلسة وتسجيل الدخول المشترك مع user-auth-react،",
            "`privacy_consent` (localStorage) لحفظ اختيارك في لافتة الموافقة.",
          ],
          "اختياري، بموافقتك فقط: `privacy_language` (localStorage) لحفظ اللغة التي اخترتها للتطبيق. تمنح هذه الموافقة عبر اللافتة ويمكنك سحبها في أي وقت من خلال «إعدادات الخصوصية» في التذييل.",
          "يتم تخزين المعلومات الضرورية تقنيًا وفقًا للمادة 25(2) TDDDG دون موافقة لأنه ضروري لتقديم الخدمة التي طلبتها صراحة. أما تخزين اللغة الاختياري فيستند إلى موافقتك وفقًا للمادة 25(1) TDDDG. وعند معالجة بيانات شخصية، يكون الأساس هو المادة 6(1)(b) أو (f) GDPR، ولتخزين اللغة المادة 6(1)(a) GDPR.",
          "يمكنك حذف ملفات تعريف الارتباط والتخزين المحلي في أي وقت من إعدادات المتصفح؛ وسيلزمك تسجيل الدخول من جديد بعد ذلك.",
        ],
      },
      {
        title: "الجهات المتلقية والأطراف الثالثة",
        paragraphs: [
          "لا تُشارك بياناتك لأغراض الإعلان أو التحليل ولا تُباع. يمكن أن تشمل الجهات المتلقية:",
          [
            "الخادم أو البنية الاستضافية التي يديرها المسؤول،",
            "خدمة المصادقة user-auth-react وواجهة المصادقة المرتبطة بها لتسجيل الدخول،",
            "واجهة المؤلفين لإدارة السجلات.",
          ],
          "عند النقر على روابط خارجية (مثل GitHub أو Twitter/X أو Impressum) تسري سياسات الخصوصية لدى مزوديها، وليس لنا تأثير على معالجتهم. إذا تواصلت معنا بالبريد الإلكتروني، يعالج مزود البريد الرسالة والبيانات الواردة فيها.",
        ],
      },
      {
        title: "نقل البيانات إلى دول ثالثة",
        paragraphs: [
          "لا ينص هذا التطبيق على نقل بياناتك إلى دول خارج الاتحاد الأوروبي/المنطقة الاقتصادية الأوروبية. إذا استُخدم مقدمو خدمات خارج الاتحاد الأوروبي/المنطقة الاقتصادية الأوروبية مستقبلًا، فستُحدَّث هذه السياسة وستُضمَن الضمانات اللازمة وفقًا للمواد 44 وما بعدها من GDPR.",
        ],
      },
      {
        title: "حقوقك",
        paragraphs: [
          "وفقًا للائحة GDPR لديك الحقوق التالية تجاه المسؤول:",
          [
            "الوصول إلى البيانات المعالجة (المادة 15)،",
            "تصحيح البيانات غير الدقيقة (المادة 16)،",
            "الحذف (المادة 17)،",
            "تقييد المعالجة (المادة 18)،",
            "نقل البيانات (المادة 20)،",
            "الاعتراض على المعالجة (المادة 21)، خاصة عند المعالجة استنادًا إلى المادة 6(1)(f)،",
            "سحب الموافقة (المادة 7(3)) بأثر مستقبلي.",
          ],
          "لممارسة هذه الحقوق يكفي إرسال بريد إلكتروني إلى info@abdullah-alaswad.link.",
          "لديك أيضًا الحق في تقديم شكوى إلى سلطة إشراف على حماية البيانات (المادة 77 GDPR). السلطة المختصة: مفوضة ولاية شمال الراين-وستفاليا لحماية البيانات وحرية المعلومات (LDI NRW)، Kavalleriestraße 2-4، 40213 Düsseldorf، [www.ldi.nrw.de](https://www.ldi.nrw.de).",
        ],
      },
      {
        title: "لا قرارات آلية",
        paragraphs: [
          "لا يتم اتخاذ قرارات آلية بما في ذلك التنميط بالمفهوم الوارد في المادة 22 من GDPR.",
        ],
      },
      {
        title: "أمن البيانات",
        paragraphs: [
          "يتخذ المسؤول تدابير تقنية وتنظيمية مناسبة (المادة 32 GDPR) لحماية بياناتك. يرجى ملاحظة أن هذا التطبيق تجريبي ولا يقدم ضمانات أو نسخًا احتياطية أو التزامات توفر بمستوى الإنتاج. لا تستخدم بيانات حساسة حقيقية ولا تشارك رمز تسجيل الدخول الخاص بك.",
        ],
      },
      {
        title: "تعديلات هذه السياسة",
        paragraphs: [
          "تُحدَّث سياسة الخصوصية هذه عند تغيير المعالجة أو الوضع القانوني. تسري النسخة المنشورة على هذه الصفحة.",
          "آخر تحديث: ديسمبر 2026. النسخة الألمانية هي الملزمة قانونًا؛ والنسخ الإنجليزية والتركية والعربية ترجمات للمعلومات.",
        ],
      },
    ],
  },
};
