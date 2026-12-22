// Module xa-hoi-luot — chờ lượt, xếp hàng, luật chơi (Bé Gấu Lời Hay)
// Bản thử nghiệm; chưa chuyên gia duyệt. Không thu thập dữ liệu cá nhân.

export const LESSONS = [
  {
    id: 'kn-luot-l1',
    moduleId: 'xa-hoi-luot',
    gradeBand: 'mam-3-6',
    title: 'Chờ lượt cầu trượt',
    objective: 'Chờ đến lượt, không đẩy.',
    teacherPrompt:
      'Cô và Bé Gấu đóng vai xếp hàng cầu trượt: đếm “một, hai, ba” rồi trượt. Khen khi Bé Gấu đứng yên chờ; nếu muốn chen, nhắc nhẹ “mình chờ lượt nhé” và chỉ tay vị trí hàng.',
    parentNote:
      '5–10 phút: cùng con xếp ba đồ chơi thành hàng, lần lượt “trượt” từng cái; ba mẹ làm mẫu chờ. Khi con sốt ruột, hít thở chậm cùng con rồi nói “chờ một chút”. Trò chơi bổ trợ luyện tập cùng gia đình, không thay thế sự đồng hành của người lớn và không thu thập thông tin cá nhân.',
    situations: [
      {
        id: 'kn-luot-l1-s1',
        context: 'Xếp hàng cầu trượt',
        prompt:
          'Bé Gấu và bạn đang xếp hàng chờ cầu trượt. Bạn muốn chui lên trước. Cô đang đứng cạnh. Bé Gấu làm gì?',
        safeText: 'Đứng yên sau bạn, chờ đến lượt; giơ tay báo cô nếu bạn chen.',
        safeFeedback: 'Giỏi lắm! Bé Gấu chờ lượt và nhờ cô khi cần.',
        unsafeChoices: [
          {
            text: 'Đẩy bạn lên trước cho nhanh.',
            feedback: 'Không đẩy bạn. Mình đứng sau và chờ lượt, hoặc nhờ cô giúp.',
          },
          {
            text: 'Leo luôn lên cầu trượt không xin phép.',
            feedback: 'Chưa đến lượt thì chưa leo. Chờ cô hoặc bạn trước trượt xong.',
          },
        ],
      },
      {
        id: 'kn-luot-l1-s2',
        context: 'Bạn nhảy lên trước',
        prompt:
          'Bé Gấu đang đứng đầu hàng. Một bạn nhảy lên cầu trượt trước. Cô đang nhìn sân chơi. Bé Gấu làm gì?',
        safeText: 'Hít thở một lần, giơ tay gọi cô; không đẩy bạn.',
        safeFeedback: 'Hay quá! Bé Gấu bình tĩnh và nhờ cô xếp lại lượt.',
        unsafeChoices: [
          {
            text: 'Kéo bạn xuống và leo lên luôn.',
            feedback: 'Không kéo hay đẩy. Gọi cô để mọi người chờ đúng lượt.',
          },
          {
            text: 'La to “đến lượt mình” với bạn.',
            feedback: 'Mình có thể nói nhỏ với cô. Cô sẽ giúp hai bạn chờ lượt.',
          },
        ],
      },
      {
        id: 'kn-luot-l1-s3',
        context: 'Hàng dài sau giờ ra chơi',
        prompt:
          'Sau giờ ra chơi, nhiều bạn xếp hàng cầu trượt. Bé Gấu đứng cuối hàng. Ba mẹ đón ở cổng. Bé Gấu làm gì?',
        safeText: 'Đứng trong hàng, chờ lần lượt; nếu sốt ruột thì nắm tay ba mẹ và hít thở chậm.',
        safeFeedback: 'Tốt lắm! Chờ lượt dù hàng dài — Bé Gấu làm được.',
        unsafeChoices: [
          {
            text: 'Chen lên giữa hàng vì muốn chơi nhanh.',
            feedback: 'Không chen giữa. Mình đứng cuối và chờ, hoặc nhờ cô hướng dẫn.',
          },
          {
            text: 'Bỏ hàng đi chơi chỗ khác mà không báo ba mẹ.',
            feedback: 'Nếu không chơi nữa, nói với ba mẹ hoặc cô trước khi đi.',
          },
        ],
      },
      {
        id: 'kn-luot-l1-s4',
        context: 'Bạn rủ “lên nhanh một lần”',
        prompt:
          'Bạn thì thầm với Bé Gấu: “Mình leo lên trước một lần thôi, không ai thấy.” Cô ở xa một chút. Bé Gấu làm gì?',
        safeText: 'Lắc đầu nhẹ, đứng chờ lượt; nếu bạn cứ rủ thì gọi cô đến.',
        safeFeedback: 'Đúng rồi! Bé Gấu giữ lượt và nhờ người lớn khi khó.',
        unsafeChoices: [
          {
            text: 'Leo lên cùng bạn cho vui.',
            feedback: 'Chơi vui vẫn cần chờ lượt. Mình có thể chơi khi đến lượt mình.',
          },
          {
            text: 'Đứng im không nói gì nhưng leo lên sau bạn.',
            feedback: 'Đến lượt mới leo. Nếu bạn chen, báo cô giúp nhé.',
          },
        ],
      },
      {
        id: 'kn-luot-l1-s5',
        context: 'Vừa trượt xong, bạn muốn lên ngay',
        prompt:
          'Bé Gấu vừa trượt xong và đang đi xuống. Bạn đứng dưới muốn leo lên ngay. Cô đang giúp bạn khác. Bé Gấu làm gì?',
        safeText: 'Đi hết cầu trượt, nhường chỗ; đứng sang một bên chờ bạn lên đúng lượt.',
        safeFeedback: 'Giỏi! Bé Gấu xuống an toàn và để bạn chờ lượt kế tiếp.',
        unsafeChoices: [
          {
            text: 'Ở lại trên cầu trượt chặn bạn leo.',
            feedback: 'Xuống hết rồi nhường chỗ. Ai cũng cần lượt của mình.',
          },
          {
            text: 'Chạy lên đầu hàng trượt lại ngay.',
            feedback: 'Xong một lượt thì về cuối hàng chờ, hoặc hỏi cô có được chơi tiếp không.',
          },
        ],
      },
    ],
  },
  {
    id: 'kn-luot-l2',
    moduleId: 'xa-hoi-luot',
    gradeBand: 'mam-3-6',
    title: 'Xếp hàng ra về',
    objective: 'Xếp hàng theo cô.',
    teacherPrompt:
      'Cô hát một câu ngắn “Một hàng thôi nào”. Bé Gấu và ba mẹ tập đi theo hàng trong nhà: ai đứng trước thì đi trước, không chen.',
    parentNote:
      '5–10 phút: sau bữa ăn, cả nhà xếp hàng rửa tay hoặc mang bát — con đứng sau ba mẹ. Cùng làm dịu: nếu con sốt ruột nhảy nhót, ba mẹ đứng yên làm mẫu và nói “mình đi cùng hàng nhé”. Trò chơi bổ trợ luyện tập cùng gia đình, không thu thập thông tin riêng.',
    situations: [
      {
        id: 'kn-luot-l2-s1',
        context: 'Cô gọi xếp hàng ra sân',
        prompt:
          'Cô vừa gọi: “Các con xếp một hàng ra sân.” Bé Gấu đang chơi gần cửa. Ba mẹ đón ở cổng trường sau đó. Bé Gấu làm gì?',
        safeText: 'Đi đến chỗ cô chỉ, đứng sau bạn; không chen lên trước.',
        safeFeedback: 'Tuyệt! Bé Gấu nghe cô và xếp đúng hàng.',
        unsafeChoices: [
          {
            text: 'Chạy ra trước tất cả vì muốn gặp ba mẹ sớm.',
            feedback: 'Ra sân vẫn theo hàng cô. Ba mẹ sẽ đón khi đến lượt mình.',
          },
          {
            text: 'Đứng giữa lớp không vào hàng.',
            feedback: 'Mình tìm bạn đứng trước và xếp vào hàng, hoặc hỏi cô chỗ đứng.',
          },
        ],
      },
      {
        id: 'kn-luot-l2-s2',
        context: 'Xếp hàng vào lớp sau giờ ngủ trưa',
        prompt:
          'Sau giờ ngủ trưa, cả lớp xếp hàng vào lớp. Bé Gấu muốn đứng cạnh bạn thân ở đầu hàng. Cô đang dẫn hàng. Bé Gấu làm gì?',
        safeText: 'Đứng đúng số thứ tự cô gọi tên; vẫy tay chào bạn từ xa.',
        safeFeedback: 'Hay lắm! Xếp theo cô giúp cả lớp vào lớp gọn.',
        unsafeChoices: [
          {
            text: 'Chen lên đầu hàng để đứng cạnh bạn.',
            feedback: 'Không chen. Mình đứng đúng chỗ cô xếp; chơi với bạn sau giờ học.',
          },
          {
            text: 'Kéo bạn xuống chỗ mình muốn đứng.',
            feedback: 'Không kéo bạn. Hỏi cô nếu muốn đổi chỗ cho hợp lý.',
          },
        ],
      },
      {
        id: 'kn-luot-l2-s3',
        context: 'Xếp hàng rửa tay',
        prompt:
          'Trước ăn trưa, các bạn xếp hàng rửa tay. Bé Gấu đói và muốn rửa trước. Cô đứng cạnh bồn rửa. Bé Gấu làm gì?',
        safeText: 'Đứng sau bạn trong hàng, chờ đến lượt rồi rửa tay cùng cô hướng dẫn.',
        safeFeedback: 'Đúng rồi! Chờ lượt rửa tay — cả lớp cùng sạch.',
        unsafeChoices: [
          {
            text: 'Chen lên bồn rửa khi bạn đang rửa.',
            feedback: 'Chờ bạn xong. Một người một lượt tại bồn rửa.',
          },
          {
            text: 'Bỏ hàng, chạy ra bàn ăn trước.',
            feedback: 'Rửa tay xong rồi mới ra bàn. Nhờ cô nếu cần đi cùng.',
          },
        ],
      },
      {
        id: 'kn-luot-l2-s4',
        context: 'Hàng ra về tan học',
        prompt:
          'Tan học, cô xếp hàng ra cổng. Bé Gấu thấy ba mẹ vẫy tay ở xa và muốn chạy thẳng tới. Cô đang dắt hàng. Bé Gấu làm gì?',
        safeText: 'Đi trong hàng đến cổng; khi cô cho phép mới chạy về ba mẹ.',
        safeFeedback: 'Giỏi! Bé Gấu an toàn vì đi theo hàng cô.',
        unsafeChoices: [
          {
            text: 'Tuột khỏi hàng chạy qua sân.',
            feedback: 'Ở trong hàng đến cổng. Ba mẹ đợi thêm chút — an toàn hơn.',
          },
          {
            text: 'Kéo bạn chạy cùng ra ngoài hàng.',
            feedback: 'Không kéo bạn rời hàng. Cùng đi với cô đến cổng.',
          },
        ],
      },
      {
        id: 'kn-luot-l2-s5',
        context: 'Quên mình đứng ở đâu',
        prompt:
          'Cô đang gọi tên từng bạn xếp hàng. Bé Gấu quên mình đứng sau ai. Cô bận giúp bạn nhỏ. Bé Gấu làm gì?',
        safeText: 'Giơ tay gọi cô: “Con xếp chỗ nào ạ?” và đứng yên chờ cô chỉ.',
        safeFeedback: 'Tốt! Hỏi cô — Bé Gấu không cần tự chen.',
        unsafeChoices: [
          {
            text: 'Tự ý chen vào chỗ trống bất kỳ.',
            feedback: 'Chưa chắc đúng chỗ. Chờ cô gọi tên hoặc chỉ vị trí.',
          },
          {
            text: 'Đứng ngoài sân không vào hàng vì ngại.',
            feedback: 'Cô luôn giúp con vào hàng. Giơ tay gọi cô nhé.',
          },
        ],
      },
    ],
  },
  {
    id: 'kn-luot-l3',
    moduleId: 'xa-hoi-luot',
    gradeBand: 'mam-3-6',
    title: 'Luật trò chơi bàn',
    objective: 'Chơi đúng luật, không gian lận.',
    teacherPrompt:
      'Cô và Bé Gấu chơi một trò chơi đơn giản như lắc xúc xắc hoặc rút thăm. Cô nói rõ luật một lần và khen khi Bé Gấu chơi đúng dù thua.',
    parentNote:
      '5–10 phút: chơi cùng con một trò chơi bàn như oẳn tù tì hay rút thăm ai dọn. Khi thua thì hít thở chậm cùng con: “Mình chơi tiếp ván sau nhé.” Trò chơi bổ trợ luyện tập cùng gia đình, không thu thập thông tin cá nhân.',
    situations: [
      {
        id: 'kn-luot-l3-s1',
        context: 'Chơi cờ cùng bạn',
        prompt:
          'Bé Gấu và bạn chơi cờ trên bàn. Bé Gấu thua và muốn nhích quân thêm một ô. Cô ngồi gần. Bé Gấu làm gì?',
        safeText: 'Để quân đúng chỗ; nói với bạn “mình chơi tiếp” hoặc nhờ cô giúp.',
        safeFeedback: 'Hay! Chơi đúng luật giúp hai bạn vui lâu hơn.',
        unsafeChoices: [
          {
            text: 'Nhích quân khi bạn không nhìn.',
            feedback: 'Quân đứng yên theo luật. Thua ván này, chơi ván sau nhé.',
          },
          {
            text: 'Lật bàn vì không thích thua.',
            feedback: 'Khi khó chịu, hít thở và gọi cô. Không làm hỏng đồ chơi.',
          },
        ],
      },
      {
        id: 'kn-luot-l3-s2',
        context: 'Lắc xúc xắc trong trò chơi',
        prompt:
          'Cả nhóm chơi trò lắc xúc xắc. Bé Gấu lắc ra số thấp. Bạn khoe số cao. Cô đang xem. Bé Gấu làm gì?',
        safeText: 'Báo đúng số mình lắc; chờ lượt kế tiếp theo luật.',
        safeFeedback: 'Giỏi! Bé Gấu trung thực — đó là chơi đúng luật.',
        unsafeChoices: [
          {
            text: 'Nói với cô là mình lắc số cao hơn.',
            feedback: 'Mình nói đúng số đã lắc. Trò chơi vui khi mọi người cùng đúng luật.',
          },
          {
            text: 'Giấu xúc xắc và lắc lại lén.',
            feedback: 'Một lượt một lần lắc. Nếu nhầm, hỏi cô luật chơi.',
          },
        ],
      },
      {
        id: 'kn-luot-l3-s3',
        context: 'Rút thăm ai đi trước',
        prompt:
          'Hai bạn rút thăm ai đi trước trong trò chơi. Thăm của Bé Gấu ghi “sau”. Bạn muốn đổi thăm. Cô ở bên cạnh. Bé Gấu làm gì?',
        safeText: 'Giữ thăm của mình, chơi theo kết quả; nếu bạn muốn đổi thì hỏi cô.',
        safeFeedback: 'Đúng rồi! Giữ thăm và chơi lượt — công bằng cho cả hai.',
        unsafeChoices: [
          {
            text: 'Giấu thăm và lấy thăm của bạn.',
            feedback: 'Mỗi người một thăm. Nếu chưa rõ, nhờ cô bốc lại.',
          },
          {
            text: 'Vứt thăm và bảo “mình đi trước”.',
            feedback: 'Theo thăm hoặc luật cô đặt. Khi bực, nói với cô.',
          },
        ],
      },
      {
        id: 'kn-luot-l3-s4',
        context: 'Trò chơi “ai nhanh tay”',
        prompt:
          'Cô hướng dẫn: ai chạm vào thẻ đúng hình thì được điểm. Bé Gấu chạm trước nhưng hình sai. Bạn bảo “mình đúng mà”. Cô đang tính điểm. Bé Gấu làm gì?',
        safeText: 'Nhận là mình chạm sai; để cô tính điểm cho bạn đúng hình.',
        safeFeedback: 'Tuyệt! Bé Gấu chơi công bằng — bạn tin mình hơn.',
        unsafeChoices: [
          {
            text: 'Tranh cãi to rằng mình đúng.',
            feedback: 'Mình có thể nói nhỏ với cô. Cô sẽ xem lại luật.',
          },
          {
            text: 'Giật thẻ của bạn khi cô không nhìn.',
            feedback: 'Không giật thẻ. Chờ lượt sau và nghe cô đọc hình.',
          },
        ],
      },
      {
        id: 'kn-luot-l3-s5',
        context: 'Ba mẹ chơi trò chơi ở nhà',
        prompt:
          'Tối nay ba mẹ chơi trò đổi lượt với Bé Gấu. Bé Gấu thua và muốn thêm một lượt không báo. Ba mẹ đang giải thích luật. Bé Gấu làm gì?',
        safeText: 'Nghe ba mẹ nhắc luật, chờ đến lượt mình; nói “con chơi tiếp” khi đến lượt.',
        safeFeedback: 'Giỏi lắm! Ở nhà cũng chơi đúng luật như ở lớp.',
        unsafeChoices: [
          {
            text: 'Tự ý lấy thêm lượt vì “mình là bé”.',
            feedback: 'Mọi người cùng một luật. Ba mẹ sẽ cho lượt khi đến lượt con.',
          },
          {
            text: 'Bỏ trò chơi và không nói gì.',
            feedback: 'Nếu buồn, nói với ba mẹ. Mình có thể nghỉ chút rồi chơi tiếp.',
          },
        ],
      },
    ],
  },
  {
    id: 'kn-luot-l4',
    moduleId: 'xa-hoi-luot',
    gradeBand: 'mam-3-6',
    title: 'Ai chơi trước?',
    objective: 'Oẳn tù tì hoặc bốc thăm thay vì cãi.',
    teacherPrompt:
      'Dạy câu: “Mình oẳn tù tì nhé!” hoặc “Cô bốc thăm giúp.” Cô làm mẫu một lần; khen khi Bé Gấu chấp nhận kết quả.',
    parentNote:
      '5–10 phút: hai anh em hoặc ba mẹ và con chọn ai dọn bàn bằng oẳn tù tì ba lần. Nếu thua, ba mẹ ôm vai, thở chậm cùng con. Trò chơi bổ trợ luyện tập cùng gia đình, không thu thập thông tin riêng.',
    situations: [
      {
        id: 'kn-luot-l4-s1',
        context: 'Một xe đạp, hai bạn',
        prompt:
          'Bé Gấu và bạn cùng muốn đi chung một chiếc xe đạp. Hai bạn cãi “mình trước”. Cô đang ở sân chơi. Bé Gấu làm gì?',
        safeText: 'Đề nghị: “Mình oẳn tù tì nhé!” hoặc nhờ cô bốc thăm ai trước.',
        safeFeedback: 'Hay quá! Oẳn tù tì hoặc thăm — không cần cãi lâu.',
        unsafeChoices: [
          {
            text: 'Trèo lên xe trước khi bạn kịp cầm.',
            feedback: 'Chưa ai thống nhất. Hỏi cô hoặc oẳn tù tì trước.',
          },
          {
            text: 'Giật xe về phía mình.',
            feedback: 'Không giật. Nhờ người lớn giúp chọn ai đi trước.',
          },
        ],
      },
      {
        id: 'kn-luot-l4-s2',
        context: 'Cùng muốn ghế đẹp',
        prompt:
          'Trong lớp chỉ còn một ghế đẹp cạnh cửa sổ. Bé Gấu và bạn cùng kéo ghế. Cô vừa quay lại. Bé Gấu làm gì?',
        safeText: 'Buông ghế, đề nghị oẳn tù tì; thua thì chọn ghế khác hoặc nhờ cô xếp chỗ.',
        safeFeedback: 'Tốt! Bé Gấu dùng oẳn tù tì thay vì kéo ghế.',
        unsafeChoices: [
          {
            text: 'Ngồi luôn và bảo “mình thấy trước”.',
            feedback: 'Hai bạn cùng muốn thì oẳn tù tì hoặc hỏi cô xếp chỗ.',
          },
          {
            text: 'Đẩy ghế sang chỗ khác để bạn không ngồi được.',
            feedback: 'Không đẩy ghế. Cô sẽ giúp hai bạn có chỗ ngồi.',
          },
        ],
      },
      {
        id: 'kn-luot-l4-s3',
        context: 'Ai lên cầu trượt trước',
        prompt:
          'Chỉ còn một lượt nữa trước giờ vào lớp. Bé Gấu và bạn đều muốn trượt. Cô đang thổi còi. Bé Gấu làm gì?',
        safeText: 'Nói: “Một ván oẳn tù tì!” Ai thua nhường hoặc cùng nhờ cô quyết.',
        safeFeedback: 'Giỏi! Nhanh gọn bằng oẳn tù tì — cả lớp kịp vào.',
        unsafeChoices: [
          {
            text: 'La to “mình trước” và leo lên.',
            feedback: 'Chưa thống nhất thì chưa leo. Oẳn tù tì hoặc hỏi cô.',
          },
          {
            text: 'Khóc to để cô cho mình trước.',
            feedback: 'Buồn thì nói với cô. Cô có thể bốc thăm công bằng.',
          },
        ],
      },
      {
        id: 'kn-luot-l4-s4',
        context: 'Chơi búp bê ở góc lớp',
        prompt:
          'Bé Gấu và bạn cùng cầm một búp bê. Bạn bảo: “Nhà mình mua trước nên mình chơi trước.” Cô đang dọn góc chơi. Bé Gấu làm gì?',
        safeText: 'Nói: “Mình bốc thăm nhé!” hoặc nhờ cô chia lượt: bạn chơi trước, mình sau.',
        safeFeedback: 'Đúng rồi! Thăm hoặc chia lượt — hai bạn đều được chơi.',
        unsafeChoices: [
          {
            text: 'Giật búp bê về và không cho bạn cầm.',
            feedback: 'Không giật đồ chung. Nhờ cô chia thời gian chơi.',
          },
          {
            text: 'Bỏ đi và nói “không chơi nữa” mà không báo cô.',
            feedback: 'Nếu không chơi, nói với cô. Cô giúp hai bạn thỏa thuận.',
          },
        ],
      },
      {
        id: 'kn-luot-l4-s5',
        context: 'Ai chọn phim xem cùng ba mẹ',
        prompt:
          'Tối nay ba mẹ cho xem một phim ngắn. Bé Gấu và anh chị cùng muốn phim khác nhau. Ba mẹ bảo hai con tự thỏa thuận. Bé Gấu làm gì?',
        safeText: 'Đề nghị oẳn tù tì hoặc nhờ ba mẹ bốc thăm; thua thì chọn phim lần sau.',
        safeFeedback: 'Tuyệt! Bé Gấu biết cách chọn mà không cãi kéo dài.',
        unsafeChoices: [
          {
            text: 'Cãi to đến khi ba mẹ buộc chọn phim mình.',
            feedback: 'Mình có thể oẳn tù tì với anh chị. Ba mẹ giúp nếu cần.',
          },
          {
            text: 'Tắt ti vi khi không được chọn phim mình.',
            feedback: 'Không tắt đồ của cả nhà. Nói cảm xúc với ba mẹ và thử bốc thăm.',
          },
        ],
      },
    ],
  },
];
