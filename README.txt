========================================================================
GOVERNMENT ITI MADHUBANI SADAR - GITHUB HOSTING & MEDIA GUIDE
========================================================================

Aapke GitHub Repository ka structure bilkul aisa hona chahiye:

your-repo-name/
├── index.html          (Main website structure - ise baar-baar chhedne ki zaroorat nahi)
├── site-data.js        (Saari news, notices, naam, aur photo/video ki list yahan hai)
└── media/              (Saari photos, videos aur PDFs is folder me upload karein)
    ├── logo.png
    ├── campus-banner.jpg
    ├── principal.jpg
    ├── vice-principal.jpg
    ├── faculty-1.jpg
    ├── photo-1.jpg
    ├── video-1.mp4
    └── notice-1.pdf

------------------------------------------------------------------------
1. GITHUB PAR 'media/' FOLDER KAISE BANAYEIN AUR MEDIA UPLOAD KAREIN?
------------------------------------------------------------------------
- GitHub par apne repository me "Add file" -> "Create new file" par click karein.
- File name box me type karein:   media/README.txt
  (Jaise hi aap '/' type karenge, GitHub apne aap 'media' folder bana dega).
- Neeche "Commit changes" daba dein.
- Ab 'media' folder ke andar jaakar "Add file" -> "Upload files" se apni photos,
  videos (.mp4), aur PDFs upload karein.

------------------------------------------------------------------------
2. STANDARD FILE NAMING FORMAT (Photo / Video / PDF)
------------------------------------------------------------------------
- Institute Logo        ->  media/logo.png
- Hero Banner Photo     ->  media/campus-banner.jpg
- Principal Photo       ->  media/principal.jpg
- Vice-Principal Photo  ->  media/vice-principal.jpg
- Faculty Photos        ->  media/faculty-1.jpg, media/faculty-2.jpg ...
- Gallery Photos        ->  media/photo-1.jpg, media/photo-2.jpg ...
- Gallery Videos        ->  media/video-1.mp4, media/video-2.mp4 ...
- Notice PDFs           ->  media/notice-1.pdf, media/notice-2.pdf ...

(Note: Agar kisi photo ko abhi upload nahi kiya hai, tab bhi website nahi tootegi—
uski jagah clean initials ya placeholder icon apne aap dikhega!)

------------------------------------------------------------------------
3. NEWS, NOTICE, FACULTY YA VIDEO LIST KAISE UPDATE KAREIN?
------------------------------------------------------------------------
- GitHub par sirf 'site-data.js' file kholein aur pencil icon (Edit) par click karein.
- Top Marquee News badalne ke liye 'marqueeUpdates' me nayi line likhein.
- Naya Notice ya PDF jodne ke liye 'notices' me ek block copy-paste karein.
- Naya Video ya Photo jodne ke liye 'mediaGallery' me ek block copy-paste karein.
- 'Commit changes' karte hi 1-2 minute me live website update ho jayegi.
