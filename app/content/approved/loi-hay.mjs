// Module loi-hay — Lời hay & nhờ giúp (Bé Gấu Kỹ Năng)
// Thử nghiệm nội dung mầm non 3–6. Chưa chuyên gia / GV duyệt. Không thu PII.
// Tone: nhẹ, không xấu hổ; người lớn hướng dẫn. Không ép quỳ hay khóc khi xin lỗi.

export const LESSONS = [
  {
    id: 'kn-loi-l1',
    moduleId: 'loi-hay',
    gradeBand: 'mam-3-6',
    title: 'Cảm ơn bạn',
    objective:
      'Nói “cảm ơn” khi bạn hoặc người lớn giúp mình; giọng nhẹ, nhìn người giúp.',
    teacherPrompt:
      'Chơi “giúp nhau”: một bạn đưa đồ, một bạn nói cảm ơn. Cô làm mẫu cùng Bé Gấu trước lớp.',
    parentNote:
      'Khen khi con tự nói cảm ơn. Ba mẹ cũng nói cảm ơn con khi con giúp việc nhỏ — con học qua bắt chước.',
    situations: [
      {
        id: 'kn-loi-l1-s1',
        context: 'Bạn giúp lấy bút',
        prompt:
          'Bé Gấu làm rơi bút. Bạn Lan cúi xuống đưa lại. Cô giáo đang trông lớp. Bé Gấu làm gì?',
        safeText: 'Nhìn bạn Lan, nói: “Cảm ơn bạn!”',
        safeFeedback: 'Hay lắm! Bé Gấu biết cảm ơn khi được giúp.',
        unsafeChoices: [
          {
            text: 'Cầm bút luôn, quay đi chơi tiếp.',
            feedback: 'Bạn đã giúp mình. Hãy nói “cảm ơn bạn” nhé.',
          },
          {
            text: 'Im lặng, không nói gì.',
            feedback: 'Lời cảm ơn giúp bạn vui. Nói nhẹ một câu thôi.',
          },
        ],
      },
      {
        id: 'kn-loi-l1-s2',
        context: 'Cô giúp cài áo',
        prompt:
          'Sau giờ chơi ngoài, nút áo Bé Gấu tuột. Cô giáo cài giúp. Bé Gấu làm gì?',
        safeText: 'Nhìn cô, nói: “Con cảm ơn cô!”',
        safeFeedback: 'Giỏi! Bé Gấu cảm ơn cô bằng lời hay.',
        unsafeChoices: [
          {
            text: 'Chạy đi ngay, không nói.',
            feedback: 'Cô vừa giúp con. Dừng một chút, cảm ơn cô nhé.',
          },
          {
            text: 'Gật đầu thôi, không mở miệng.',
            feedback: 'Cô thích nghe lời cảm ơn. Con thử nói to một chút.',
          },
        ],
      },
      {
        id: 'kn-loi-l1-s3',
        context: 'Mẹ mang nước',
        prompt:
          'Bé Gấu chơi xếp hình, khát nước. Mẹ Gấu mang cốc nước tới. Bé Gấu làm gì?',
        safeText: 'Nhận cốc, nói: “Con cảm ơn mẹ!”',
        safeFeedback: 'Tốt! Bé Gấu cảm ơn mẹ khi mẹ chăm sóc.',
        unsafeChoices: [
          {
            text: 'Uống luôn, không nói.',
            feedback: 'Mẹ mang nước cho con. Con cảm ơn mẹ một câu nhé.',
          },
          {
            text: 'Đòi thêm đồ uống khác, không cảm ơn.',
            feedback: 'Trước hết cảm ơn mẹ đã mang nước. Rồi hỏi mẹ nhẹ nhàng.',
          },
        ],
      },
      {
        id: 'kn-loi-l1-s4',
        context: 'Bạn chia bánh',
        prompt:
          'Giờ ăn phụ, bạn Minh chia nửa miếng bánh cho Bé Gấu. Cô đang ngồi cùng bàn. Bé Gấu làm gì?',
        safeText: 'Nhận bánh, nói: “Cảm ơn bạn Minh!”',
        safeFeedback: 'Đúng rồi! Lời cảm ơn làm bạn vui hơn.',
        unsafeChoices: [
          {
            text: 'Cầm bánh, không nhìn bạn.',
            feedback: 'Bạn chia cho mình. Hãy cảm ơn bạn Minh nhé.',
          },
          {
            text: 'Nói: “Ít quá!” và không cảm ơn.',
            feedback: 'Muốn thêm thì nói lịch sự. Trước tiên cảm ơn bạn đã chia.',
          },
        ],
      },
      {
        id: 'kn-loi-l1-s5',
        context: 'Bà giúp mang giày',
        prompt:
          'Sắp ra sân chơi, Bé Gấu mang một chiếc giày. Bà mang chiếc còn lại tới. Bé Gấu làm gì?',
        safeText: 'Nhận giày, nói: “Con cảm ơn bà!”',
        safeFeedback: 'Hay! Bé Gấu biết cảm ơn bà.',
        unsafeChoices: [
          {
            text: 'Giật giày, tự mang luôn.',
            feedback: 'Bà đã mang giúp. Con cảm ơn bà rồi mới mang nhé.',
          },
          {
            text: 'Than bà mang chậm.',
            feedback: 'Bà giúp con. Lời cảm ơn hay hơn là than.',
          },
        ],
      },
    ],
  },

  {
    id: 'kn-loi-l2',
    moduleId: 'loi-hay',
    gradeBand: 'mam-3-6',
    title: 'Xin phép lấy đồ',
    objective:
      'Xin phép người lớn trước khi lấy đồ của người khác hoặc đồ trên cao; chờ đồng ý rồi mới lấy.',
    teacherPrompt:
      'Đặt đồ chơi “của cô” trên kệ. Luyện câu: “Con xin phép lấy … được không ạ?” Chỉ khen khi con chờ cô gật.',
    parentNote:
      'Ở nhà, gắn nhãn “của ba mẹ” cho một vài đồ. Con xin phép là được — không cần nói dài.',
    situations: [
      {
        id: 'kn-loi-l2-s1',
        context: 'Lấy đồ chơi trên kệ',
        prompt:
          'Bé Gấu muốn chơi gấu bông trên kệ cao. Mẹ Gấu đang ngồi gần. Bé Gấu làm gì?',
        safeText: 'Hỏi Mẹ Gấu: “Con xin phép lấy gấu được không ạ?”',
        safeFeedback: 'Tốt! Bé Gấu xin phép trước khi lấy.',
        unsafeChoices: [
          {
            text: 'Trèo ghế, tự lấy gấu.',
            feedback: 'Kệ cao cần mẹ giúp. Xin phép mẹ trước nhé.',
          },
          {
            text: 'Lấy luôn, không hỏi.',
            feedback: 'Đồ trên cao phải nhờ người lớn. Hỏi mẹ trước.',
          },
        ],
      },
      {
        id: 'kn-loi-l2-s2',
        context: 'Lấy bút của bạn',
        prompt:
          'Bé Gấu muốn tô màu, thấy hộp bút của bạn Hoa trên bàn. Bạn Hoa đang chơi xa. Cô giáo ở gần. Bé Gấu làm gì?',
        safeText: 'Hỏi cô hoặc đợi bạn, xin phép: “Mình mượn bút được không?”',
        safeFeedback: 'Hay! Bé Gấu xin phép trước khi mượn đồ bạn.',
        unsafeChoices: [
          {
            text: 'Mở hộp, lấy bút luôn.',
            feedback: 'Đó là đồ của bạn. Xin phép bạn hoặc nhờ cô nhé.',
          },
          {
            text: 'Giấu hộp bút vào túi mình.',
            feedback: 'Không lấy đồ bạn. Hỏi mượn lịch sự.',
          },
        ],
      },
      {
        id: 'kn-loi-l2-s3',
        context: 'Lấy bánh trong hộp',
        prompt:
          'Trên bàn có hộp bánh. Bố Gấu vừa đi ra cửa, chưa mở hộp. Bé Gấu đói. Bé Gấu làm gì?',
        safeText: 'Chờ bố về hoặc gọi bố: “Con xin phép ăn bánh được không ạ?”',
        safeFeedback: 'Đúng rồi! Bé Gấu xin phép trước khi lấy bánh.',
        unsafeChoices: [
          {
            text: 'Mở hộp, lấy bánh ăn luôn.',
            feedback: 'Đồ ăn cần bố mẹ cho phép. Gọi bố hỏi nhé.',
          },
          {
            text: 'Lấy bánh cho em bé luôn, không hỏi.',
            feedback: 'Cả hai đều cần bố mẹ đồng ý. Xin phép trước.',
          },
        ],
      },
      {
        id: 'kn-loi-l2-s4',
        context: 'Mở tủ đồ chơi lớp',
        prompt:
          'Giờ góc chơi, tủ đồ chơi đang đóng. Bé Gấu muốn lấy xe đồ chơi. Cô giáo đang dọn góc. Bé Gấu làm gì?',
        safeText: 'Giơ tay, hỏi: “Con xin phép lấy xe được không ạ?”',
        safeFeedback: 'Giỏi! Bé Gấu xin phép cô trước khi lấy đồ lớp.',
        unsafeChoices: [
          {
            text: 'Tự mở tủ, lấy xe.',
            feedback: 'Tủ lớp cần cô mở. Xin phép cô nhé.',
          },
          {
            text: 'Lấy nhiều đồ cùng lúc, không hỏi.',
            feedback: 'Lấy từng thứ, có xin phép cô.',
          },
        ],
      },
      {
        id: 'kn-loi-l2-s5',
        context: 'Lấy điện thoại trên bàn',
        prompt:
          'Mẹ Gấu để điện thoại trên bàn. Bé Gấu muốn xem ảnh gấu. Mẹ đang nấu ăn. Bé Gấu làm gì?',
        safeText: 'Tới gần mẹ, hỏi: “Con xin phép xem điện thoại một chút được không ạ?”',
        safeFeedback: 'Tốt! Bé Gấu xin phép mẹ trước khi dùng đồ của mẹ.',
        unsafeChoices: [
          {
            text: 'Cầm điện thoại, bấm luôn.',
            feedback: 'Điện thoại của mẹ. Xin phép mẹ trước nhé.',
          },
          {
            text: 'Giấu điện thoại vào phòng chơi.',
            feedback: 'Không lấy đồ mẹ. Hỏi mẹ khi mẹ rảnh.',
          },
        ],
      },
    ],
  },

  {
    id: 'kn-loi-l3',
    moduleId: 'loi-hay',
    gradeBand: 'mam-3-6',
    title: 'Xin lỗi và sửa việc',
    objective:
      'Khi làm sai, nói “xin lỗi” và sửa việc (dọn, đưa lại, giúp bạn); người lớn hướng dẫn, không ép quỳ hay khóc.',
    teacherPrompt:
      'Khi có xung đột: cô nói chậm “mình xin lỗi và sửa nhé”. Không bắt quỳ; khen khi con dọn hoặc đưa lại đồ.',
    parentNote:
      'Xin lỗi thật gồm sửa việc nhỏ (xếp lại, lau nhẹ). Ba mẹ làm mẫu xin lỗi con khi mình sai — không dọa.',
    situations: [
      {
        id: 'kn-loi-l3-s1',
        context: 'Va làm bạn ngã nhẹ',
        prompt:
          'Bé Gấu chạy trong lớp, va vào bạn làm bạn ngã nhẹ. Cô giáo tới bên. Bé Gấu làm gì?',
        safeText: 'Dừng chạy, nói: “Xin lỗi bạn!” và giúp bạn đứng dậy.',
        safeFeedback: 'Hay! Bé Gấu xin lỗi và giúp bạn.',
        unsafeChoices: [
          {
            text: 'Chạy đi, giả không biết.',
            feedback: 'Mình va bạn rồi. Dừng lại, xin lỗi và giúp bạn nhé.',
          },
          {
            text: 'Cãi: “Bạn tự ngã!”',
            feedback: 'Không cãi. Nói xin lỗi và giúp bạn đứng dậy.',
          },
        ],
      },
      {
        id: 'kn-loi-l3-s2',
        context: 'Làm rơi tranh bạn',
        prompt:
          'Bé Gấu muốn xem tranh của bạn, tay hơi mạnh, tranh rơi xuống đất. Bạn buồn. Mẹ Gấu ở gần. Bé Gấu làm gì?',
        safeText: 'Nhặt tranh, nói: “Xin lỗi bạn!” và đưa lại bạn.',
        safeFeedback: 'Tốt! Bé Gấu xin lỗi và trả tranh cho bạn.',
        unsafeChoices: [
          {
            text: 'Bỏ đi chơi chỗ khác.',
            feedback: 'Mình làm rơi tranh bạn. Nhặt lại và xin lỗi nhé.',
          },
          {
            text: 'Giấu tranh dưới gối.',
            feedback: 'Trả tranh cho bạn và nói xin lỗi.',
          },
        ],
      },
      {
        id: 'kn-loi-l3-s3',
        context: 'Vẽ lem lên tường',
        prompt:
          'Bé Gấu vẽ ngoài giấy, lem lên tường phòng khách. Bố Gấu thấy, không la to. Bé Gấu làm gì?',
        safeText: 'Nói: “Con xin lỗi bố!” và cùng bố lau chỗ lem.',
        safeFeedback: 'Giỏi! Bé Gấu xin lỗi và cùng bố sửa.',
        unsafeChoices: [
          {
            text: 'Giấu bút, không nói.',
            feedback: 'Mình lem tường rồi. Nói xin lỗi và nhờ bố hướng dẫn lau.',
          },
          {
            text: 'Đổ lỗi em bé.',
            feedback: 'Thật thà với bố. Xin lỗi và cùng dọn nhé.',
          },
        ],
      },
      {
        id: 'kn-loi-l3-s4',
        context: 'Giật đồ chơi của em',
        prompt:
          'Bé Gấu giật xe đồ chơi từ tay em bé, em khóc. Mẹ Gấu ôm em, nhìn Bé Gấu. Bé Gấu làm gì?',
        safeText: 'Nói: “Xin lỗi em!” và đưa xe lại, chờ mẹ hướng dẫn chơi chung.',
        safeFeedback: 'Đúng rồi! Bé Gấu xin lỗi và trả đồ cho em.',
        unsafeChoices: [
          {
            text: 'Giữ xe, không nói.',
            feedback: 'Em buồn vì mình giật đồ. Trả xe và xin lỗi nhé.',
          },
          {
            text: 'La lại em bé.',
            feedback: 'Mình giật đồ trước. Xin lỗi em và trả xe.',
          },
        ],
      },
      {
        id: 'kn-loi-l3-s5',
        context: 'Đổ nước lên bàn',
        prompt:
          'Bé Gấu mang cốc nước, tay rung, đổ một ít lên bàn ăn. Bà lau khăn, mỉm cười nhìn Bé Gấu. Bé Gấu làm gì?',
        safeText: 'Nói: “Con xin lỗi bà!” và cùng bà cầm khăn lau bàn.',
        safeFeedback: 'Hay! Bé Gấu xin lỗi và giúp bà dọn.',
        unsafeChoices: [
          {
            text: 'Khóc to, bỏ cốc chạy đi.',
            feedback: 'Ai cũng lỡ tay. Nói xin lỗi và giúp bà lau nhẹ nhé.',
          },
          {
            text: 'Cười, coi như không có gì.',
            feedback: 'Nước đổ cần dọn. Xin lỗi bà và giúp lau.',
          },
        ],
      },
    ],
  },

  {
    id: 'kn-loi-l4',
    moduleId: 'loi-hay',
    gradeBand: 'mam-3-6',
    title: 'Con cần giúp',
    objective:
      'Khi không chắc hoặc gặp việc khó, gọi người lớn và nói rõ “con cần giúp”; không tự làm nguy hiểm.',
    teacherPrompt:
      'Treo tranh “tay giơ — cô tới”. Luyện câu: “Cô ơi, con cần giúp ạ!” Khen khi con gọi, không trách vì nhờ.',
    parentNote:
      'Con nhờ giúp là tốt. Trả lời nhanh, chỉ việc nhỏ con làm được; không nói “sao con không tự làm”.',
    situations: [
      {
        id: 'kn-loi-l4-s1',
        context: 'Không mở được hộp',
        prompt:
          'Bé Gấu muốn mở hộp đựng đồ chơi, xoay mãi không được. Mẹ Gấu đang ngồi gần. Bé Gấu làm gì?',
        safeText: 'Đưa hộp cho mẹ, nói: “Mẹ ơi, con cần giúp mở hộp ạ!”',
        safeFeedback: 'Tốt! Bé Gấu nhờ mẹ khi không mở được.',
        unsafeChoices: [
          {
            text: 'Dùng răng, cắn mở hộp.',
            feedback: 'Không dùng răng. Nhờ mẹ mở giúp nhé.',
          },
          {
            text: 'Ném hộp xuống đất cho nứt.',
            feedback: 'Ném hộp không an toàn. Gọi mẹ giúp.',
          },
        ],
      },
      {
        id: 'kn-loi-l4-s2',
        context: 'Không tìm thấy mẹ',
        prompt:
          'Ở siêu thị, Bé Gấu quay một cái không thấy mẹ. Có người lạ hỏi “con lạc à?”. Bé Gấu làm gì?',
        safeText: 'Đứng yên ở quầy có nhân viên, gọi to “Mẹ ơi!” hoặc nhờ nhân viên gọi mẹ.',
        safeFeedback: 'Hay! Bé Gấu nhờ người lớn đúng chỗ, không đi theo người lạ.',
        unsafeChoices: [
          {
            text: 'Đi theo người lạ ra ngoài.',
            feedback: 'Không đi theo người lạ. Ở quầy, gọi mẹ hoặc nhờ nhân viên.',
          },
          {
            text: 'Khóc im, chạy lung tung.',
            feedback: 'Dừng ở chỗ sáng, gọi mẹ hoặc nhờ nhân viên siêu thị.',
          },
        ],
      },
      {
        id: 'kn-loi-l4-s3',
        context: 'Bạn bị ngã đau',
        prompt:
          'Bạn bị ngã, đầu gối hơi trầy xước. Bé Gấu không biết làm sao. Cô giáo ở gần đó. Bé Gấu làm gì?',
        safeText: 'Chạy tới cô, nói: “Cô ơi, bạn bị đau, con cần giúp ạ!”',
        safeFeedback: 'Giỏi! Bé Gấu gọi cô — cô sẽ chăm bạn.',
        unsafeChoices: [
          {
            text: 'Tự bóp chỗ xước cho bạn.',
            feedback: 'Vết thương để cô lo. Gọi cô giúp bạn nhé.',
          },
          {
            text: 'Chạy đi chơi, không báo.',
            feedback: 'Bạn cần cô. Báo cô ngay.',
          },
        ],
      },
      {
        id: 'kn-loi-l4-s4',
        context: 'Chưa biết luật chơi',
        prompt:
          'Cả lớp chơi trò “chuyền bóng”. Bé Gấu không hiểu luật. Bạn đang chơi. Cô giáo đứng cạnh. Bé Gấu làm gì?',
        safeText: 'Giơ tay, hỏi cô: “Con chưa hiểu, cô giúp con được không ạ?”',
        safeFeedback: 'Đúng rồi! Hỏi cô giúp con chơi công bằng và vui hơn.',
        unsafeChoices: [
          {
            text: 'Chơi bừa, giật bóng liên tục.',
            feedback: 'Chưa hiểu thì hỏi cô. Cô giải thích luật nhé.',
          },
          {
            text: 'Ngồi im, không chơi, không hỏi.',
            feedback: 'Hỏi cô một câu — cô rất vui giúp con.',
          },
        ],
      },
      {
        id: 'kn-loi-l4-s5',
        context: 'Đồ trên giá cao',
        prompt:
          'Bé Gấu muốn lấy sách trên giá cao trong phòng. Bố Gấu đang đọc báo gần đó. Bé Gấu làm gì?',
        safeText: 'Tới bố, nói: “Bố ơi, con cần giúp lấy sách ạ!”',
        safeFeedback: 'Tốt! Bé Gấu nhờ bố thay vì trèo.',
        unsafeChoices: [
          {
            text: 'Kéo ghế, trèo lên lấy sách.',
            feedback: 'Trèo ghế nguy hiểm. Nhờ bố lấy giúp.',
          },
          {
            text: 'Nhảy lên với tay lấy, không gọi bố.',
            feedback: 'Giá cao cần bố giúp. Gọi bố nhé.',
          },
        ],
      },
    ],
  },
];
