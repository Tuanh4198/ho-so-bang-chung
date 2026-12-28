/* {au, q}: ghi âm số au (đếm từ 0). {c, k, q}: hội thoại c, tin k. q luôn là chuỗi nguyên văn trong dữ liệu. */
window.QA = [
{
  ask: "Làm 1 mình mà gần một tháng “làm ăn cùng với mày” hả chị?",
  verdict: "Chị nói 1 mình. Rồi cũng chính chị kể gần một tháng làm ăn cùng em.",
  groups: [
    { t: "Chị nói", items: [
      { c: 2, k: 51, q: "ngay từ đầu t đã lên kế hoạch kinh doanh 1 mình, chứ k phải lên kế hoạch cùng ai" },
      { au: 0, q: "Cái ngày bắt đầu chị bảo chị không chung với em Là ngay từ những ngày đầu" },
      { au: 8, q: "kể cả tao không chung vốn với mày, tao không kinh doanh với mày" } ] },
    { t: "Chính miệng chị nói ngược lại", hi: 1, items: [
      { au: 5, q: "từ lúc mày mới kinh doanh, gần một tháng rồi tao làm ăn cùng với mày" },
      { c: 2, k: 53, q: "sau khi thống nhất k kd cùng nữa t vẫn bảo hỗ trợ vc m", n: "Không cùng “nữa”, tức là đã từng cùng." },
      { au: 12, q: "5 triệu làm biển cùng mày", n: "Kinh doanh 1 mình mà làm biển cùng em." },
      { c: 0, k: 43, q: "Nếu k thì 2 ce m chung vào mở to đẹp hẳn luôn", n: "Trong chat, người nhắc chữ “chung” trước là chị." } ] } ],
  care: [
    "Họ sẽ nói là đã rút sau chuyến hàng đầu, khi chưa góp tiền và chưa khai trương. Đừng nói “chị chối là chưa từng làm chung”, vì không có câu nào đúng như vậy.",
    "Buổi giỗ bác Minh không có trong ghi âm hay tin nhắn nào. Cần người có mặt hôm đó xác nhận." ]
},
{
  ask: "Hứa em vào bao nhiêu chị vào bấy nhiêu, thế tiền chị đâu rồi ạ?",
  verdict: "Lúc rủ thì chia đôi. Lúc em bỏ tiền ra rồi thì chị không cần biết.",
  groups: [
    { t: "Chị nói", items: [
      { au: 0, q: "Chị không cần biết em nhập bao nhiêu tiền nhá" },
      { au: 6, q: "Là tao đã bảo tao rút rồi, tao chưa thêm 1 đồng nào" },
      { c: 0, k: 1824, q: "c k có trách nhiệm phải lo cho e cái ấy e nhé" } ] },
    { t: "Chính miệng chị đã hứa", hi: 1, items: [
      { au: 1, q: "Em cứ vào trước đi, em bỏ tiền ra đóng tiền nhà. Xong còn lại em vào hàng bao nhiêu thì chị sẽ vào em tiền bấy nhiêu." },
      { au: 5, q: "nhập hàng là em vào bao nhiêu, chị sẽ vào cùng em bấy nhiêu" },
      { au: 5, q: "còn tiền thuê hàng là sau này chị vào cùng với em, mỗi người một nửa" } ] } ],
  care: [
    "Họ giải thích là rút vì đọc được tin bạn nhắn cho bạn bè, nói họ “muốn làm tất ăn cả”. Bạn cũng đã nhắn xin lỗi ngày 24/03/2025. Nên chuẩn bị câu trả lời cho ý này.",
    "Sau khi rút, họ có cho bạn vay tiền nhập hàng. Đừng nói là họ không giúp gì." ]
},
{
  ask: "Kể công thì là chị em, nhắc đến tiền thì “đéo chị em nữa” hả chị?",
  verdict: "Kể công thì là chị em. Nói đến tiền thì hết chị em.",
  groups: [
    { t: "Lúc kể tình nghĩa", items: [
      { au: 3, q: "Tuấn Anh từ bé đến lớn mày ở với tao, tao coi mày như thế nào" },
      { au: 5, q: "Từ xưa đến giờ tao mày, chị em sống với nhau bao nhiêu năm nay" } ] },
    { t: "Lúc nói đến tiền", hi: 1, items: [
      { au: 0, q: "Kể cả tao chấp nhận mất 40 mấy triệu Tao với mày đéo chị em nữa" },
      { au: 7, q: "Tốt nhất là tao mày không liên quan gì đến nhau nữa" },
      { au: 4, q: "Còn bây giờ tao mày không còn gì hết nữa" } ] } ],
  care: [ "Không có câu nào đúng chữ “không họ hàng”. Khi trích, dùng đúng câu “đéo chị em nữa”." ]
},
{
  ask: "“Hỗ trợ e hết mình” mà hơn 43 tiếng mới trả lời hả chị?",
  verdict: "Từ 18:04 ngày 13/04/2025 đến 13:27 ngày 15/04/2025, em nhắn 6 tin, gọi 2 cuộc.",
  groups: [
    { t: "Chị hứa", items: [
      { c: 0, k: 1290, q: "c vẫn hỗ trợ e hết mình" },
      { c: 0, k: 1294, q: "Kể cả e có cần vốn hay gì c vẫn hỗ trợ" },
      { c: 0, k: 1473, q: "Thế để thứ 2 hoặc thứ 3 đi đc k", n: "Thứ 2 là 14/04. Hôm đó trong chat không có tin nào của chị." } ] },
    { t: "Và em ngồi đợi", hi: 1, line: 1, items: [
      { c: 0, k: 1508, q: "mai đi như nào chị nhỉ" },
      { c: 0, k: 1510, q: "mai cứ 6r e ra nhà chị r đi nhỉ", n: "Gọi thêm 2 cuộc, đều 0 giây." },
      { c: 0, k: 1513, q: "chị ơi" },
      { c: 0, k: 1515, q: "mai đi chị nhé" },
      { c: 0, k: 1518, q: "alo chị" },
      { c: 0, k: 1519, q: "Uh mai đi nhé, mai c cứ cho e vay trc 20tr nhé để nhập tạm" } ] } ],
  care: [
    "Đây là ý yếu nhất: họ có trả lời, có cho vay, và hôm sau vẫn đi lấy hàng cùng. Dùng để nói về thái độ thì được, đừng coi là bằng chứng lừa dối.",
    "Trong lúc đợi, bạn hỏi chuyện đi lấy hàng chứ chưa nhắc chữ “vay”." ]
},
{
  ask: "Chị bảo trừ, em trừ đúng, xong chị chửi em ngu là sao ạ?",
  verdict: "47,06 triệu chị chốt, trừ 7,2 triệu chị bảo trừ, còn 39,86 triệu. Phép tính của chị, em chỉ làm theo.",
  groups: [
    { t: "Sau khi em trừ đúng như vậy, chị nhắn", items: [
      { c: 3, k: 14, q: "đúng là con người suy nghĩ thiển cận, nông cạn, k có đầu óc" },
      { c: 3, k: 14, q: "C k phải là e, e k suy nghĩ thiển cận và ngu như e" },
      { c: 3, k: 14, q: "C k có thời gian đôi co với trẻ con như e e nhé" } ] },
    { t: "Trong khi chính miệng chị bảo", hi: 1, items: [
      { c: 0, k: 1797, q: "Chốt lại là 47060k nhé" },
      { au: 7, q: "Coi như mày trừ đi 7 triệu 2 đi" },
      { au: 13, q: "ok tao chịu mất 2 triệu 2 tiền móc", n: "File này em đã gửi lại cho chị nghe rồi đấy." },
      { au: 15, q: "Xong chốt công nợ ok Và tao không nói thêm bất kỳ một câu chuyện gì ấy mày", n: "“Không nói thêm bất kỳ câu gì”, chị nhé." } ] } ],
  care: [
    "Video mới cho thấy họ chửi lúc 23:17 ngày 1 tháng 2, sau khi bạn nhắn là đã trừ tiền móc, tiền biển. Video không hiện năm.",
    "Vẫn thiếu biên lai chuyển khoản. Chưa có gì trong hồ sơ chứng minh số tiền và ngày bạn trả.",
    "Tên hiện trong video là Nguyễn Hà Vân, còn các chat cũ là Chị Ngân. Biên lai trong chat cũ có người chuyển là NGUYEN THI HA VAN, nên nhiều khả năng là một người. Bạn cần xác nhận.",
    "Ghi âm 16 họ nói tổng nợ 46 triệu và tiền biển chia đôi theo giá thật, nên họ có thể tính lệch đi một chút." ]
},
{
  ask: "“Thui c cho e”, cho nghìn nào vậy chị?",
  verdict: "Tiền chị tự bảo trừ cho phần chị cùng làm, không phải tiền chị cho.",
  groups: [
    { t: "Chị nói", items: [
      { c: 3, k: 14, q: "Thui c cho e, của đi thay người e ạ" } ] },
    { t: "Chính miệng chị nói đó là phần của chị", hi: 1, items: [
      { au: 12, q: "5 triệu làm biển cùng mày" },
      { au: 7, q: "lúc ấy tao vẫn chung ý định với mày làm miệng quảng cáo 10 triệu, mày trừ luôn tao 5 triệu cái", n: "Máy chép “miệng”, có thể là “biển”." },
      { au: 15, q: "Tiền làm biển bao nhiêu mày chia đôi tao cái" } ] } ],
  care: [
    "Riêng 2,2 triệu tiền móc thì họ có nói cho: “Móc thích tao cho vợ chồng mày luôn” (ghi âm 8). Nên chỉ hỏi về tiền biển.",
    "Tin nhắn không nói rõ “cho” là cho khoản nào, đây là cách hiểu theo mạch chuyện." ]
},
{
  ask: "Kể “phải vay m 15tr” xong lại bảo có vay gì đâu, chị đọc lại tin mình chưa ạ?",
  verdict: "Hai câu này nằm trong cùng một tin nhắn.",
  groups: [
    { t: "Chị nói", items: [ { c: 2, k: 53, q: "T có vay, có mượn hay có xin của m đâu" } ] },
    { t: "Chính chị viết, vài dòng phía trên", hi: 1, items: [
      { c: 2, k: 53, q: "đầu vụ t k có tiền t còn phải vay m 15tr để nhập hàng" },
      { c: 0, k: 267, q: "Cho c vay tạm 15tr" },
      { c: 0, k: 271, q: "Ok e c nhận đc rùi" } ] } ],
  care: [ "Chỉ dùng để chỉ ra họ nói ngược. Hồ sơ không cho biết khoản 15 triệu đã trả hay chưa, nên đừng nói họ quỵt." ]
},
{
  ask: "Rút có một lần mà lý do mấy phiên bản thế chị?",
  verdict: "Lúc thì không để bụng, lúc thì khác quan điểm, lúc thì tại tin nhắn của em.",
  groups: [
    { t: "Lúc đầu chị nói", items: [
      { c: 0, k: 825, q: "Thui ksao e ah, c cũng k nghĩ gì đâu", n: "Ngay sau khi em xin lỗi vụ nhắn tin cho bạn." },
      { c: 0, k: 1296, q: "Chủ yếu là quan điểm k đồng nhất" } ] },
    { t: "Lúc cãi nhau chị lại nói", hi: 1, items: [
      { au: 1, q: "Nhưng vì cái câu nói mày thật sự tao quá thiết vọng luôn đi nhắn tin cho bạn", n: "Máy chép “thiết vọng”, có thể là “thất vọng”." },
      { au: 6, q: "Nhưng vì câu nói của mày Tao bảo là chị em mình không có tiếng nói chung" } ] } ],
  care: [ "Họ có thể nói các lý do này cộng lại, không loại trừ nhau. Điểm mạnh nhất là câu “c cũng k nghĩ gì đâu” ngày 24/03/2025." ]
},
{
  ask: "“Chưa hề biết lai lỗ” mà đã chê doanh số từ trước rồi hả chị?",
  verdict: "Chê doanh số ngày 26/03/2025, chín ngày sau mới nhắn chuyện không làm cùng.",
  groups: [
    { t: "Chị nói", items: [
      { au: 6, q: "Tao chưa hề biết lai lỗ bao nhiêu" },
      { c: 2, k: 51, q: "đây chưa gì, chưa biết lãi lỗ, t cũng chưa vào tiền" } ] },
    { t: "Trước đó chính chị nhắn", hi: 1, items: [
      { c: 0, k: 883, q: "c thấy doanh số của m ntn là chưa đc ok" },
      { c: 0, k: 892, q: "Như tháng vừa rùi là gần như doanh số là toàn khách nhà c sang ấy" } ] } ],
  care: [ "Họ có thể cãi rằng doanh số khác lãi lỗ. Nên hỏi: đã theo dõi doanh số cả tháng thì sao gọi là “chưa gì”?" ]
},
{
  ask: "“Chưa thêm 1 đồng nào”, thế 2 triệu 2 tiền móc là ai nhập hả chị?",
  verdict: "Không bỏ đồng nào, nhưng lúc tính nợ thì có tên chị.",
  groups: [
    { t: "Chị nói", items: [ { au: 6, q: "tao chưa thêm 1 đồng nào" } ] },
    { t: "Chính miệng chị nói ngược lại", hi: 1, items: [
      { au: 7, q: "cái chỗ móc 2 triệu 2 tao nhập" },
      { au: 13, q: "còn tiền móc ấy 2 triệu 2 là tao nhập" } ] } ],
  care: [ "Họ có thể cãi là đang nói tiền vốn nhập hàng. Ý này chỉ ở mức vừa." ]
},
{
  ask: "“Không hề có tao”, thế ai nhắn “c mở cửa hàng mới” vậy chị?",
  verdict: "Lúc vui là cửa hàng của chị, lúc có chuyện là của mỗi mình em.",
  groups: [
    { t: "Chị nói", items: [
      { au: 1, q: "Mà ngay từ đầu ý định của mày không hề có tao, không hề có tao luôn" } ] },
    { t: "Chính chị đã nhắn", hi: 1, items: [
      { c: 0, k: 827, q: "Vì thật ra c mở cửa hàng mới với tâm lý là muốn đẩy thêm doanh số" },
      { c: 0, k: 43, q: "Nếu k thì 2 ce m chung vào mở to đẹp hẳn luôn" } ] } ],
  care: [ "Bạn từng nhắn “ban đầu đúng là em nói như vậy” về việc mở riêng và chia 10%. Họ có thể đưa câu đó ra, nên nhấn vào giai đoạn sau khi hai bên đã đồng ý làm chung." ]
}];
/* thứ tự: chắc nhất lên trước */
window.QA = [2, 0, 6, 4, 7, 8, 1, 5, 10, 9, 3].map(i => window.QA[i]);
/* câu mở đầu: đưa cột “đéo chị em nữa” lên trước */
window.QA[0].groups.reverse();
