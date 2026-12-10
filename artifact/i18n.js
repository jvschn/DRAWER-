/* DRAWER$ translations: 中文, Bahasa Melayu, தமிழ்.
   The app is written in English. This file swaps every phrase it shows (screens, pop-ups, toasts, confirmations,
   placeholders, read-aloud) for the chosen language, as soon as it appears.
   In a key, # stands for a number or price and {} for any text such as a name or a place.
   A translation puts them back with {1}, {2}… in the order they appear in the English. Text in {} is translated too. */
const TR = {
  /* ---- Navigation and common words ---- */
  'My stuff': ['我的物品', 'Barang saya', 'என் பொருட்கள்'],
  'Market': ['市场', 'Pasar', 'சந்தை'],
  'Scan': ['扫描', 'Imbas', 'ஸ்கேன்'],
  'My deals': ['我的交易', 'Urusan saya', 'என் ஒப்பந்தங்கள்'],
  'Impact': ['影响', 'Impak', 'தாக்கம்'],
  'Settings': ['设置', 'Tetapan', 'அமைப்புகள்'],
  'Back': ['返回', 'Kembali', 'பின்செல்'],
  'Cancel': ['取消', 'Batal', 'ரத்துசெய்'],
  'Save': ['保存', 'Simpan', 'சேமி'],
  'Saved.': ['已保存。', 'Disimpan.', 'சேமிக்கப்பட்டது.'],
  'Edit': ['编辑', 'Sunting', 'திருத்து'],
  'Add': ['添加', 'Tambah', 'சேர்'],
  'Copy': ['复制', 'Salin', 'நகலெடு'],
  'Share': ['分享', 'Kongsi', 'பகிர்'],
  'Download': ['下载', 'Muat turun', 'பதிவிறக்கு'],
  'Send': ['发送', 'Hantar', 'அனுப்பு'],
  'Create': ['创建', 'Cipta', 'உருவாக்கு'],
  'New': ['新', 'Baharu', 'புதிய'],
  '+ New': ['+ 新建', '+ Baharu', '+ புதியது'],
  '+ Sell': ['+ 出售', '+ Jual', '+ விற்க'],
  '+ Add more': ['+ 添加更多', '+ Tambah lagi', '+ மேலும் சேர்'],
  'Undo': ['撤销', 'Buat asal', 'செயல்தவிர்'],
  'Undone.': ['已撤销。', 'Dibatalkan.', 'செயல்தவிர்க்கப்பட்டது.'],
  'Deleted.': ['已删除。', 'Dipadam.', 'நீக்கப்பட்டது.'],
  'Got it!': ['知道了！', 'Baik!', 'சரி!'],
  'All': ['全部', 'Semua', 'அனைத்தும்'],
  'Everything': ['全部', 'Semua', 'எல்லாம்'],
  'Best': ['最佳', 'Terbaik', 'சிறந்தது'],
  'Main': ['主要', 'Utama', 'முதன்மை'],
  'Today': ['今天', 'Hari ini', 'இன்று'],
  'When?': ['什么时候？', 'Bila?', 'எப்போது?'],
  'Unknown': ['未知', 'Tidak diketahui', 'தெரியவில்லை'],
  'You': ['你', 'Anda', 'நீங்கள்'],
  'Name': ['名字', 'Nama', 'பெயர்'],
  'Email': ['电子邮件', 'E-mel', 'மின்னஞ்சல்'],
  'Password': ['密码', 'Kata laluan', 'கடவுச்சொல்'],
  'Message': ['消息', 'Mesej', 'செய்தி'],
  'Item': ['物品', 'Barang', 'பொருள்'],
  'Listing': ['商品', 'Iklan', 'பட்டியல்'],
  'Type': ['类型', 'Jenis', 'வகை'],
  'Category': ['类别', 'Kategori', 'வகை'],
  'Description': ['描述', 'Penerangan', 'விளக்கம்'],
  'Brand': ['品牌', 'Jenama', 'பிராண்ட்'],
  'Model': ['型号', 'Model', 'மாடல்'],
  'Brand & model': ['品牌和型号', 'Jenama & model', 'பிராண்ட் & மாடல்'],
  'Condition': ['状况', 'Keadaan', 'நிலை'],
  'Condition:': ['状况：', 'Keadaan:', 'நிலை:'],
  'Weight:': ['重量：', 'Berat:', 'எடை:'],
  'Idea:': ['点子：', 'Idea:', 'யோசனை:'],
  'Extra details': ['更多细节', 'Butiran tambahan', 'கூடுதல் விவரங்கள்'],
  'More details': ['更多细节', 'Butiran lanjut', 'மேலும் விவரங்கள்'],
  'See all the details': ['查看所有细节', 'Lihat semua butiran', 'எல்லா விவரங்களையும் பார்'],
  'Language': ['语言', 'Bahasa', 'மொழி'],
  'Account': ['账户', 'Akaun', 'கணக்கு'],
  'History': ['记录', 'Sejarah', 'வரலாறு'],
  'Badges': ['徽章', 'Lencana', 'பதக்கங்கள்'],
  'Rooms': ['房间', 'Bilik', 'அறைகள்'],
  'Stars': ['星级', 'Bintang', 'நட்சத்திரங்கள்'],
  'Chats': ['聊天', 'Sembang', 'அரட்டைகள்'],
  'Chat': ['聊天', 'Sembang', 'அரட்டை'],
  'Sounds': ['声音', 'Bunyi', 'ஒலிகள்'],
  'Time range': ['时间范围', 'Julat masa', 'கால வரம்பு'],
  'Buying': ['购买中', 'Membeli', 'வாங்குதல்'],
  'Selling': ['出售中', 'Menjual', 'விற்பனை'],
  'Sold': ['已售', 'Terjual', 'விற்கப்பட்டது'],
  'Reserved': ['已保留', 'Ditempah', 'முன்பதிவு'],
  'Donation': ['捐赠', 'Derma', 'நன்கொடை'],
  'Repair café': ['维修咖啡馆', 'Kafe pembaikan', 'பழுதுபார்ப்பு கஃபே'],
  'E-waste': ['电子废物', 'E-sisa', 'மின்-கழிவு'],
  'AI guess, please check': ['AI 猜测，请核对', 'Tekaan AI, sila semak', 'AI ஊகம், சரிபார்க்கவும்'],
  'Recognised by AI': ['由 AI 识别', 'Dikenal pasti oleh AI', 'AI அடையாளம் கண்டது'],
  'Not recognised, add it for a better price': ['未能识别，添加后估价更准', 'Tidak dikenali, tambah untuk harga lebih tepat', 'அடையாளம் காணப்படவில்லை, சிறந்த விலைக்குச் சேர்க்கவும்'],
  'DRAWER$: turn your clutter into cash': ['DRAWER$：把杂物变成现金', 'DRAWER$: tukar barang bersepah jadi wang', 'DRAWER$: குப்பைகளைப் பணமாக்குங்கள்'],
  'Your home is a portfolio. Stop letting it depreciate.': ['你的家就是一份投资组合。别再让它贬值。', 'Rumah anda ialah portfolio. Jangan biarkan nilainya susut.', 'உங்கள் வீடு ஒரு முதலீட்டுத் தொகுப்பு. அதன் மதிப்பு குறைய விடாதீர்கள்.'],
  'Your home is a portfolio.': ['你的家就是一份投资组合。', 'Rumah anda ialah portfolio.', 'உங்கள் வீடு ஒரு முதலீட்டுத் தொகுப்பு.'],
  'Stop letting it depreciate.': ['别再让它贬值。', 'Jangan biarkan nilainya susut.', 'அதன் மதிப்பு குறைய விடாதீர்கள்.'],

  /* ---- Rooms, categories, condition ---- */
  'Living room': ['客厅', 'Ruang tamu', 'வரவேற்பறை'],
  'Bedroom': ['卧室', 'Bilik tidur', 'படுக்கையறை'],
  'Kitchen': ['厨房', 'Dapur', 'சமையலறை'],
  'Study': ['书房', 'Bilik belajar', 'படிப்பறை'],
  'Store room': ['储藏室', 'Stor', 'சேமிப்பு அறை'],
  'Home': ['家居', 'Rumah', 'வீடு'],
  'Other': ['其他', 'Lain-lain', 'மற்றவை'],
  'Phones': ['手机', 'Telefon', 'தொலைபேசிகள்'],
  'Computers': ['电脑', 'Komputer', 'கணினிகள்'],
  'TV & games': ['电视和游戏', 'TV & permainan', 'டிவி & விளையாட்டுகள்'],
  'Furniture': ['家具', 'Perabot', 'தளபாடங்கள்'],
  'Books': ['书籍', 'Buku', 'புத்தகங்கள்'],
  'Clothes': ['衣服', 'Pakaian', 'ஆடைகள்'],
  'phone': ['手机', 'telefon', 'தொலைபேசி'],
  'laptop': ['笔记本电脑', 'komputer riba', 'மடிக்கணினி'],
  'tablet': ['平板电脑', 'tablet', 'டேப்லெட்'],
  'audio': ['音响', 'audio', 'ஒலி சாதனம்'],
  'tv': ['电视', 'TV', 'டிவி'],
  'console': ['游戏机', 'konsol', 'கன்சோல்'],
  'camera': ['相机', 'kamera', 'கேமரா'],
  'appliance': ['电器', 'perkakas', 'சாதனம்'],
  'furniture': ['家具', 'perabot', 'தளபாடம்'],
  'lamp': ['灯', 'lampu', 'விளக்கு'],
  'fan': ['风扇', 'kipas', 'மின்விசிறி'],
  'books': ['书', 'buku', 'புத்தகங்கள்'],
  'clothes': ['衣服', 'pakaian', 'ஆடைகள்'],
  'toys': ['玩具', 'mainan', 'பொம்மைகள்'],
  'kitchen': ['厨房用品', 'dapur', 'சமையலறைப் பொருள்'],
  'bike': ['自行车', 'basikal', 'சைக்கிள்'],
  'battery': ['电池', 'bateri', 'பேட்டரி'],
  'other': ['其他', 'lain-lain', 'மற்றவை'],
  'good': ['良好', 'baik', 'நல்ல'],
  'fair': ['一般', 'sederhana', 'சுமார்'],
  'worn': ['旧', 'haus', 'தேய்ந்த'],
  'broken': ['坏了', 'rosak', 'உடைந்த'],
  '{} · {} condition': ['{1} · 状况{2}', '{1} · keadaan {2}', '{1} · {2} நிலை'],

  /* ---- Onboarding ---- */
  'Snap a photo of your stuff': ['给你的物品拍张照', 'Ambil foto barang anda', 'உங்கள் பொருட்களைப் படம் எடுங்கள்'],
  'A room, a shelf or a messy drawer. We spot every item for you.': ['一个房间、一个架子或一个乱糟糟的抽屉。我们帮你找出每件物品。', 'Sebuah bilik, rak atau laci yang bersepah. Kami kenal pasti setiap barang untuk anda.', 'ஒரு அறை, ஒரு அலமாரி அல்லது குழப்பமான டிராயர். ஒவ்வொரு பொருளையும் நாங்கள் கண்டுபிடிப்போம்.'],
  "See what it's worth and what you're losing": ['看看它值多少，以及你在损失多少', 'Lihat nilainya dan berapa yang anda rugi', 'அதன் மதிப்பையும் நீங்கள் இழப்பதையும் பாருங்கள்'],
  'Real Singapore second-hand prices, and how much waiting costs you.': ['真实的新加坡二手价格，以及等待让你损失多少。', 'Harga terpakai sebenar di Singapura, dan berapa kerugian jika anda tunggu.', 'உண்மையான சிங்கப்பூர் பழைய பொருள் விலைகள், காத்திருப்பதால் எவ்வளவு இழப்பு.'],
  'Sell, fix, swap or give away in one tap': ['一键出售、修理、交换或送人', 'Jual, baiki, tukar atau beri dengan satu ketikan', 'ஒரே தட்டலில் விற்க, சரிசெய்ய, மாற்ற அல்லது கொடுக்க'],
  'We pick the best next life for each thing, and track the good you do.': ['我们为每件东西挑选最好的去处，并记录你做的好事。', 'Kami pilih hayat seterusnya yang terbaik untuk setiap barang, dan jejak kebaikan anda.', 'ஒவ்வொரு பொருளுக்கும் சிறந்த அடுத்த வாழ்க்கையைத் தேர்ந்தெடுத்து, நீங்கள் செய்யும் நன்மையைக் கணக்கிடுகிறோம்.'],
  'Try an example home': ['试试示例家', 'Cuba rumah contoh', 'மாதிரி வீட்டை முயற்சிக்கவும்'],
  'Scan my room': ['扫描我的房间', 'Imbas bilik saya', 'என் அறையை ஸ்கேன் செய்'],
  'No sign-up needed. Your stuff stays on this device.': ['无需注册。你的物品保存在此设备上。', 'Tak perlu daftar. Barang anda kekal pada peranti ini.', 'பதிவு தேவையில்லை. உங்கள் பொருட்கள் இந்தச் சாதனத்திலேயே இருக்கும்.'],
  'Example home loaded: # things to explore': ['示例家已载入：有 {1} 件物品可以看看', 'Rumah contoh dimuatkan: {1} barang untuk diterokai', 'மாதிரி வீடு ஏற்றப்பட்டது: ஆராய {1} பொருட்கள்'],

  /* ---- Home ---- */
  'Your stuff is worth': ['你的物品价值', 'Barang anda bernilai', 'உங்கள் பொருட்களின் மதிப்பு'],
  'Waiting costs you # every month.': ['每等一个月，你损失 {1}。', 'Menunggu merugikan anda {1} setiap bulan.', 'காத்திருந்தால் மாதம் {1} இழப்பு.'],
  'If you keep it all until {}:': ['如果你全部留到 {1}：', 'Jika anda simpan semua hingga {1}:', '{1} வரை எல்லாவற்றையும் வைத்திருந்தால்:'],
  'Do this first': ['先做这个', 'Buat ini dahulu', 'முதலில் இதைச் செய்யுங்கள்'],
  'Our advice': ['我们的建议', 'Nasihat kami', 'எங்கள் ஆலோசனை'],
  'Show me how →': ['教我怎么做 →', 'Tunjuk caranya →', 'எப்படி என்று காட்டு →'],
  'Show me how': ['教我怎么做', 'Tunjuk caranya', 'எப்படி என்று காட்டு'],
  'What to do': ['怎么办', 'Apa perlu dibuat', 'என்ன செய்வது'],
  'Safety warning: {}': ['安全警告：{1}', 'Amaran keselamatan: {1}', 'பாதுகாப்பு எச்சரிக்கை: {1}'],
  'Sell it now: your {} (about #)': ['现在就卖：你的 {1}（约 {2}）', 'Jual sekarang: {1} anda (kira-kira {2})', 'இப்போதே விற்கவும்: உங்கள் {1} (சுமார் {2})'],
  'Swap it: your {} (about #)': ['交换：你的 {1}（约 {2}）', 'Tukar: {1} anda (kira-kira {2})', 'மாற்றவும்: உங்கள் {1} (சுமார் {2})'],
  'Give it away: your {} (about #)': ['送人：你的 {1}（约 {2}）', 'Beri: {1} anda (kira-kira {2})', 'கொடுத்துவிடுங்கள்: உங்கள் {1} (சுமார் {2})'],
  'Fix it, then sell: your {} (about #)': ['先修再卖：你的 {1}（约 {2}）', 'Baiki, kemudian jual: {1} anda (kira-kira {2})', 'சரிசெய்து விற்கவும்: உங்கள் {1} (சுமார் {2})'],
  'Recycle it safely: your {} (about #)': ['安全回收：你的 {1}（约 {2}）', 'Kitar semula dengan selamat: {1} anda (kira-kira {2})', 'பாதுகாப்பாக மறுசுழற்சி: உங்கள் {1} (சுமார் {2})'],
  'It loses about # every month you wait.': ['你每等一个月，它就贬值约 {1}。', 'Nilainya susut kira-kira {1} setiap bulan anda tunggu.', 'நீங்கள் காத்திருக்கும் ஒவ்வொரு மாதமும் சுமார் {1} மதிப்பை இழக்கிறது.'],
  "⏰ Your {}'s best selling window closes in # days.": ['⏰ 你的 {1} 最佳出售时机将在 {2} 天后结束。', '⏰ Masa terbaik untuk jual {1} anda tamat dalam {2} hari.', '⏰ உங்கள் {1} விற்கச் சிறந்த காலம் {2} நாட்களில் முடியும்.'],
  "⏰ Your {}'s best selling window closes in # day.": ['⏰ 你的 {1} 最佳出售时机将在 {2} 天后结束。', '⏰ Masa terbaik untuk jual {1} anda tamat dalam {2} hari.', '⏰ உங்கள் {1} விற்கச் சிறந்த காலம் {2} நாளில் முடியும்.'],
  "⏰ Your {}'s best selling window closes in # weeks.": ['⏰ 你的 {1} 最佳出售时机将在 {2} 周后结束。', '⏰ Masa terbaik untuk jual {1} anda tamat dalam {2} minggu.', '⏰ உங்கள் {1} விற்கச் சிறந்த காலம் {2} வாரங்களில் முடியும்.'],
  'Keep it vs sell today': ['留着 vs 今天卖', 'Simpan vs jual hari ini', 'வைத்திருப்பது vs இன்று விற்பது'],
  'Sell today: #': ['今天卖：{1}', 'Jual hari ini: {1}', 'இன்று விற்றால்: {1}'],
  'Keep it: #': ['留着：{1}', 'Simpan: {1}', 'வைத்திருந்தால்: {1}'],
  'Drag across the chart to see the future.': ['在图表上拖动，看看未来。', 'Seret pada carta untuk lihat masa depan.', 'எதிர்காலத்தைக் காண வரைபடத்தில் இழுக்கவும்.'],
  'Chart: sell today for # or keep it and it drops to # in # months': ['图表：今天卖 {1}，或留着，{3} 个月后跌到 {2}', 'Carta: jual hari ini {1} atau simpan dan ia jatuh ke {2} dalam {3} bulan', 'வரைபடம்: இன்று {1}க்கு விற்கலாம், அல்லது வைத்திருந்தால் {3} மாதங்களில் {2} ஆகக் குறையும்'],
  'Chart: sell today for #, or keep it and it drops to # in # months': ['图表：今天卖 {1}，或留着，{3} 个月后跌到 {2}', 'Carta: jual hari ini {1}, atau simpan dan ia jatuh ke {2} dalam {3} bulan', 'வரைபடம்: இன்று {1}க்கு விற்கலாம், அல்லது வைத்திருந்தால் {3} மாதங்களில் {2} ஆகக் குறையும்'],
  '# month': ['{1} 个月', '{1} bulan', '{1} மாதம்'],
  '# months': ['{1} 个月', '{1} bulan', '{1} மாதங்கள்'],
  '# year': ['{1} 年', '{1} tahun', '{1} ஆண்டு'],
  '# years': ['{1} 年', '{1} tahun', '{1} ஆண்டுகள்'],
  '# things need attention': ['{1} 件物品需要处理', '{1} barang perlu perhatian', '{1} பொருட்களுக்குக் கவனம் தேவை'],
  '# thing needs attention': ['{1} 件物品需要处理', '{1} barang perlu perhatian', '{1} பொருளுக்குக் கவனம் தேவை'],
  'Losing # a month': ['每月损失 {1}', 'Rugi {1} sebulan', 'மாதம் {1} இழப்பு'],
  'Holds its value well': ['很保值', 'Kekal nilainya', 'மதிப்பை நன்கு தக்கவைக்கும்'],
  'Not safe to keep': ['留着不安全', 'Tidak selamat disimpan', 'வைத்திருப்பது பாதுகாப்பல்ல'],
  'Needs a # fix': ['需要 {1} 的修理', 'Perlu pembaikan {1}', '{1} பழுதுபார்ப்பு தேவை'],
  'Worth about #': ['约值 {1}', 'Bernilai kira-kira {1}', 'சுமார் {1} மதிப்பு'],
  'Worth today': ['今日价值', 'Nilai hari ini', 'இன்றைய மதிப்பு'],
  'Lose each month': ['每月损失', 'Rugi setiap bulan', 'மாதந்தோறும் இழப்பு'],
  'every month': ['每月', 'setiap bulan', 'ஒவ்வொரு மாதமும்'],
  'if you keep it': ['如果你留着', 'jika anda simpan', 'நீங்கள் வைத்திருந்தால்'],
  'Example data: try things out freely': ['示例数据：随便试试', 'Data contoh: cuba sesuka hati', 'மாதிரித் தரவு: தாராளமாக முயற்சிக்கவும்'],
  'Remove example items': ['移除示例物品', 'Buang barang contoh', 'மாதிரிப் பொருட்களை அகற்று'],
  'Example items removed.': ['示例物品已移除。', 'Barang contoh dibuang.', 'மாதிரிப் பொருட்கள் அகற்றப்பட்டன.'],
  'Example item': ['示例物品', 'Barang contoh', 'மாதிரிப் பொருள்'],
  'Scan your stuff': ['扫描你的物品', 'Imbas barang anda', 'உங்கள் பொருட்களை ஸ்கேன் செய்யுங்கள்'],
  'Snap a room, shelf or drawer and we\'ll find what your stuff is worth.': ['拍下房间、架子或抽屉，我们帮你算出物品值多少。', 'Ambil foto bilik, rak atau laci dan kami akan cari nilai barang anda.', 'அறை, அலமாரி அல்லது டிராயரைப் படம் எடுங்கள்; உங்கள் பொருட்களின் மதிப்பைக் கண்டுபிடிப்போம்.'],
  'Nothing here yet': ['这里还没有东西', 'Belum ada apa-apa di sini', 'இங்கே இன்னும் எதுவும் இல்லை'],
  'Loading your stuff…': ['正在加载你的物品…', 'Memuatkan barang anda…', 'உங்கள் பொருட்கள் ஏற்றப்படுகின்றன…'],
  'Thinking of buying something?': ['想买点什么吗？', 'Bercadang beli sesuatu?', 'ஏதாவது வாங்க நினைக்கிறீர்களா?'],
  'Downsizing mode': ['搬家精简模式', 'Mod kurangkan barang', 'குறைப்பு பயன்முறை'],
  'For moving home: one thing at a time, big buttons.': ['适合搬家：一次处理一件，大按钮。', 'Untuk pindah rumah: satu barang pada satu masa, butang besar.', 'வீடு மாறும்போது: ஒரு நேரத்தில் ஒரு பொருள், பெரிய பொத்தான்கள்.'],
  'Simple mode · # left': ['简单模式 · 还剩 {1} 件', 'Mod mudah · {1} lagi', 'எளிய பயன்முறை · {1} மீதம்'],
  'Keep it for now': ['暂时留着', 'Simpan dahulu', 'இப்போதைக்கு வைத்திருங்கள்'],
  'Where to take it': ['送到哪里', 'Di mana untuk hantar', 'எங்கே கொண்டு செல்வது'],

  /* ---- Scan ---- */
  'Take a photo of a room, shelf or drawer. We\'ll find each thing and what it\'s worth.': ['拍下房间、架子或抽屉。我们会找出每件东西和它的价值。', 'Ambil foto bilik, rak atau laci. Kami akan cari setiap barang dan nilainya.', 'அறை, அலமாரி அல்லது டிராயரைப் படம் எடுங்கள். ஒவ்வொரு பொருளையும் அதன் மதிப்பையும் கண்டுபிடிப்போம்.'],
  'Which room is this?': ['这是哪个房间？', 'Bilik apakah ini?', 'இது எந்த அறை?'],
  'Take or upload a photo': ['拍照或上传照片', 'Ambil atau muat naik foto', 'படம் எடு அல்லது பதிவேற்று'],
  'Use the example room photo': ['使用示例房间照片', 'Guna foto bilik contoh', 'மாதிரி அறைப் படத்தைப் பயன்படுத்து'],
  'Scan a label or sticker': ['扫描标签或贴纸', 'Imbas label atau pelekat', 'லேபிள் அல்லது ஸ்டிக்கரை ஸ்கேன் செய்'],
  'Scan a label': ['扫描标签', 'Imbas label', 'லேபிளை ஸ்கேன் செய்'],
  'Scan label': ['扫描标签', 'Imbas label', 'லேபிளை ஸ்கேன் செய்'],
  'Scan another': ['再扫描一个', 'Imbas lagi', 'மற்றொன்றை ஸ்கேன் செய்'],
  'Tip: good light, step back so everything fits. Photos are sent to the AI only to find your items.': ['提示：光线要好，后退一点让所有东西入镜。照片只会发送给 AI 用于识别物品。', 'Tip: cahaya yang baik, undur sedikit supaya semua muat. Foto dihantar ke AI hanya untuk cari barang anda.', 'குறிப்பு: நல்ல வெளிச்சம், எல்லாம் அடங்கப் பின்னால் நகருங்கள். உங்கள் பொருட்களைக் கண்டறிய மட்டுமே படங்கள் AI-க்கு அனுப்பப்படும்.'],
  'Take a close-up of a model sticker or box. We\'ll fill in the brand and model for a better price.': ['拍一张型号贴纸或包装盒的特写。我们会填好品牌和型号，让估价更准。', 'Ambil foto dekat pelekat model atau kotak. Kami akan isi jenama dan model untuk harga lebih tepat.', 'மாடல் ஸ்டிக்கர் அல்லது பெட்டியை அருகில் படம் எடுங்கள். சிறந்த விலைக்கு பிராண்டையும் மாடலையும் நிரப்புவோம்.'],
  'Looking at your stuff…': ['正在查看你的物品…', 'Melihat barang anda…', 'உங்கள் பொருட்களைப் பார்க்கிறது…'],
  'Looking at it…': ['正在查看…', 'Sedang melihat…', 'பார்க்கிறது…'],
  'Reading the label…': ['正在读取标签…', 'Membaca label…', 'லேபிளைப் படிக்கிறது…'],
  'Found # things worth #': ['找到 {1} 件物品，价值 {2}', 'Jumpa {1} barang bernilai {2}', '{1} பொருட்கள் கண்டறியப்பட்டன, மதிப்பு {2}'],
  'Found # thing worth #': ['找到 {1} 件物品，价值 {2}', 'Jumpa {1} barang bernilai {2}', '{1} பொருள் கண்டறியப்பட்டது, மதிப்பு {2}'],
  'Added to My stuff in {}. Prices are estimates.': ['已加入「我的物品」（{1}）。价格为估算。', 'Ditambah ke Barang saya di {1}. Harga ialah anggaran.', '{1} இல் என் பொருட்களில் சேர்க்கப்பட்டது. விலைகள் மதிப்பீடுகள்.'],
  'Practice scan.': ['练习扫描。', 'Imbasan latihan.', 'பயிற்சி ஸ்கேன்.'],
  "Here's the example room to show how it works.": ['这是示例房间，展示它是怎么运作的。', 'Ini bilik contoh untuk tunjuk cara ia berfungsi.', 'இது எப்படி வேலை செய்கிறது என்பதைக் காட்டும் மாதிரி அறை.'],
  'See my stuff': ['查看我的物品', 'Lihat barang saya', 'என் பொருட்களைப் பார்'],
  'Prices are AI estimates for the Singapore second-hand market.': ['价格是 AI 对新加坡二手市场的估算。', 'Harga ialah anggaran AI untuk pasaran terpakai Singapura.', 'விலைகள் சிங்கப்பூர் பழைய பொருள் சந்தைக்கான AI மதிப்பீடுகள்.'],
  "Couldn't open that photo. Try another one.": ['无法打开这张照片。换一张试试。', 'Tidak dapat buka foto itu. Cuba yang lain.', 'அந்தப் படத்தைத் திறக்க முடியவில்லை. வேறொன்றை முயற்சிக்கவும்.'],
  "Couldn't read it. Try a sharper, closer photo.": ['读不出来。试试更清晰、更近的照片。', 'Tidak dapat baca. Cuba foto yang lebih jelas dan dekat.', 'படிக்க முடியவில்லை. தெளிவான, அருகிலான படத்தை முயற்சிக்கவும்.'],
  "Couldn't spot a product. Try closer.": ['没找到商品。靠近一点试试。', 'Tiada produk dikesan. Cuba lebih dekat.', 'பொருள் எதுவும் தெரியவில்லை. அருகில் முயற்சிக்கவும்.'],
  'Photo checks need the AI connection. Type it in instead.': ['照片检查需要连接 AI。请改为手动输入。', 'Semakan foto perlukan sambungan AI. Taip sahaja.', 'படச் சோதனைக்கு AI இணைப்பு தேவை. அதற்குப் பதில் தட்டச்சு செய்யுங்கள்.'],
  'Reading labels needs the AI connection. Type the brand and model instead.': ['读取标签需要连接 AI。请改为输入品牌和型号。', 'Membaca label perlukan sambungan AI. Taip jenama dan model.', 'லேபிள்களைப் படிக்க AI இணைப்பு தேவை. பிராண்டையும் மாடலையும் தட்டச்சு செய்யுங்கள்.'],
  'Found: {}. Tap Update price.': ['找到：{1}。点「更新价格」。', 'Dijumpai: {1}. Tekan Kemas kini harga.', 'கண்டறியப்பட்டது: {1}. விலையைப் புதுப்பி என்பதைத் தட்டவும்.'],
  "You're offline. Try again when you're connected.": ['你已离线。连上网络后再试。', 'Anda di luar talian. Cuba lagi apabila bersambung.', 'நீங்கள் இணைப்பில் இல்லை. இணைந்ததும் மீண்டும் முயற்சிக்கவும்.'],
  'The AI is busy. Please try again.': ['AI 正忙，请再试一次。', 'AI sedang sibuk. Sila cuba lagi.', 'AI பிஸியாக உள்ளது. மீண்டும் முயற்சிக்கவும்.'],

  /* ---- Item page ---- */
  'Your photo': ['你的照片', 'Foto anda', 'உங்கள் படம்'],
  'Photo cropped from your scan. Tap to use another.': ['照片截取自你的扫描。点击可换一张。', 'Foto dipotong daripada imbasan anda. Tekan untuk guna yang lain.', 'உங்கள் ஸ்கேனிலிருந்து வெட்டப்பட்ட படம். வேறொன்றைப் பயன்படுத்தத் தட்டவும்.'],
  'Tap to add a photo.': ['点击添加照片。', 'Tekan untuk tambah foto.', 'படம் சேர்க்கத் தட்டவும்.'],
  'Add brand & model for a better price': ['添加品牌和型号，估价更准', 'Tambah jenama & model untuk harga lebih tepat', 'சிறந்த விலைக்கு பிராண்ட் & மாடலைச் சேர்க்கவும்'],
  'Say the brand': ['说出品牌', 'Sebut jenama', 'பிராண்டைச் சொல்லுங்கள்'],
  'Say the model': ['说出型号', 'Sebut model', 'மாடலைச் சொல்லுங்கள்'],
  'Update price': ['更新价格', 'Kemas kini harga', 'விலையைப் புதுப்பி'],
  'Add a brand or model first.': ['请先添加品牌或型号。', 'Tambah jenama atau model dahulu.', 'முதலில் பிராண்ட் அல்லது மாடலைச் சேர்க்கவும்.'],
  'Saved. Connect the AI to re-price this exact model.': ['已保存。连接 AI 后可以为这个型号重新估价。', 'Disimpan. Sambungkan AI untuk menilai semula model ini.', 'சேமிக்கப்பட்டது. இந்த மாடலுக்கு மீண்டும் விலையிட AI-ஐ இணைக்கவும்.'],
  'Updated: now about #.': ['已更新：现在约值 {1}。', 'Dikemas kini: kini kira-kira {1}.', 'புதுப்பிக்கப்பட்டது: இப்போது சுமார் {1}.'],
  'Updated: now about # ({}).': ['已更新：现在约值 {1}（{2}）。', 'Dikemas kini: kini kira-kira {1} ({2}).', 'புதுப்பிக்கப்பட்டது: இப்போது சுமார் {1} ({2}).'],
  'Listening… say the brand or model': ['正在听… 请说出品牌或型号', 'Mendengar… sebut jenama atau model', 'கேட்கிறது… பிராண்ட் அல்லது மாடலைச் சொல்லுங்கள்'],
  "Didn't catch that. Try again.": ['没听清楚，请再试一次。', 'Tidak dengar dengan jelas. Cuba lagi.', 'சரியாகக் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்.'],
  'Voice input is not supported on this browser. Try Chrome.': ['此浏览器不支持语音输入。试试 Chrome。', 'Input suara tidak disokong pada pelayar ini. Cuba Chrome.', 'இந்த உலாவியில் குரல் உள்ளீடு இல்லை. Chrome-ஐ முயற்சிக்கவும்.'],
  'Read aloud is not supported on this browser.': ['此浏览器不支持朗读。', 'Baca kuat tidak disokong pada pelayar ini.', 'இந்த உலாவியில் சத்தமாகப் படிக்கும் வசதி இல்லை.'],
  'Read aloud': ['朗读', 'Baca kuat', 'சத்தமாகப் படி'],
  'Read it to me': ['读给我听', 'Bacakan untuk saya', 'எனக்குப் படித்துக் காட்டு'],
  'Remove from my stuff': ['从我的物品中移除', 'Buang daripada barang saya', 'என் பொருட்களிலிருந்து அகற்று'],
  'Remove this item from your stuff?': ['要从你的物品中移除这件吗？', 'Buang barang ini daripada barang anda?', 'இந்தப் பொருளை உங்கள் பொருட்களிலிருந்து அகற்றவா?'],
  'If you keep it': ['如果你留着它', 'Jika anda simpan', 'நீங்கள் வைத்திருந்தால்'],
  'Best time to sell:': ['最佳出售时间：', 'Masa terbaik untuk jual:', 'விற்கச் சிறந்த நேரம்:'],
  'Value in # year:': ['{1} 年后的价值：', 'Nilai dalam {1} tahun:', '{1} ஆண்டில் மதிப்பு:'],
  'Value in # years:': ['{1} 年后的价值：', 'Nilai dalam {1} tahun:', '{1} ஆண்டுகளில் மதிப்பு:'],
  'CO₂ to make a new one:': ['制造新品的二氧化碳：', 'CO₂ untuk buat yang baharu:', 'புதியது தயாரிக்க CO₂:'],
  '(like driving # km)': ['（相当于开车 {1} 公里）', '(seperti memandu {1} km)', '({1} கி.மீ. கார் ஓட்டுவதற்குச் சமம்)'],
  'Your choices': ['你的选择', 'Pilihan anda', 'உங்கள் தேர்வுகள்'],
  'Sell it': ['卖掉', 'Jual', 'விற்கவும்'],
  'Sell it now': ['现在就卖', 'Jual sekarang', 'இப்போதே விற்கவும்'],
  'Fix & sell': ['修好再卖', 'Baiki & jual', 'சரிசெய்து விற்கவும்'],
  'Fix it, then sell': ['先修好再卖', 'Baiki, kemudian jual', 'சரிசெய்து, பிறகு விற்கவும்'],
  'Swap it': ['交换', 'Tukar', 'மாற்றவும்'],
  'Give away': ['送人', 'Beri', 'கொடுத்துவிடு'],
  'Give it away': ['送给别人', 'Berikan', 'கொடுத்துவிடுங்கள்'],
  'Recycle': ['回收', 'Kitar semula', 'மறுசுழற்சி'],
  'Recycle it safely': ['安全回收', 'Kitar semula dengan selamat', 'பாதுகாப்பாக மறுசுழற்சி செய்யுங்கள்'],
  'You get about # · {}': ['你可拿到约 {1} · {2}', 'Anda dapat kira-kira {1} · {2}', 'சுமார் {1} கிடைக்கும் · {2}'],
  'About # in goods · {}': ['约值 {1} 的物品 · {2}', 'Kira-kira {1} dalam barangan · {2}', 'சுமார் {1} மதிப்புள்ள பொருட்கள் · {2}'],
  'No cash, but it gets a second life · {}': ['没有现金，但它能获得第二次生命 · {1}', 'Tiada wang, tetapi ia dapat hayat kedua · {1}', 'பணம் இல்லை, ஆனால் அதற்கு இரண்டாவது வாழ்க்கை · {1}'],
  'Free, and it stays out of the incinerator · {}': ['免费，而且不会被送进焚化炉 · {1}', 'Percuma, dan ia tidak dibakar · {1}', 'இலவசம், எரியூட்டிக்குப் போகாது · {1}'],
  '~# hr # min': ['约 {1} 小时 {2} 分钟', '~{1} jam {2} min', '~{1} மணி {2} நிமி'],
  '~# hr': ['约 {1} 小时', '~{1} jam', '~{1} மணி'],
  '~# min': ['约 {1} 分钟', '~{1} min', '~{1} நிமி'],
  'Trade it for something you need instead of cash.': ['用它换你需要的东西，而不是现金。', 'Tukar dengan sesuatu yang anda perlukan, bukan wang.', 'பணத்துக்குப் பதில் உங்களுக்குத் தேவையான ஒன்றுக்கு மாற்றுங்கள்.'],
  "It's not worth your time to sell, but someone will love it.": ['不值得花时间去卖，但会有人喜欢它。', 'Tak berbaloi masa anda untuk jual, tetapi pasti ada yang suka.', 'விற்பது உங்கள் நேரத்துக்கு மதிப்பில்லை, ஆனால் யாராவது இதை விரும்புவார்கள்.'],
  "It's worth about # now and loses # every month.": ['现在约值 {1}，每月贬值 {2}。', 'Kini bernilai kira-kira {1} dan susut {2} setiap bulan.', 'இப்போது சுமார் {1} மதிப்பு, ஒவ்வொரு மாதமும் {2} இழக்கிறது.'],
  'A # fix turns it into about #.': ['花 {1} 修理后，大约值 {2}。', 'Pembaikan {1} menjadikannya bernilai kira-kira {2}.', '{1} செலவில் சரிசெய்தால் சுமார் {2} மதிப்பு.'],
  'Swollen battery: it can catch fire. Stop using and charging it.': ['电池鼓胀：可能起火。请停止使用和充电。', 'Bateri membengkak: boleh terbakar. Berhenti guna dan cas.', 'வீங்கிய பேட்டரி: தீப்பிடிக்கலாம். பயன்படுத்துவதையும் சார்ஜ் செய்வதையும் நிறுத்துங்கள்.'],
  "Don't put it in the rubbish chute. Drop it at an e-waste battery bin.": ['别丢进垃圾槽。请放到电子废物电池回收箱。', 'Jangan buang ke dalam corong sampah. Letakkan di tong bateri e-sisa.', 'குப்பைக் குழாயில் போடாதீர்கள். மின்-கழிவு பேட்டரித் தொட்டியில் போடுங்கள்.'],
  'Take it to a battery bin this week.': ['这周把它送到电池回收箱。', 'Bawa ke tong bateri minggu ini.', 'இந்த வாரம் பேட்டரித் தொட்டியில் போடுங்கள்.'],
  'Done! I sold it': ['完成！我卖掉了', 'Siap! Saya sudah jual', 'முடிந்தது! விற்றுவிட்டேன்'],
  'Done! I fixed and sold it': ['完成！我修好并卖掉了', 'Siap! Saya baiki dan jual', 'முடிந்தது! சரிசெய்து விற்றேன்'],
  'Done! I swapped it': ['完成！我交换了', 'Siap! Saya sudah tukar', 'முடிந்தது! மாற்றிவிட்டேன்'],
  'Done! I gave it away': ['完成！我送人了', 'Siap! Saya sudah beri', 'முடிந்தது! கொடுத்துவிட்டேன்'],
  'Done! I recycled it': ['完成！我回收了', 'Siap! Saya kitar semula', 'முடிந்தது! மறுசுழற்சி செய்தேன்'],
  'How much did you get?': ['你拿到了多少？', 'Berapa yang anda dapat?', 'உங்களுக்கு எவ்வளவு கிடைத்தது?'],
  'We estimated #.': ['我们估计约 {1}。', 'Kami anggarkan {1}.', '{1} என மதிப்பிட்டோம்.'],
  'We estimated # after the fix cost.': ['扣除修理费后，我们估计约 {1}。', 'Kami anggarkan {1} selepas kos pembaikan.', 'பழுதுபார்ப்புச் செலவுக்குப் பிறகு {1} என மதிப்பிட்டோம்.'],
  'Amount (SGD)': ['金额（新元）', 'Jumlah (SGD)', 'தொகை (SGD)'],
  'Add to my impact': ['加入我的影响', 'Tambah ke impak saya', 'என் தாக்கத்தில் சேர்'],
  'Nice! Added to your Impact.': ['太棒了！已计入你的影响。', 'Bagus! Ditambah ke Impak anda.', 'அருமை! உங்கள் தாக்கத்தில் சேர்க்கப்பட்டது.'],
  'Nice! # made. Added to your Impact.': ['太棒了！赚了 {1}。已计入你的影响。', 'Bagus! {1} diperoleh. Ditambah ke Impak anda.', 'அருமை! {1} சம்பாதித்தீர்கள். உங்கள் தாக்கத்தில் சேர்க்கப்பட்டது.'],
  'Done: sold': ['已完成：已卖出', 'Selesai: dijual', 'முடிந்தது: விற்கப்பட்டது'],
  'Done: fixed': ['已完成：已修好卖出', 'Selesai: dibaiki & dijual', 'முடிந்தது: சரிசெய்து விற்கப்பட்டது'],
  'Done: swapped': ['已完成：已交换', 'Selesai: ditukar', 'முடிந்தது: மாற்றப்பட்டது'],
  'Done: donated': ['已完成：已送出', 'Selesai: diberi', 'முடிந்தது: கொடுக்கப்பட்டது'],
  'Done: recycled': ['已完成：已回收', 'Selesai: dikitar semula', 'முடிந்தது: மறுசுழற்சி செய்யப்பட்டது'],
  'You sold this.': ['你已卖出这件物品。', 'Anda sudah jual ini.', 'இதை விற்றுவிட்டீர்கள்.'],
  'You fixed this.': ['你已修好并卖出这件物品。', 'Anda sudah baiki dan jual ini.', 'இதைச் சரிசெய்து விற்றீர்கள்.'],
  'You swapped this.': ['你已交换这件物品。', 'Anda sudah tukar ini.', 'இதை மாற்றினீர்கள்.'],
  'You donated this.': ['你已送出这件物品。', 'Anda sudah beri ini.', 'இதைக் கொடுத்துவிட்டீர்கள்.'],
  'You recycled this.': ['你已回收这件物品。', 'Anda sudah kitar semula ini.', 'இதை மறுசுழற்சி செய்தீர்கள்.'],
  'sold': ['已卖出', 'dijual', 'விற்கப்பட்டது'],
  'fixed': ['已修好卖出', 'dibaiki & dijual', 'சரிசெய்து விற்கப்பட்டது'],
  'swapped': ['已交换', 'ditukar', 'மாற்றப்பட்டது'],
  'donated': ['已送出', 'diberi', 'கொடுக்கப்பட்டது'],
  'recycled': ['已回收', 'dikitar semula', 'மறுசுழற்சி செய்யப்பட்டது'],
  'bought second-hand': ['二手购买', 'dibeli terpakai', 'பழையதாக வாங்கப்பட்டது'],
  'Ready-made ad': ['现成广告', 'Iklan siap', 'தயாரான விளம்பரம்'],
  "We'll write a Carousell-style ad for you.": ['我们帮你写一则 Carousell 风格的广告。', 'Kami akan tulis iklan gaya Carousell untuk anda.', 'உங்களுக்காக Carousell பாணி விளம்பரத்தை எழுதுவோம்.'],
  'Write my ad': ['帮我写广告', 'Tulis iklan saya', 'என் விளம்பரத்தை எழுது'],
  'Writing…': ['撰写中…', 'Menulis…', 'எழுதுகிறது…'],
  'Make it better with AI': ['用 AI 改得更好', 'Perbaiki dengan AI', 'AI மூலம் மேம்படுத்து'],
  'Copied! Paste it into Carousell or Telegram.': ['已复制！粘贴到 Carousell 或 Telegram。', 'Disalin! Tampal ke Carousell atau Telegram.', 'நகலெடுக்கப்பட்டது! Carousell அல்லது Telegram இல் ஒட்டவும்.'],
  'Select the text and copy it.': ['请选中文字并复制。', 'Pilih teks dan salin.', 'உரையைத் தேர்ந்தெடுத்து நகலெடுக்கவும்.'],
  'Bundle tip:': ['打包建议：', 'Tip pukal:', 'தொகுப்பு குறிப்பு:'],
  'Sell your {} + {} together: about +# and one meet-up instead of two.': ['把你的 {1} 和 {2} 一起卖：多赚约 +{3}，而且只需见面一次。', 'Jual {1} + {2} anda bersama: kira-kira +{3} dan satu pertemuan sahaja.', 'உங்கள் {1} + {2} ஐ ஒன்றாக விற்கவும்: சுமார் +{3}, இரண்டுக்குப் பதில் ஒரே சந்திப்பு.'],
  'Sell the {} and controllers together, with any games you have: bundles usually go for about +# more and sell faster.': ['把 {1} 和手柄连同你的游戏一起卖：打包通常能多卖约 +{2}，而且卖得更快。', 'Jual {1} dan alat kawalan bersama, dengan permainan yang ada: pukal biasanya laku kira-kira +{2} lebih dan lebih cepat.', '{1} மற்றும் கன்ட்ரோலர்களை உங்கள் கேம்களுடன் சேர்த்து விற்கவும்: தொகுப்புகள் வழக்கமாக சுமார் +{2} அதிகமாகவும் வேகமாகவும் விற்கும்.'],
  'How to fix it': ['怎么修', 'Cara membaikinya', 'எப்படிச் சரிசெய்வது'],
  'Show me step by step': ['一步一步教我', 'Tunjuk langkah demi langkah', 'படிப்படியாகக் காட்டு'],
  '{}: parts about #.': ['{1}：零件约 {2}。', '{1}: alat ganti kira-kira {2}.', '{1}: உதிரிபாகங்கள் சுமார் {2}.'],
  ': parts about #.': ['：零件约 {1}。', ': alat ganti kira-kira {1}.', ': உதிரிபாகங்கள் சுமார் {1}.'],
  'Sell it on the Market': ['在市场上出售', 'Jual di Pasar', 'சந்தையில் விற்கவும்'],
  'Post it on the DRAWER$ Market': ['发布到 DRAWER$ 市场', 'Siarkan di Pasar DRAWER$', 'DRAWER$ சந்தையில் இடுங்கள்'],
  '🌱 Saves # kg CO₂': ['🌱 减少 {1} 公斤二氧化碳', '🌱 Jimat {1} kg CO₂', '🌱 {1} கி.கி. CO₂ சேமிப்பு'],

  /* ---- Example items ---- */
  'Desk lamp': ['台灯', 'Lampu meja', 'மேசை விளக்கு'],
  'KDK standing fan': ['KDK 落地风扇', 'Kipas berdiri KDK', 'KDK நிற்கும் மின்விசிறி'],
  'Office chair': ['办公椅', 'Kerusi pejabat', 'அலுவலக நாற்காலி'],
  'Stack of paperback novels': ['一叠平装小说', 'Timbunan novel kulit lembut', 'காகித அட்டை நாவல்களின் அடுக்கு'],
  'Xiaomi power bank': ['小米充电宝', 'Power bank Xiaomi', 'Xiaomi பவர் பேங்க்'],
  'Foldable bike': ['折叠自行车', 'Basikal lipat', 'மடிக்கும் சைக்கிள்'],
  'Brompton-style foldable bike': ['Brompton 款折叠自行车', 'Basikal lipat gaya Brompton', 'Brompton வகை மடிக்கும் சைக்கிள்'],
  "Children's picture books (#)": ['儿童绘本（{1} 本）', 'Buku bergambar kanak-kanak ({1})', 'குழந்தைகள் படப் புத்தகங்கள் ({1})'],
  'Philips air fryer #L': ['Philips 空气炸锅 {1}L', 'Penggoreng udara Philips {1}L', 'Philips ஏர் பிரையர் {1}L'],
  'Nintendo Switch (V#) with case': ['Nintendo Switch（V{1}）附保护套', 'Nintendo Switch (V{1}) dengan sarung', 'உறையுடன் Nintendo Switch (V{1})'],
  'Sony PS# Slim + # controllers': ['Sony PS{1} Slim + {2} 个手柄', 'Sony PS{1} Slim + {2} alat kawalan', 'Sony PS{1} Slim + {2} கன்ட்ரோலர்கள்'],
  'Yellow shade, works': ['黄色灯罩，能用', 'Tudung kuning, berfungsi', 'மஞ்சள் விளக்கு மூடி, வேலை செய்கிறது'],
  'One blade cracked': ['一片扇叶裂了', 'Satu bilah retak', 'ஒரு இறக்கை விரிசல்'],
  'Black, wheels OK': ['黑色，轮子正常', 'Hitam, roda OK', 'கருப்பு, சக்கரங்கள் சரி'],
  'Case is bulging': ['外壳鼓起', 'Bekas membonjol', 'உறை வீங்கியுள்ளது'],
  'About # books': ['约 {1} 本书', 'Kira-kira {1} buku', 'சுமார் {1} புத்தகங்கள்'],
  '#GB / #GB, battery OK': ['{1}GB / {2}GB，电池正常', '{1}GB / {2}GB, bateri OK', '{1}GB / {2}GB, பேட்டரி சரி'],
  '#GB, small scratches': ['{1}GB，有小刮痕', '{1}GB, calar kecil', '{1}GB, சிறு கீறல்கள்'],
  '#GB, works well': ['{1}GB，运作良好', '{1}GB, berfungsi baik', '{1}GB, நன்றாக வேலை செய்கிறது'],
  '# inch, remote included': ['{1} 英寸，附遥控器', '{1} inci, termasuk alat kawalan jauh', '{1} அங்குலம், ரிமோட் உடன்'],
  'Replace the cracked blade': ['更换裂开的扇叶', 'Ganti bilah yang retak', 'விரிசல் விட்ட இறக்கையை மாற்றவும்'],
  'replace the cracked blade': ['更换裂开的扇叶', 'ganti bilah yang retak', 'விரிசல் விட்ட இறக்கையை மாற்றவும்'],
  'replacement part': ['替换零件', 'alat ganti', 'மாற்று உதிரிபாகம்'],
  '{}, not safe': ['{1}，不安全', '{1}, tidak selamat', '{1}, பாதுகாப்பற்றது'],
  'Laptops sell best in Dec–Jan, before school starts.': ['笔记本电脑在 12–1 月开学前最好卖。', 'Komputer riba paling laku pada Dis–Jan, sebelum sekolah bermula.', 'பள்ளி தொடங்கும் முன், டிச–ஜன மாதங்களில் மடிக்கணினிகள் நன்றாக விற்கும்.'],
  'Phones drop every September when new iPhones come out.': ['每年 9 月新 iPhone 推出时，手机价格就会下跌。', 'Harga telefon jatuh setiap September apabila iPhone baharu keluar.', 'ஒவ்வொரு செப்டம்பரிலும் புதிய iPhone வரும்போது தொலைபேசி விலைகள் குறையும்.'],
  'Consoles sell best in Nov–Dec, before the holidays.': ['游戏机在 11–12 月假期前最好卖。', 'Konsol paling laku pada Nov–Dis, sebelum cuti.', 'விடுமுறைக்கு முன், நவ–டிச மாதங்களில் கன்சோல்கள் நன்றாக விற்கும்.'],
  'TVs sell faster before big football tournaments.': ['电视在大型足球赛事前卖得更快。', 'TV lebih cepat laku sebelum kejohanan bola sepak besar.', 'பெரிய கால்பந்துப் போட்டிகளுக்கு முன் டிவிகள் வேகமாக விற்கும்.'],
  'Furniture sells best at the end of the month, when people move.': ['家具在月底人们搬家时最好卖。', 'Perabot paling laku pada hujung bulan, ketika orang berpindah.', 'மக்கள் வீடு மாறும் மாத இறுதியில் தளபாடங்கள் நன்றாக விற்கும்.'],
  'Fans sell best in the hot months, March to May.': ['风扇在 3 月到 5 月的炎热月份最好卖。', 'Kipas paling laku pada bulan panas, Mac hingga Mei.', 'வெப்பமான மார்ச் முதல் மே மாதங்களில் மின்விசிறிகள் நன்றாக விற்கும்.'],
  'Books sell any time; bundles go faster.': ['书随时都好卖；打包卖更快。', 'Buku laku bila-bila masa; jual secara pukal lebih cepat.', 'புத்தகங்கள் எப்போதும் விற்கும்; தொகுப்பாக விற்றால் வேகமாகப் போகும்.'],
  'Sells best in January and June, when students move.': ['在 1 月和 6 月学生搬家时最好卖。', 'Paling laku pada Januari dan Jun, ketika pelajar berpindah.', 'மாணவர்கள் இடம் மாறும் ஜனவரி, ஜூன் மாதங்களில் நன்றாக விற்கும்.'],

  /* ---- Ad and repair texts written without the AI ---- */
  '{} – #': ['{1} – {2}', '{1} – {2}', '{1} – {2}'],
  '{} ({}) – #': ['{1}（{2}）– {3}', '{1} ({2}) – {3}', '{1} ({2}) – {3}'],
  'Condition: {}.': ['状况：{1}。', 'Keadaan: {1}.', 'நிலை: {1}.'],
  "Selling because I don't use it any more.": ['因为不再使用所以出售。', 'Dijual kerana saya tidak guna lagi.', 'இனி பயன்படுத்தாததால் விற்கிறேன்.'],
  'Price is fair for the condition, small nego OK.': ['价格符合成色，可小议价。', 'Harga berpatutan untuk keadaannya, boleh runding sedikit.', 'நிலைக்கு ஏற்ற நியாயமான விலை, சிறிது பேரம் பேசலாம்.'],
  'Self-collect at a nearby MRT station. Cash or PayNow on meet-up, check the item first.': ['在附近地铁站自取。见面时付现金或 PayNow，请先检查物品。', 'Ambil sendiri di stesen MRT berdekatan. Tunai atau PayNow semasa berjumpa, semak barang dahulu.', 'அருகிலுள்ள MRT நிலையத்தில் நேரில் பெறலாம். சந்திப்பில் பணம் அல்லது PayNow, முதலில் பொருளைச் சரிபாருங்கள்.'],
  'Safety first: unplug it and keep children away while you work.': ['安全第一：先拔掉电源，修理时让小孩远离。', 'Keselamatan dahulu: cabut palam dan jauhkan kanak-kanak semasa bekerja.', 'பாதுகாப்பு முதலில்: மின் இணைப்பைத் துண்டித்து, வேலை செய்யும்போது குழந்தைகளைத் தள்ளி வையுங்கள்.'],
  'Parts: {} (about # online or at a hardware shop). Tools: a screwdriver.': ['零件：{1}（网上或五金店约 {2}）。工具：一把螺丝刀。', 'Alat ganti: {1} (kira-kira {2} dalam talian atau di kedai perkakasan). Alatan: pemutar skru.', 'உதிரிபாகங்கள்: {1} (இணையத்தில் அல்லது வன்பொருள் கடையில் சுமார் {2}). கருவி: ஒரு திருப்புளி.'],
  '#. Unplug it and lay it on a towel.': ['{1}. 拔掉电源，把它放在毛巾上。', '{1}. Cabut palam dan letakkan di atas tuala.', '{1}. மின் இணைப்பைத் துண்டித்து, துண்டின் மேல் வையுங்கள்.'],
  '#. Take a photo before you open anything, so you know how it goes back.': ['{1}. 拆开前先拍照，这样你知道怎么装回去。', '{1}. Ambil foto sebelum membuka apa-apa, supaya anda tahu cara memasangnya semula.', '{1}. எதையும் திறக்கும் முன் படம் எடுங்கள், மீண்டும் பொருத்த உதவும்.'],
  '#. Remove the screws or clip holding the broken part.': ['{1}. 拆下固定坏零件的螺丝或卡扣。', '{1}. Tanggalkan skru atau klip yang memegang bahagian rosak.', '{1}. உடைந்த பாகத்தைப் பிடித்திருக்கும் திருகுகள் அல்லது கிளிப்பை அகற்றுங்கள்.'],
  '#. Fit the new part and tighten it gently.': ['{1}. 装上新零件，轻轻拧紧。', '{1}. Pasang bahagian baharu dan ketatkan perlahan-lahan.', '{1}. புதிய பாகத்தைப் பொருத்தி மெதுவாக இறுக்குங்கள்.'],
  '#. Put it back together and test it for # minutes.': ['{1}. 装回去，测试 {2} 分钟。', '{1}. Pasang semula dan uji selama {2} minit.', '{1}. மீண்டும் பொருத்தி {2} நிமிடங்கள் சோதியுங்கள்.'],
  'Not sure? Bring it to a Repair Kopitiam session. Volunteers will fix it with you for free.': ['不确定？带去 Repair Kopitiam 活动，志愿者会免费和你一起修。', 'Tidak pasti? Bawa ke sesi Repair Kopitiam. Sukarelawan akan baiki bersama anda secara percuma.', 'உறுதியில்லையா? Repair Kopitiam அமர்வுக்குக் கொண்டு வாருங்கள். தன்னார்வலர்கள் உங்களுடன் இலவசமாகச் சரிசெய்வார்கள்.'],

  /* ---- Buy-Smart ---- */
  'Buy-Smart': ['聪明购买', 'Beli Bijak', 'ஸ்மார்ட் வாங்குதல்'],
  'Buy-Smart check': ['聪明购买检查', 'Semakan Beli Bijak', 'ஸ்மார்ட் வாங்குதல் சோதனை'],
  'Buy-Smart #/#': ['聪明购买 {1}/{2}', 'Beli Bijak {1}/{2}', 'ஸ்மார்ட் வாங்குதல் {1}/{2}'],
  "Before you buy, see how much it'll be worth later.": ['买之前，先看看它以后值多少。', 'Sebelum beli, lihat berapa nilainya nanti.', 'வாங்குவதற்கு முன், பின்னர் அதன் மதிப்பு எவ்வளவு என்று பாருங்கள்.'],
  'Check what it will be worth in # years, and if you already own something like it.': ['看看它 {1} 年后值多少，以及你是否已有类似的东西。', 'Semak nilainya dalam {1} tahun, dan sama ada anda sudah ada barang serupa.', '{1} ஆண்டுகளில் அதன் மதிப்பு என்ன, இதுபோன்றது ஏற்கனவே உங்களிடம் உள்ளதா எனப் பாருங்கள்.'],
  'Snap the product': ['拍下商品', 'Ambil foto produk', 'பொருளைப் படம் எடு'],
  'or type it in': ['或手动输入', 'atau taip', 'அல்லது தட்டச்சு செய்யுங்கள்'],
  'What is it?': ['这是什么？', 'Apakah ini?', 'இது என்ன?'],
  'Price (SGD)': ['价格（新元）', 'Harga (SGD)', 'விலை (SGD)'],
  'Check it': ['检查', 'Semak', 'சரிபார்'],
  'Checking…': ['检查中…', 'Menyemak…', 'சரிபார்க்கிறது…'],
  'If you pay': ['如果你付', 'Jika anda bayar', 'நீங்கள் செலுத்தினால்'],
  ', it will be worth about': ['，大约会值', ', nilainya kira-kira', ', அதன் மதிப்பு சுமார்'],
  'in # years (#% of the price).': ['（{1} 年后，原价的 {2}%）。', 'dalam {1} tahun ({2}% daripada harga).', '({1} ஆண்டுகளில், விலையின் {2}%).'],
  'You already own something like this': ['你已经有类似的东西', 'Anda sudah ada barang seperti ini', 'இதுபோன்ற ஒன்று ஏற்கனவே உங்களிடம் உள்ளது'],
  "✅ You don't own anything like this yet.": ['✅ 你还没有类似的东西。', '✅ Anda belum ada barang seperti ini.', '✅ இதுபோன்ற எதுவும் உங்களிடம் இன்னும் இல்லை.'],
  '{} + # controllers. Sell it first to pay for the new one?': ['{1} + {2} 个手柄。先卖掉它来支付新的？', '{1} + {2} alat kawalan. Jual dahulu untuk bayar yang baharu?', '{1} + {2} கன்ட்ரோலர்கள். புதியதற்குப் பணம் செலுத்த முதலில் இதை விற்கவா?'],
  '{}. Sell it first to pay for the new one?': ['{1}。先卖掉它来支付新的？', '{1}. Jual dahulu untuk bayar yang baharu?', '{1}. புதியதற்குப் பணம் செலுத்த முதலில் இதை விற்கவா?'],
  'Rough estimate based on the category. Things that hold value better are easier to resell later.': ['根据类别的粗略估算。保值的东西以后更容易转卖。', 'Anggaran kasar berdasarkan kategori. Barang yang kekal nilai lebih mudah dijual semula.', 'வகையின் அடிப்படையில் தோராயமான மதிப்பீடு. மதிப்பைத் தக்கவைக்கும் பொருட்களைப் பின்னர் மறுவிற்பனை செய்வது எளிது.'],
  'Add what it is and the price.': ['请填写物品和价格。', 'Tambah apa barangnya dan harganya.', 'பொருள் என்ன, விலை என்ன என்று சேர்க்கவும்.'],
  'Add a price.': ['请填写价格。', 'Tambah harga.', 'விலையைச் சேர்க்கவும்.'],

  /* ---- Places ---- */
  'Where to take it ': ['送到哪里', 'Di mana untuk hantar', 'எங்கே கொண்டு செல்வது'],
  'Repair cafés, e-waste points and charities in Singapore. Check their websites for opening hours.': ['新加坡的维修咖啡馆、电子废物回收点和慈善机构。开放时间请查看各自网站。', 'Kafe pembaikan, tempat e-sisa dan badan amal di Singapura. Semak laman web mereka untuk waktu buka.', 'சிங்கப்பூரில் பழுதுபார்ப்பு கஃபேக்கள், மின்-கழிவு இடங்கள், தொண்டு நிறுவனங்கள். திறக்கும் நேரங்களுக்கு அவற்றின் இணையதளங்களைப் பாருங்கள்.'],
  'Free monthly repair sessions run by volunteers. Bring your broken fan, lamp, clothes or gadget.': ['志愿者每月举办免费维修活动。带上坏掉的风扇、台灯、衣服或小电器。', 'Sesi pembaikan percuma setiap bulan oleh sukarelawan. Bawa kipas, lampu, pakaian atau gajet yang rosak.', 'தன்னார்வலர்கள் நடத்தும் மாதாந்திர இலவசப் பழுதுபார்ப்பு அமர்வுகள். உடைந்த மின்விசிறி, விளக்கு, ஆடை அல்லது சாதனத்தைக் கொண்டு வாருங்கள்.'],
  'Free bins island-wide for phones, laptops, batteries and bulbs. Tape the ends of batteries first.': ['全岛免费回收箱，可投放手机、笔记本电脑、电池和灯泡。请先用胶带封住电池两端。', 'Tong percuma di seluruh pulau untuk telefon, komputer riba, bateri dan mentol. Tampal hujung bateri dengan pita dahulu.', 'தீவு முழுவதும் தொலைபேசி, மடிக்கணினி, பேட்டரி, பல்புகளுக்கான இலவசத் தொட்டிகள். முதலில் பேட்டரி முனைகளில் டேப் ஒட்டுங்கள்.'],
  'Takes working household items, clothes, books and toys. Sales support their community work.': ['接收能用的家居用品、衣服、书和玩具。销售收入支持他们的社区工作。', 'Menerima barangan rumah yang berfungsi, pakaian, buku dan mainan. Jualan menyokong kerja komuniti mereka.', 'வேலை செய்யும் வீட்டுப் பொருட்கள், ஆடைகள், புத்தகங்கள், பொம்மைகளை ஏற்கிறது. விற்பனை அவர்களின் சமூகப் பணிக்கு உதவுகிறது.'],
  'Textile recycling and clothes swaps around Singapore.': ['新加坡各地的纺织品回收和衣物交换。', 'Kitar semula tekstil dan pertukaran pakaian di sekitar Singapura.', 'சிங்கப்பூர் முழுவதும் துணி மறுசுழற்சி மற்றும் ஆடை மாற்றங்கள்.'],
  'Official guide to e-waste recycling points and large-item collection in Singapore.': ['新加坡电子废物回收点和大件物品收集的官方指南。', 'Panduan rasmi tempat kitar semula e-sisa dan kutipan barang besar di Singapura.', 'சிங்கப்பூரில் மின்-கழிவு மறுசுழற்சி இடங்கள், பெரிய பொருள் சேகரிப்புக்கான அதிகாரப்பூர்வ வழிகாட்டி.'],
  'ALBA E-Waste bins (NEA programme)': ['ALBA 电子废物回收箱（NEA 计划）', 'Tong E-Sisa ALBA (program NEA)', 'ALBA மின்-கழிவுத் தொட்டிகள் (NEA திட்டம்)'],
  'The Salvation Army Family Thrift Stores': ['救世军家庭二手店', 'Kedai Barangan Terpakai Salvation Army', 'Salvation Army குடும்ப சிக்கனக் கடைகள்'],
  'NEA: where to recycle e-waste': ['NEA：电子废物回收地点', 'NEA: tempat kitar semula e-sisa', 'NEA: மின்-கழிவை எங்கே மறுசுழற்சி செய்வது'],

  /* ---- Impact ---- */
  'Your impact': ['你的影响', 'Impak anda', 'உங்கள் தாக்கம்'],
  "Money you've made": ['你赚到的钱', 'Wang yang anda peroleh', 'நீங்கள் சம்பாதித்த பணம்'],
  'Kept out of the rubbish': ['免于丢弃', 'Tidak dibuang', 'குப்பையிலிருந்து தவிர்க்கப்பட்டது'],
  'CO₂ avoided': ['避免的二氧化碳', 'CO₂ dielakkan', 'தவிர்க்கப்பட்ட CO₂'],
  'Things given a second life': ['获得第二次生命的物品', 'Barang diberi hayat kedua', 'இரண்டாவது வாழ்க்கை பெற்ற பொருட்கள்'],
  'No longer losing': ['不再损失', 'Tidak lagi rugi', 'இனி இழப்பு இல்லை'],
  'You stopped losing # a month': ['你不再每月损失 {1}', 'Anda berhenti rugi {1} sebulan', 'மாதம் {1} இழப்பதை நிறுத்தினீர்கள்'],
  'about # rubbish bags': ['约 {1} 个垃圾袋', 'kira-kira {1} beg sampah', 'சுமார் {1} குப்பைப் பைகள்'],
  'about # rubbish bag': ['约 {1} 个垃圾袋', 'kira-kira {1} beg sampah', 'சுமார் {1} குப்பைப் பை'],
  'less than # rubbish bag': ['不到 {1} 个垃圾袋', 'kurang daripada {1} beg sampah', '{1} குப்பைப் பைக்கும் குறைவு'],
  'like not driving # km': ['相当于少开 {1} 公里车', 'seperti tidak memandu {1} km', '{1} கி.மீ. கார் ஓட்டாததற்குச் சமம்'],
  'Like not driving # km.': ['相当于少开 {1} 公里车。', 'Seperti tidak memandu {1} km.', '{1} கி.மீ. கார் ஓட்டாததற்குச் சமம்.'],
  '# through the Market': ['{1} 件通过市场', '{1} melalui Pasar', '{1} சந்தை வழியாக'],
  '# things in # days': ['{2} 天内 {1} 件', '{1} barang dalam {2} hari', '{2} நாட்களில் {1} பொருட்கள்'],
  '#-week streak': ['连续 {1} 周', '{1} minggu berturut-turut', '{1} வாரத் தொடர்'],
  'First sale': ['第一笔买卖', 'Jualan pertama', 'முதல் விற்பனை'],
  'Sell something': ['卖掉一件东西', 'Jual sesuatu', 'ஏதாவது விற்கவும்'],
  'Fixer': ['修理达人', 'Tukang baiki', 'சரிசெய்பவர்'],
  'Fix and sell something': ['修好并卖掉一件东西', 'Baiki dan jual sesuatu', 'ஏதாவது சரிசெய்து விற்கவும்'],
  'Safe recycler': ['安全回收者', 'Pengitar selamat', 'பாதுகாப்பான மறுசுழற்சியாளர்'],
  'Recycle a hazard safely': ['安全回收一件危险物品', 'Kitar semula barang berbahaya dengan selamat', 'ஆபத்தான பொருளைப் பாதுகாப்பாக மறுசுழற்சி செய்யுங்கள்'],
  'Big saver': ['省钱高手', 'Penjimat besar', 'பெரும் சேமிப்பாளர்'],
  'Make #': ['赚到 {1}', 'Dapat {1}', '{1} சம்பாதியுங்கள்'],
  'Neighbourhood hero': ['邻里英雄', 'Wira kejiranan', 'அக்கம்பக்க நாயகன்'],
  'Do Market deals': ['完成市场交易', 'Buat urusan Pasar', 'சந்தை ஒப்பந்தங்கள் செய்யுங்கள்'],
  'Zero-waste week': ['零废物周', 'Minggu sifar sisa', 'பூஜ்ஜியக் கழிவு வாரம்'],
  'Bronze': ['铜牌', 'Gangsa', 'வெண்கலம்'],
  'Silver': ['银牌', 'Perak', 'வெள்ளி'],
  'Gold': ['金牌', 'Emas', 'தங்கம்'],
  'My Impact Wrapped': ['我的影响回顾', 'Ringkasan Impak Saya', 'என் தாக்கச் சுருக்கம்'],
  'My Impact Wrapped · {}': ['我的影响回顾 · {1}', 'Ringkasan Impak Saya · {1}', 'என் தாக்கச் சுருக்கம் · {1}'],
  'Your monthly impact card': ['你的每月影响卡', 'Kad impak bulanan anda', 'உங்கள் மாதாந்திரத் தாக்க அட்டை'],
  'Use Download, then share the picture.': ['请先下载，再分享图片。', 'Guna Muat turun, kemudian kongsi gambar.', 'பதிவிறக்கு என்பதைப் பயன்படுத்தி, பின்னர் படத்தைப் பகிருங்கள்.'],
  'Block leaderboard': ['组屋排行榜', 'Papan pendahulu blok', 'பிளாக் தரவரிசை'],
  'See how your HDB block or condo is doing together. Only totals are shown, never what you sold.': ['看看你的组屋或公寓整体表现如何。只显示总数，绝不显示你卖了什么。', 'Lihat pencapaian blok HDB atau kondo anda bersama. Hanya jumlah ditunjukkan, bukan apa yang anda jual.', 'உங்கள் HDB பிளாக் அல்லது காண்டோ ஒன்றாக எப்படிச் செயல்படுகிறது எனப் பாருங்கள். மொத்தங்கள் மட்டுமே காட்டப்படும், நீங்கள் விற்றவை அல்ல.'],
  'Your block or condo': ['你的组屋或公寓', 'Blok atau kondo anda', 'உங்கள் பிளாக் அல்லது காண்டோ'],
  'Join the leaderboard': ['加入排行榜', 'Sertai papan pendahulu', 'தரவரிசையில் சேருங்கள்'],
  'Leave the leaderboard': ['退出排行榜', 'Keluar papan pendahulu', 'தரவரிசையிலிருந்து விலகு'],
  'Type your block or condo.': ['请输入你的组屋或公寓。', 'Taip blok atau kondo anda.', 'உங்கள் பிளாக் அல்லது காண்டோவைத் தட்டச்சு செய்யுங்கள்.'],
  '# neighbour · # things': ['{1} 位邻居 · {2} 件物品', '{1} jiran · {2} barang', '{1} அண்டை வீட்டார் · {2} பொருட்கள்'],
  '# neighbours · # things': ['{1} 位邻居 · {2} 件物品', '{1} jiran · {2} barang', '{1} அண்டை வீட்டார் · {2} பொருட்கள்'],
  'hold a void-deck swap day at {}. Everyone brings # things and takes # home.': ['在 {1} 的组屋楼下举办交换日。每人带 {2} 件东西，再拿 {3} 件回家。', 'adakan hari tukar barang di dek kosong {1}. Setiap orang bawa {2} barang dan bawa pulang {3}.', '{1} இல் வெற்றுத் தளத்தில் பொருள் மாற்று நாள் நடத்துங்கள். ஒவ்வொருவரும் {2} பொருட்களைக் கொண்டு வந்து {3} எடுத்துச் செல்லலாம்.'],

  'money made from my clutter': ['靠杂物赚到的钱', 'wang daripada barang bersepah saya', 'என் குப்பைகளிலிருந்து சம்பாதித்த பணம்'],
  '# kg CO₂': ['{1} 公斤二氧化碳', '{1} kg CO₂', '{1} கி.கி. CO₂'],
  'avoided · like not driving # km': ['已避免 · 相当于少开 {1} 公里车', 'dielakkan · seperti tidak memandu {1} km', 'தவிர்க்கப்பட்டது · {1} கி.மீ. கார் ஓட்டாததற்குச் சமம்'],
  '# things': ['{1} 件物品', '{1} barang', '{1} பொருட்கள்'],
  'given a second life · # kg saved from the bin': ['获得第二次生命 · {1} 公斤免于丢弃', 'diberi hayat kedua · {1} kg tidak dibuang', 'இரண்டாவது வாழ்க்கை · {1} கி.கி. குப்பையிலிருந்து காப்பாற்றப்பட்டது'],

  /* ---- Market ---- */
  'Search second-hand stuff': ['搜索二手物品', 'Cari barang terpakai', 'பழைய பொருட்களைத் தேடு'],
  'Search listings': ['搜索商品', 'Cari iklan', 'பட்டியல்களைத் தேடு'],
  "I'm looking for…": ['我在找…', 'Saya mencari…', 'நான் தேடுவது…'],
  'Separate things with commas. We\'ll tell you when a match is posted.': ['用逗号分隔。有匹配的商品发布时我们会通知你。', 'Asingkan dengan koma. Kami akan beritahu apabila ada padanan.', 'பொருட்களைக் காற்புள்ளியால் பிரிக்கவும். பொருத்தமானது இடப்படும்போது சொல்வோம்.'],
  'e.g. air fryer, Switch, kids bike': ['例如：空气炸锅、Switch、儿童自行车', 'cth. penggoreng udara, Switch, basikal kanak-kanak', 'எ.கா. ஏர் பிரையர், Switch, குழந்தைகள் சைக்கிள்'],
  'Saved! # already on the Market.': ['已保存！市场上已有 {1} 件。', 'Disimpan! {1} sudah ada di Pasar.', 'சேமிக்கப்பட்டது! சந்தையில் ஏற்கனவே {1} உள்ளன.'],
  "We'll tell you when it's posted.": ['有人发布时我们会通知你。', 'Kami akan beritahu apabila ia disiarkan.', 'இடப்பட்டதும் சொல்வோம்.'],
  '👀 Listings, offers and names are visible to all DRAWER$ users. No payments in the app: pay in person after you check the item.': ['👀 商品、出价和名字对所有 DRAWER$ 用户可见。应用内不付款：检查物品后当面付款。', '👀 Iklan, tawaran dan nama boleh dilihat oleh semua pengguna DRAWER$. Tiada bayaran dalam aplikasi: bayar bersemuka selepas semak barang.', '👀 பட்டியல்கள், சலுகைகள், பெயர்கள் அனைத்து DRAWER$ பயனர்களுக்கும் தெரியும். செயலியில் பணம் செலுத்த வேண்டாம்: பொருளைச் சரிபார்த்த பின் நேரில் செலுத்துங்கள்.'],
  '💡 Try it with two accounts: open DRAWER$ in a second tab, switch user in ⚙️ Settings, and make an offer. Both tabs update live.': ['💡 用两个账户试试：在第二个标签页打开 DRAWER$，在 ⚙️ 设置中切换用户，然后出价。两个标签页会实时更新。', '💡 Cuba dengan dua akaun: buka DRAWER$ dalam tab kedua, tukar pengguna di ⚙️ Tetapan, dan buat tawaran. Kedua-dua tab dikemas kini secara langsung.', '💡 இரண்டு கணக்குகளுடன் முயற்சிக்கவும்: இரண்டாவது தாவலில் DRAWER$ ஐத் திறந்து, ⚙️ அமைப்புகளில் பயனரை மாற்றி, சலுகை கொடுங்கள். இரு தாவல்களும் உடனுக்குடன் புதுப்பிக்கப்படும்.'],
  'Nothing for sale yet. Open an item and tap "Post it on the DRAWER$ Market".': ['还没有出售的物品。打开一件物品，点「发布到 DRAWER$ 市场」。', 'Belum ada barang dijual. Buka barang dan tekan "Siarkan di Pasar DRAWER$".', 'இன்னும் விற்பனைக்கு எதுவும் இல்லை. ஒரு பொருளைத் திறந்து "DRAWER$ சந்தையில் இடுங்கள்" என்பதைத் தட்டவும்.'],
  'Example listing': ['示例商品', 'Iklan contoh', 'மாதிரிப் பட்டியல்'],
  'Example listing. Good for ages #-#.': ['示例商品。适合 {1}-{2} 岁。', 'Iklan contoh. Sesuai untuk umur {1}-{2}.', 'மாதிரிப் பட்டியல். {1}-{2} வயதுக்கு ஏற்றது.'],
  'Example listing. Light use, comes with case and charger. Meet at Bishan MRT.': ['示例商品。轻度使用，附保护套和充电器。在 Bishan 地铁站交易。', 'Iklan contoh. Jarang guna, ada sarung dan pengecas. Jumpa di MRT Bishan.', 'மாதிரிப் பட்டியல். குறைவாகப் பயன்படுத்தப்பட்டது, உறை மற்றும் சார்ஜருடன். Bishan MRT இல் சந்திக்கலாம்.'],
  'Example listing. Some rust on the chain, rides fine.': ['示例商品。链条有点生锈，骑起来没问题。', 'Iklan contoh. Rantai sedikit berkarat, boleh ditunggang dengan baik.', 'மாதிரிப் பட்டியல். சங்கிலியில் கொஞ்சம் துரு, நன்றாக ஓடும்.'],
  'Example listing. Works perfectly, moving house.': ['示例商品。功能完好，因搬家出售。', 'Iklan contoh. Berfungsi sempurna, pindah rumah.', 'மாதிரிப் பட்டியல். சரியாக வேலை செய்கிறது, வீடு மாறுகிறோம்.'],
  '{} (example)': ['{1}（示例）', '{1} (contoh)', '{1} (மாதிரி)'],
  'Seller:': ['卖家：', 'Penjual:', 'விற்பனையாளர்:'],
  'No ratings yet': ['暂无评分', 'Belum ada penilaian', 'இன்னும் மதிப்பீடுகள் இல்லை'],
  '# stars': ['{1} 星', '{1} bintang', '{1} நட்சத்திரங்கள்'],
  '# star': ['{1} 星', '{1} bintang', '{1} நட்சத்திரம்'],
  '🌱 Buying this second-hand saves about # kg CO₂': ['🌱 买二手可减少约 {1} 公斤二氧化碳', '🌱 Beli terpakai jimat kira-kira {1} kg CO₂', '🌱 இதைப் பழையதாக வாங்கினால் சுமார் {1} கி.கி. CO₂ சேமிக்கலாம்'],
  '🛡️ Check the item before you pay. Meet in a public place like an MRT station. Never share OTPs or pay outside a meet-up.': ['🛡️ 付款前先检查物品。在地铁站等公共场所见面。切勿分享 OTP，也不要在见面以外付款。', '🛡️ Semak barang sebelum bayar. Jumpa di tempat awam seperti stesen MRT. Jangan kongsi OTP atau bayar di luar pertemuan.', '🛡️ பணம் செலுத்தும் முன் பொருளைச் சரிபாருங்கள். MRT நிலையம் போன்ற பொது இடத்தில் சந்தியுங்கள். OTP-ஐப் பகிர வேண்டாம், சந்திப்புக்கு வெளியே பணம் செலுத்த வேண்டாம்.'],
  'Check the item before you pay.': ['付款前先检查物品。', 'Semak barang sebelum bayar.', 'பணம் செலுத்தும் முன் பொருளைச் சரிபாருங்கள்.'],
  'Meet in a public place like an MRT station. Never share OTPs or pay outside a meet-up.': ['在地铁站等公共场所见面。切勿分享 OTP，也不要在见面以外付款。', 'Jumpa di tempat awam seperti stesen MRT. Jangan kongsi OTP atau bayar di luar pertemuan.', 'MRT நிலையம் போன்ற பொது இடத்தில் சந்தியுங்கள். OTP-ஐப் பகிர வேண்டாம், சந்திப்புக்கு வெளியே பணம் செலுத்த வேண்டாம்.'],
  'Make an offer': ['出价', 'Buat tawaran', 'சலுகை கொடுங்கள்'],
  'Your offer': ['你的出价', 'Tawaran anda', 'உங்கள் சலுகை'],
  'Your offer: #': ['你的出价：{1}', 'Tawaran anda: {1}', 'உங்கள் சலுகை: {1}'],
  'Your price (SGD)': ['你的价格（新元）', 'Harga anda (SGD)', 'உங்கள் விலை (SGD)'],
  'Send offer': ['发送出价', 'Hantar tawaran', 'சலுகையை அனுப்பு'],
  'Update offer': ['更新出价', 'Kemas kini tawaran', 'சலுகையைப் புதுப்பி'],
  'Enter your price.': ['请输入你的价格。', 'Masukkan harga anda.', 'உங்கள் விலையை உள்ளிடுங்கள்.'],
  'Offer sent. Tip: keep payment in person only.': ['出价已发送。提示：只当面付款。', 'Tawaran dihantar. Tip: bayar secara bersemuka sahaja.', 'சலுகை அனுப்பப்பட்டது. குறிப்பு: நேரில் மட்டுமே பணம் செலுத்துங்கள்.'],
  'You offered': ['你出价', 'Anda tawarkan', 'நீங்கள் வழங்கியது'],
  '. Waiting for the seller.': ['。等待卖家回复。', '. Menunggu penjual.', '. விற்பனையாளருக்காகக் காத்திருக்கிறது.'],
  'Fair price?': ['价格合理吗？', 'Harga berpatutan?', 'நியாயமான விலையா?'],
  'Suggest a counter': ['建议还价', 'Cadangkan tawaran balas', 'எதிர்ச் சலுகையைப் பரிந்துரை'],
  '🤖 A fair offer is about #. Similar items go for #–#. Offer # and be ready to meet at #.': ['🤖 合理出价约 {1}。类似物品售价 {2}–{3}。出价 {4}，准备好在 {5} 成交。', '🤖 Tawaran adil kira-kira {1}. Barang serupa dijual {2}–{3}. Tawar {4} dan sedia bersetuju pada {5}.', '🤖 நியாயமான சலுகை சுமார் {1}. இதுபோன்ற பொருட்கள் {2}–{3}க்கு விற்கும். {4} வழங்கி, {5}க்கு ஒப்புக்கொள்ளத் தயாராக இருங்கள்.'],
  '🤖 Counter at #: halfway between their # and your #. {}': ['🤖 还价 {1}：在对方的 {2} 和你的 {3} 之间折中。{4}', '🤖 Tawar balas {1}: separuh antara {2} mereka dan {3} anda. {4}', '🤖 {1}க்கு எதிர்ச் சலுகை: அவர்களின் {2}க்கும் உங்கள் {3}க்கும் நடுவில். {4}'],
  'Their offer is within the normal range, so accepting is also fine.': ['对方的出价在正常范围内，所以接受也可以。', 'Tawaran mereka dalam julat biasa, jadi terima pun boleh.', 'அவர்களின் சலுகை வழக்கமான வரம்பில் உள்ளது, ஏற்பதும் சரியே.'],
  'Their offer is below the usual range.': ['对方的出价低于正常范围。', 'Tawaran mereka di bawah julat biasa.', 'அவர்களின் சலுகை வழக்கமான வரம்பை விடக் குறைவு.'],
  '# to #': ['{1} 至 {2}', '{1} hingga {2}', '{1} முதல் {2} வரை'],
  'We suggest #–#.': ['我们建议 {1}–{2}。', 'Kami cadangkan {1}–{2}.', '{1}–{2} பரிந்துரைக்கிறோம்.'],
  'Chat with seller': ['与卖家聊天', 'Sembang dengan penjual', 'விற்பனையாளருடன் அரட்டை'],
  'Ask the seller a question': ['向卖家提问', 'Tanya penjual soalan', 'விற்பனையாளரிடம் கேள்வி கேளுங்கள்'],
  'Chat with {}': ['与 {1} 聊天', 'Sembang dengan {1}', '{1} உடன் அரட்டை'],
  'Say hi': ['打个招呼', 'Ucap hai', 'வணக்கம் சொல்லுங்கள்'],
  'Type a message': ['输入消息', 'Taip mesej', 'செய்தியைத் தட்டச்சு செய்'],
  '🛡️ Never share OTPs, bank logins or pay before you see the item. We flag messages that look like scams.': ['🛡️ 切勿分享 OTP、银行登录信息，也不要在看到物品前付款。看起来像诈骗的消息会被标记。', '🛡️ Jangan kongsi OTP, log masuk bank atau bayar sebelum lihat barang. Kami tanda mesej yang kelihatan seperti penipuan.', '🛡️ OTP, வங்கி உள்நுழைவுகளைப் பகிர வேண்டாம், பொருளைப் பார்க்கும் முன் பணம் செலுத்த வேண்டாம். மோசடி போலத் தோன்றும் செய்திகளைக் குறிக்கிறோம்.'],
  '⚠️ That message looks like a scam pattern. It is flagged for both of you.': ['⚠️ 这条消息看起来像诈骗。已为你们双方标记。', '⚠️ Mesej itu kelihatan seperti penipuan. Ia ditanda untuk anda berdua.', '⚠️ அந்தச் செய்தி மோசடி போலத் தெரிகிறது. உங்கள் இருவருக்கும் குறிக்கப்பட்டது.'],
  'Hi! Can meet at Tampines MRT this weekend.': ['你好！这个周末可以在 Tampines 地铁站见面。', 'Hai! Boleh jumpa di MRT Tampines hujung minggu ini.', 'வணக்கம்! இந்த வார இறுதியில் Tampines MRT இல் சந்திக்கலாம்.'],
  'Offers (#)': ['出价（{1}）', 'Tawaran ({1})', 'சலுகைகள் ({1})'],
  '# from {}': ['{2} 出价 {1}', '{1} daripada {2}', '{2} இடமிருந்து {1}'],
  'No offers yet. We\'ll put a badge on My deals when one comes in.': ['还没有出价。有人出价时，我们会在「我的交易」上显示标记。', 'Belum ada tawaran. Kami akan letak lencana pada Urusan saya apabila ada.', 'இன்னும் சலுகைகள் இல்லை. ஒன்று வந்ததும் என் ஒப்பந்தங்களில் குறி காட்டுவோம்.'],
  'No offers yet. Find something on the Market.': ['还没有出价。去市场找找看。', 'Belum ada tawaran. Cari sesuatu di Pasar.', 'இன்னும் சலுகைகள் இல்லை. சந்தையில் ஏதாவது தேடுங்கள்.'],
  'Accept': ['接受', 'Terima', 'ஏற்கவும்'],
  'Accept offer': ['接受出价', 'Terima tawaran', 'சலுகையை ஏற்கவும்'],
  'Where will you meet?': ['你们在哪里见面？', 'Di mana anda akan berjumpa?', 'எங்கே சந்திப்பீர்கள்?'],
  'Pick a busy public place. We suggest MRT stations.': ['选一个人多的公共场所。我们建议地铁站。', 'Pilih tempat awam yang sibuk. Kami cadangkan stesen MRT.', 'பரபரப்பான பொது இடத்தைத் தேர்ந்தெடுங்கள். MRT நிலையங்களைப் பரிந்துரைக்கிறோம்.'],
  'e.g. Saturday #pm': ['例如：星期六下午 {1} 点', 'cth. Sabtu {1} petang', 'எ.கா. சனிக்கிழமை மாலை {1} மணி'],
  'Deal agreed! The listing is now Reserved.': ['成交！该商品现已保留。', 'Setuju! Iklan ini kini Ditempah.', 'ஒப்பந்தம் முடிந்தது! இந்தப் பட்டியல் இப்போது முன்பதிவில் உள்ளது.'],
  'Deal agreed with {} for #': ['已与 {1} 以 {2} 成交', 'Perjanjian dengan {1} untuk {2}', '{1} உடன் {2}க்கு ஒப்பந்தம்'],
  'Meet at:': ['见面地点：', 'Jumpa di:', 'சந்திக்கும் இடம்:'],
  'Meet at: {}': ['见面地点：{1}', 'Jumpa di: {1}', 'சந்திக்கும் இடம்: {1}'],
  'Bring cash or PayNow. Check it works before you pay.': ['带现金或用 PayNow。付款前先检查是否能用。', 'Bawa tunai atau PayNow. Pastikan ia berfungsi sebelum bayar.', 'பணம் அல்லது PayNow கொண்டு வாருங்கள். பணம் செலுத்தும் முன் அது வேலை செய்கிறதா எனப் பாருங்கள்.'],
  'Mark as sold': ['标记为已售', 'Tanda sebagai terjual', 'விற்கப்பட்டதாகக் குறி'],
  'I collected it': ['我已取货', 'Saya sudah ambil', 'நான் பெற்றுக்கொண்டேன்'],
  'Collected': ['已取货', 'Sudah diambil', 'பெறப்பட்டது'],
  'Remove listing': ['移除商品', 'Buang iklan', 'பட்டியலை அகற்று'],
  'Remove this listing?': ['要移除这个商品吗？', 'Buang iklan ini?', 'இந்தப் பட்டியலை அகற்றவா?'],
  '🎉 Sold to {} for #.': ['🎉 已以 {2} 卖给 {1}。', '🎉 Dijual kepada {1} untuk {2}.', '🎉 {1} க்கு {2}க்கு விற்கப்பட்டது.'],
  '🎉 The seller accepted your offer!': ['🎉 卖家接受了你的出价！', '🎉 Penjual terima tawaran anda!', '🎉 விற்பனையாளர் உங்கள் சலுகையை ஏற்றார்!'],
  '🌱 Nice! Buying second-hand added to your Impact.': ['🌱 太棒了！购买二手已计入你的影响。', '🌱 Bagus! Beli terpakai ditambah ke Impak anda.', '🌱 அருமை! பழையதாக வாங்கியது உங்கள் தாக்கத்தில் சேர்க்கப்பட்டது.'],
  'How did it go with {}?': ['和 {1} 的交易怎么样？', 'Bagaimana urusan dengan {1}?', '{1} உடனான பரிவர்த்தனை எப்படி இருந்தது?'],
  'A short comment (optional)': ['简短评价（可选）', 'Komen ringkas (pilihan)', 'சிறு கருத்து (விருப்பம்)'],
  'Send rating': ['提交评分', 'Hantar penilaian', 'மதிப்பீட்டை அனுப்பு'],
  'Tap the stars first.': ['请先点星星。', 'Tekan bintang dahulu.', 'முதலில் நட்சத்திரங்களைத் தட்டவும்.'],
  'Thanks for rating!': ['谢谢评分！', 'Terima kasih kerana menilai!', 'மதிப்பிட்டதற்கு நன்றி!'],
  '💰 New offer: # for "{}" from {}': ['💰 新出价：{3} 为「{2}」出价 {1}', '💰 Tawaran baharu: {1} untuk "{2}" daripada {3}', '💰 புதிய சலுகை: "{2}" க்கு {3} இடமிருந்து {1}'],
  '📦 {} collected "{}".': ['📦 {1} 已取走「{2}」。', '📦 {1} telah ambil "{2}".', '📦 {1} "{2}" ஐப் பெற்றுக்கொண்டார்.'],
  '✅ "{}" is marked as sold. Enjoy it, and leave a rating!': ['✅「{1}」已标记为已售。好好享用，记得留下评分！', '✅ "{1}" ditanda sebagai terjual. Selamat menikmati, dan beri penilaian!', '✅ "{1}" விற்கப்பட்டதாகக் குறிக்கப்பட்டது. மகிழுங்கள், மதிப்பீடு அளியுங்கள்!'],
  '🎉 The seller accepted your offer for "{}"! Meet at: {}': ['🎉 卖家接受了你对「{1}」的出价！见面地点：{2}', '🎉 Penjual terima tawaran anda untuk "{1}"! Jumpa di: {2}', '🎉 "{1}" க்கான உங்கள் சலுகையை விற்பனையாளர் ஏற்றார்! சந்திக்கும் இடம்: {2}'],
  "You're offline. Market changes need a connection.": ['你已离线。市场操作需要网络连接。', 'Anda di luar talian. Perubahan Pasar perlukan sambungan.', 'நீங்கள் இணைப்பில் இல்லை. சந்தை மாற்றங்களுக்கு இணைப்பு தேவை.'],
  "Couldn't save that: {}": ['无法保存：{1}', 'Tidak dapat simpan: {1}', 'சேமிக்க முடியவில்லை: {1}'],

  /* ---- Post a listing ---- */
  'Post a listing': ['发布商品', 'Siarkan iklan', 'பட்டியலை இடுங்கள்'],
  'Post it': ['发布', 'Siarkan', 'இடுங்கள்'],
  'Posted! Everyone on DRAWER$ can see it now.': ['已发布！DRAWER$ 上的所有人现在都能看到。', 'Disiarkan! Semua orang di DRAWER$ boleh lihat sekarang.', 'இடப்பட்டது! DRAWER$ இல் அனைவரும் இப்போது இதைப் பார்க்கலாம்.'],
  '👀 Your listing, offers and name are visible to everyone on DRAWER$. Never share your address; meet at an MRT station.': ['👀 你的商品、出价和名字对 DRAWER$ 上的所有人可见。切勿透露你的地址；请在地铁站见面。', '👀 Iklan, tawaran dan nama anda boleh dilihat oleh semua di DRAWER$. Jangan kongsi alamat anda; jumpa di stesen MRT.', '👀 உங்கள் பட்டியல், சலுகைகள், பெயர் DRAWER$ இல் அனைவருக்கும் தெரியும். உங்கள் முகவரியைப் பகிர வேண்டாம்; MRT நிலையத்தில் சந்தியுங்கள்.'],
  'Tell buyers what it is.': ['告诉买家这是什么。', 'Beritahu pembeli apa barangnya.', 'இது என்ன என்று வாங்குபவர்களுக்குச் சொல்லுங்கள்.'],
  'e.g. #GB, bought #, with box': ['例如：{1}GB，{2} 年购买，有盒子', 'cth. {1}GB, dibeli {2}, ada kotak', 'எ.கா. {1}GB, {2} இல் வாங்கியது, பெட்டியுடன்'],
  'e.g. {}': ['例如：{1}', 'cth. {1}', 'எ.கா. {1}'],

  /* ---- Settings and accounts ---- */
  'Large text': ['大字体', 'Teks besar', 'பெரிய எழுத்து'],
  'Dark mode': ['深色模式', 'Mod gelap', 'இருண்ட பயன்முறை'],
  'Make it easier': ['让它更简单', 'Mudahkan', 'எளிதாக்கு'],
  'Read advice aloud automatically': ['自动朗读建议', 'Baca nasihat secara automatik', 'ஆலோசனையைத் தானாகப் படி'],
  'How much is an hour of your time worth?': ['你一小时的时间值多少钱？', 'Berapa nilai sejam masa anda?', 'உங்கள் ஒரு மணி நேரத்தின் மதிப்பு என்ன?'],
  'Your time value per hour': ['你每小时的时间价值', 'Nilai masa anda sejam', 'உங்கள் ஒரு மணி நேர மதிப்பு'],
  'We take away time spent from the cash you\'d get.': ['我们会从你能拿到的现金中扣除所花的时间。', 'Kami tolak masa yang digunakan daripada wang yang anda dapat.', 'நீங்கள் பெறும் பணத்திலிருந்து செலவிடும் நேரத்தைக் கழிக்கிறோம்.'],
  'Your data': ['你的数据', 'Data anda', 'உங்கள் தரவு'],
  'Your stuff and history stay on this device. Market listings are shared with other users.': ['你的物品和记录保存在此设备上。市场商品会与其他用户共享。', 'Barang dan sejarah anda kekal pada peranti ini. Iklan Pasar dikongsi dengan pengguna lain.', 'உங்கள் பொருட்களும் வரலாறும் இந்தச் சாதனத்தில் இருக்கும். சந்தைப் பட்டியல்கள் மற்ற பயனர்களுடன் பகிரப்படும்.'],
  'Delete my stuff & history': ['删除我的物品和记录', 'Padam barang & sejarah saya', 'என் பொருட்கள் & வரலாற்றை நீக்கு'],
  'Delete all your items and history on this device? This cannot be undone.': ['删除此设备上的所有物品和记录？此操作无法撤销。', 'Padam semua barang dan sejarah anda pada peranti ini? Ini tidak boleh dibatalkan.', 'இந்தச் சாதனத்தில் உள்ள உங்கள் எல்லாப் பொருட்களையும் வரலாற்றையும் நீக்கவா? இதைத் திரும்பப் பெற முடியாது.'],
  'Show the intro again': ['再看一次介绍', 'Tunjuk pengenalan semula', 'அறிமுகத்தை மீண்டும் காட்டு'],
  'Switch account': ['切换账户', 'Tukar akaun', 'கணக்கை மாற்று'],
  'New account': ['新账户', 'Akaun baharu', 'புதிய கணக்கு'],
  'Each browser tab can use a different account. Open a second tab to test buying and selling.': ['每个浏览器标签页可以使用不同账户。打开第二个标签页来测试买卖。', 'Setiap tab pelayar boleh guna akaun berbeza. Buka tab kedua untuk uji jual beli.', 'ஒவ்வொரு உலாவித் தாவலும் வேறு கணக்கைப் பயன்படுத்தலாம். வாங்குவதையும் விற்பதையும் சோதிக்க இரண்டாவது தாவலைத் திறக்கவும்.'],
  'Your name (shown on the Market)': ['你的名字（显示在市场上）', 'Nama anda (dipaparkan di Pasar)', 'உங்கள் பெயர் (சந்தையில் காட்டப்படும்)'],
  "So buyers and sellers know who they're dealing with.": ['让买家和卖家知道在和谁交易。', 'Supaya pembeli dan penjual tahu dengan siapa mereka berurusan.', 'வாங்குபவர்களும் விற்பவர்களும் யாருடன் பரிவர்த்தனை செய்கிறார்கள் என்று தெரிந்துகொள்ள.'],
  'Switched to {}': ['已切换到 {1}', 'Bertukar ke {1}', '{1} க்கு மாற்றப்பட்டது'],
  'Hi {}!': ['你好，{1}！', 'Hai {1}!', 'வணக்கம் {1}!'],
  "Couldn't save your profile: {}": ['无法保存你的资料：{1}', 'Tidak dapat simpan profil anda: {1}', 'உங்கள் சுயவிவரத்தைச் சேமிக்க முடியவில்லை: {1}'],
  'This device is full, so the photo is only saved online.': ['此设备空间已满，照片只保存在网上。', 'Peranti ini penuh, jadi foto hanya disimpan dalam talian.', 'இந்தச் சாதனம் நிரம்பியுள்ளது, எனவே படம் இணையத்தில் மட்டுமே சேமிக்கப்படும்.'],
  '🧪 Demo mode: the AI isn\'t connected, so scans use the example room and texts use templates. Add a free GEMINI_API_KEY to .env and restart the server to turn it on.': ['🧪 演示模式：AI 未连接，所以扫描使用示例房间，文字使用模板。在 .env 中添加免费的 GEMINI_API_KEY 并重启服务器即可开启。', '🧪 Mod demo: AI tidak disambung, jadi imbasan guna bilik contoh dan teks guna templat. Tambah GEMINI_API_KEY percuma dalam .env dan mulakan semula pelayan untuk menghidupkannya.', '🧪 டெமோ பயன்முறை: AI இணைக்கப்படவில்லை, எனவே ஸ்கேன்கள் மாதிரி அறையையும் உரைகள் வார்ப்புருக்களையும் பயன்படுத்துகின்றன. இயக்க, .env இல் இலவச GEMINI_API_KEY சேர்த்து சர்வரை மீண்டும் தொடங்குங்கள்.'],
  '✅ Connected to Gemini ({}). Scans and prices use live AI.': ['✅ 已连接 Gemini（{1}）。扫描和定价使用实时 AI。', '✅ Disambung ke Gemini ({1}). Imbasan dan harga guna AI langsung.', '✅ Gemini உடன் இணைக்கப்பட்டது ({1}). ஸ்கேன்களும் விலைகளும் நேரடி AI-ஐப் பயன்படுத்துகின்றன.'],
  'Sign in': ['登录', 'Log masuk', 'உள்நுழை'],
  'Create account': ['创建账户', 'Cipta akaun', 'கணக்கை உருவாக்கு'],
  'Show password': ['显示密码', 'Tunjuk kata laluan', 'கடவுச்சொல்லைக் காட்டு'],
  'Password (at least # characters)': ['密码（至少 {1} 个字符）', 'Kata laluan (sekurang-kurangnya {1} aksara)', 'கடவுச்சொல் (குறைந்தது {1} எழுத்துகள்)'],
  'Email me a code instead (no password)': ['改为给我发验证码（无需密码）', 'E-mel saya kod (tanpa kata laluan)', 'அதற்குப் பதில் குறியீட்டை மின்னஞ்சல் செய் (கடவுச்சொல் வேண்டாம்)'],
  'Email me a sign-in link': ['给我发登录链接', 'E-mel saya pautan log masuk', 'உள்நுழைவு இணைப்பை மின்னஞ்சல் செய்'],
  'Use a password instead': ['改用密码', 'Guna kata laluan', 'அதற்குப் பதில் கடவுச்சொல்லைப் பயன்படுத்து'],
  'Sign in with your email to see your stuff on any device. No password needed.': ['用电子邮件登录，在任何设备上查看你的物品。无需密码。', 'Log masuk dengan e-mel untuk lihat barang anda pada mana-mana peranti. Tak perlu kata laluan.', 'எந்தச் சாதனத்திலும் உங்கள் பொருட்களைப் பார்க்க மின்னஞ்சல் மூலம் உள்நுழையுங்கள். கடவுச்சொல் தேவையில்லை.'],
  'Sign in to see your offers and deals': ['登录以查看你的出价和交易', 'Log masuk untuk lihat tawaran dan urusan anda', 'உங்கள் சலுகைகள், ஒப்பந்தங்களைப் பார்க்க உள்நுழையுங்கள்'],
  'Sign in to sell on the Market': ['登录后在市场出售', 'Log masuk untuk jual di Pasar', 'சந்தையில் விற்க உள்நுழையுங்கள்'],
  'Sign in to do that.': ['请先登录。', 'Log masuk untuk berbuat demikian.', 'அதைச் செய்ய உள்நுழையுங்கள்.'],
  "You can scan your home and browse the Market without an account. Selling, offers and chats need one so everyone knows who they're dealing with.": ['不用账户也能扫描家里和浏览市场。出售、出价和聊天需要账户，这样大家都知道在和谁交易。', 'Anda boleh imbas rumah dan layari Pasar tanpa akaun. Jual, tawaran dan sembang perlukan akaun supaya semua tahu dengan siapa mereka berurusan.', 'கணக்கு இல்லாமலேயே உங்கள் வீட்டை ஸ்கேன் செய்து சந்தையை உலாவலாம். விற்க, சலுகை கொடுக்க, அரட்டையடிக்கக் கணக்கு தேவை; அப்போதுதான் யாருடன் பரிவர்த்தனை என்று எல்லோருக்கும் தெரியும்.'],
  "👋 You're using DRAWER$ as a guest. Your scans stay on this device. Sign in to sell, make offers, chat, and use your stuff on any device. Anything you scanned as a guest comes with you.": ['👋 你正以访客身份使用 DRAWER$。你的扫描保存在此设备上。登录后可以出售、出价、聊天，并在任何设备上使用你的物品。你以访客身份扫描的东西都会一起带过去。', '👋 Anda menggunakan DRAWER$ sebagai tetamu. Imbasan anda kekal pada peranti ini. Log masuk untuk jual, buat tawaran, sembang dan guna barang anda pada mana-mana peranti. Apa yang anda imbas sebagai tetamu akan dibawa bersama.', '👋 நீங்கள் DRAWER$ ஐ விருந்தினராகப் பயன்படுத்துகிறீர்கள். உங்கள் ஸ்கேன்கள் இந்தச் சாதனத்தில் இருக்கும். விற்க, சலுகை கொடுக்க, அரட்டையடிக்க, எந்தச் சாதனத்திலும் உங்கள் பொருட்களைப் பயன்படுத்த உள்நுழையுங்கள். விருந்தினராக ஸ்கேன் செய்தவை உங்களுடன் வரும்.'],
  'Type your email address.': ['请输入你的电子邮件地址。', 'Taip alamat e-mel anda.', 'உங்கள் மின்னஞ்சல் முகவரியைத் தட்டச்சு செய்யுங்கள்.'],
  'Type your password.': ['请输入你的密码。', 'Taip kata laluan anda.', 'உங்கள் கடவுச்சொல்லைத் தட்டச்சு செய்யுங்கள்.'],
  'Use at least # characters for the password.': ['密码至少要 {1} 个字符。', 'Gunakan sekurang-kurangnya {1} aksara untuk kata laluan.', 'கடவுச்சொல்லுக்குக் குறைந்தது {1} எழுத்துகளைப் பயன்படுத்துங்கள்.'],
  'Type the code from the email.': ['请输入邮件里的验证码。', 'Taip kod daripada e-mel.', 'மின்னஞ்சலில் உள்ள குறியீட்டைத் தட்டச்சு செய்யுங்கள்.'],
  'Check your email for a sign-in link or code.': ['请查看邮件中的登录链接或验证码。', 'Semak e-mel anda untuk pautan atau kod log masuk.', 'உள்நுழைவு இணைப்பு அல்லது குறியீட்டுக்கு உங்கள் மின்னஞ்சலைப் பாருங்கள்.'],
  'Check your email to confirm your account, then sign in.': ['请查看邮件确认你的账户，然后登录。', 'Semak e-mel untuk sahkan akaun anda, kemudian log masuk.', 'உங்கள் கணக்கை உறுதிப்படுத்த மின்னஞ்சலைப் பார்த்து, பின்னர் உள்நுழையுங்கள்.'],
  'Account created!': ['账户已创建！', 'Akaun dicipta!', 'கணக்கு உருவாக்கப்பட்டது!'],
  'Signed in!': ['已登录！', 'Sudah log masuk!', 'உள்நுழைந்தீர்கள்!'],
  'Sign out': ['退出登录', 'Log keluar', 'வெளியேறு'],
  'Sign out on this device? Your stuff stays saved in your account.': ['要在此设备上退出登录吗？你的物品会保存在账户里。', 'Log keluar pada peranti ini? Barang anda kekal disimpan dalam akaun.', 'இந்தச் சாதனத்தில் வெளியேறவா? உங்கள் பொருட்கள் உங்கள் கணக்கில் சேமிக்கப்பட்டிருக்கும்.'],
  'Added # things from this device to your account.': ['已把此设备上的 {1} 件物品加入你的账户。', '{1} barang daripada peranti ini ditambah ke akaun anda.', 'இந்தச் சாதனத்திலிருந்து {1} பொருட்கள் உங்கள் கணக்கில் சேர்க்கப்பட்டன.'],
  'Added # thing from this device to your account.': ['已把此设备上的 {1} 件物品加入你的账户。', '{1} barang daripada peranti ini ditambah ke akaun anda.', 'இந்தச் சாதனத்திலிருந்து {1} பொருள் உங்கள் கணக்கில் சேர்க்கப்பட்டது.'],

  /* ---- Generic shapes, tried last ---- */
  '{} · {}': ['{1} · {2}', '{1} · {2}', '{1} · {2}'],
  '{}, #': ['{1}，{2}', '{1}, {2}', '{1}, {2}'],
};

const Tr = (() => {
  const IX = { zh: 0, ms: 1, ta: 2 };
  const LOCALE = { en: 'en-SG', zh: 'zh-CN', ms: 'ms-MY', ta: 'ta-IN' };
  /* Month names: "Dec 2027", "10 Dec", "December". */
  const M_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const M_MS = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  const M_MS3 = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
  const M_TA = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'];
  M_EN.forEach((m, i) => {
    const s = m.slice(0, 3), zh = (i + 1) + '月';
    TR[m] = [zh, M_MS[i], M_TA[i]];
    TR[m + ' #'] = ['{1}年' + zh, M_MS[i] + ' {1}', M_TA[i] + ' {1}'];
    TR[s + ' #'] = ['{1}年' + zh, M_MS3[i] + ' {1}', M_TA[i] + ' {1}'];
    TR['# ' + s] = [zh + '{1}日', '{1} ' + M_MS3[i], M_TA[i] + ' {1}'];
  });

  const NUM = '([-−+]?(?:S?\\$)?\\d[\\d,]*(?:\\.\\d+)?)';
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const exact = new Map(), pats = [];
  for (const [k, v] of Object.entries(TR)) {
    if (!/#|\{\}/.test(k)) { exact.set(k.trim(), v); continue; }
    const re = k.split(/(#|\{\})/).map(p => p === '#' ? NUM : p === '{}' ? '(.+?)' : reEsc(p)).join('');
    pats.push({ re: new RegExp('^' + re + '$', 's'), v, w: k.replace(/#|\{\}/g, '').length });
  }
  pats.sort((a, b) => b.w - a.w);   // most specific shapes first

  function look(s, ix, d = 0) {
    if (d > 4) return null;
    const e = exact.get(s); if (e) return e[ix];
    let m = s.match(/^((?:\p{Extended_Pictographic}|[·•→↗✓✔])️?\s*)(.+)$/su);   // one leading emoji or symbol
    if (m) { const r = look(m[2], ix, d + 1); if (r != null) return m[1] + r; }
    m = s.match(/^(.*[\p{L}\p{N}.!?)"'”%…])(\s*[^\p{L}\p{N}.!?)"'”%…]+)$/su);  // trailing emoji, arrow or ↗
    if (m) { const r = look(m[1], ix, d + 1); if (r != null) return r + m[2]; }
    for (const p of pats) {
      const g = s.match(p.re);
      if (g) return p.v[ix].replace(/\{(\d)\}/g, (_, i) => { const x = g[+i] || ''; return look(x.trim(), ix, d + 1) ?? x; });
    }
    // Several lines or sentences: translate each one.
    const parts = s.split(/(\n+|(?<=[.!?。])\s+)/);
    if (parts.length > 1) {
      let hit = false;
      const out = parts.map(p => {
        if (!/\p{L}/u.test(p)) return p;
        let r = look(p, ix, d + 1);
        if (r == null && p.endsWith('.')) { r = look(p.slice(0, -1), ix, d + 1); if (r != null) r += ix === 0 ? '。' : '.'; }
        if (r != null) hit = true;
        return r ?? p;
      });
      if (hit) return out.join('').replace(/([。！？：])\s+(?=\S)/g, '$1');
    }
    return null;
  }

  const lang = () => { try { return Me.data().settings.lang || 'en'; } catch { return 'en'; } };
  const cache = {};
  function tr(s, l = lang()) {
    const ix = IX[l];
    if (ix == null || !s) return s;
    const m = String(s).match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2];
    if (!/\p{L}/u.test(core)) return s;
    const c = cache[l] || (cache[l] = new Map());
    let r = c.get(core);
    if (r === undefined) { r = look(core, ix); c.set(core, r); }
    return r == null ? s : m[1] + r + m[3];
  }

  /* Live page translation. Each text node and attribute remembers its English, so switching language back and forth works. */
  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  const skip = p => !p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName) || p.closest('[data-no-tr]');
  function textNode(n, l) {
    if (skip(n.parentElement)) return;
    const v = n.nodeValue, src = n.__trOut === v ? n.__trSrc : v, out = tr(src, l);
    n.__trSrc = src; n.__trOut = out;
    if (out !== v) n.nodeValue = out;
  }
  function attrs(e, l) {
    if (e.closest('[data-no-tr]')) return;
    for (const a of ATTRS) {
      if (!e.hasAttribute(a)) continue;
      const v = e.getAttribute(a), k = '__tr_' + a, src = e[k] && e[k][1] === v ? e[k][0] : v, out = tr(src, l);
      e[k] = [src, out];
      if (out !== v) e.setAttribute(a, out);
    }
  }
  function walk(root, l) {
    if (root.nodeType === 3) return textNode(root, l);
    if (root.nodeType !== 1) return;
    attrs(root, l); root.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(e => attrs(e, l));
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) textNode(n, l);
  }
  let shown = 'en', title = '';
  function refresh() {
    const l = lang();
    if (l === shown) return;
    shown = l; walk(document.body, l); document.title = tr(title, l);
  }
  const mo = new MutationObserver(ms => {
    const l = lang();
    if (l === 'en') return;
    for (const m of ms) m.type === 'characterData' ? textNode(m.target, l) : m.addedNodes.forEach(n => walk(n, l));
  });
  function start() {
    title = document.title;
    mo.observe(document.body, { subtree: true, childList: true, characterData: true });
    refresh();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  const nativeConfirm = window.confirm.bind(window);
  window.confirm = msg => nativeConfirm(tr(msg));

  return { tr, refresh, locale: () => LOCALE[lang()] || 'en-SG' };
})();
