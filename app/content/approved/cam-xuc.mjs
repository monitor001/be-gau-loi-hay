// Module cam-xuc — Cảm xúc & làm dịu (Bé Gấu Lời Hay). gradeBand mam-3-6.
// Thử nghiệm nội bộ; chưa chuyên gia duyệt. Không thu PII.
// Cảm xúc không “xấu” hay “sai”; mọi bài có lối tới người lớn (co-regulation).

export const LESSONS = [
  {
    id: 'kn-cx-l1',
    moduleId: 'cam-xuc',
    gradeBand: 'mam-3-6',
    title: 'Bé đang cảm gì?',
    objective:
      'Gọi tên cảm xúc vui, buồn, giận, sợ; kể cho người lớn biết con đang cảm thế nào.',
    teacherPrompt:
      'Cùng Bé Gấu: mặt con đang vui, buồn, giận hay sợ? Con có thể nói với ba mẹ hoặc cô.',
    parentNote:
      'Nghe con gọi tên cảm xúc, gật đầu “mẹ hiểu”. Hít thở chậm cùng con khi con bối rối — không nói “đừng buồn hay đừng sợ”. Trò chơi chỉ luyện tập, không thay trò chuyện thật.',
    situations: [
      {
        id: 'kn-cx-l1-s1',
        context: 'Nhận quà sinh nhật',
        prompt:
          'Mẹ Gấu tặng Bé Gấu chiếc áo có hình gấu. Bé Gấu mỉm cười, nhảy nhẹ. Mẹ hỏi: “Con đang cảm gì?” Bé Gấu làm gì?',
        safeText: 'Nói với mẹ: “Con vui!” và ôm mẹ.',
        safeFeedback: 'Hay! Bé Gấu biết mình đang vui và kể cho mẹ nghe.',
        unsafeChoices: [
          {
            text: 'Im lặng, cắn môi vì ngại nói.',
            feedback:
              'Vui cũng là cảm xúc quan trọng. Con có thể nói “con vui” với mẹ nhé.',
          },
          {
            text: 'La hét “không muốn nói!” rồi chạy đi.',
            feedback:
              'Con có thể cần thêm một nhịp. Quay lại mẹ và thử nói một từ: vui, buồn, giận hay sợ.',
          },
        ],
      },
      {
        id: 'kn-cx-l1-s2',
        context: 'Bạn không chơi cùng',
        prompt:
          'Bé Gấu muốn chơi xếp hình với bạn. Bạn lắc đầu đi chỗ khác. Cô giáo đang ngồi gần. Bé Gấu thấy lòng hơi buồn. Bé Gấu làm gì?',
        safeText: 'Đi tới cô hoặc mẹ, nói: “Con buồn một chút.”',
        safeFeedback: 'Giỏi! Buồn là bình thường; Bé Gấu đã nhờ người lớn lắng nghe.',
        unsafeChoices: [
          {
            text: 'Nuốt buồn, giả vờ cười và chơi một mình im lặng.',
            feedback:
              'Buồn không phải “xấu”. Con có thể nói với cô hoặc mẹ: “con buồn”.',
          },
          {
            text: 'Đẩy hộp xếp hình vì tức trong lòng.',
            feedback:
              'Lòng con đang khó chịu — mình dừng tay. Nói với cô “con buồn” hoặc nhờ cô ngồi cạnh.',
          },
        ],
      },
      {
        id: 'kn-cx-l1-s3',
        context: 'Em bé lấy đồ chơi',
        prompt:
          'Em bé cầm luôn gấu bông của Bé Gấu. Bé Gấu muốn lấy lại, mặt đỏ, tay nắm chặt. Bố Gấu đang ở bên. Bé Gấu làm gì?',
        safeText: 'Nói với bố: “Con giận!” và nhờ bố giúp hai bên.',
        safeFeedback: 'Đúng rồi! Giận có thể xảy ra; Bé Gấu nói ra và nhờ bố.',
        unsafeChoices: [
          {
            text: 'Giận quá nên đánh em bé.',
            feedback:
              'Giận là cảm xúc thật, nhưng tay không đánh. Nói với bố “con giận” và để bố giúp.',
          },
          {
            text: 'Cắn môi, không nói gì, ôm chặt gấu kéo giật.',
            feedback:
              'Con có thể nói một câu với bố trước. “Con giận” giúp bố hiểu con.',
          },
        ],
      },
      {
        id: 'kn-cx-l1-s4',
        context: 'Tiếng sấm to',
        prompt:
          'Trời sấm đùng một cái. Bé Gấu giật mình, trố mắt. Bà đang ngồi cạnh trên ghế sofa. Bé Gấu làm gì?',
        safeText: 'Nói với bà: “Con sợ!” và ngồi sát bà.',
        safeFeedback: 'Tốt! Sợ cũng ổn; Bé Gấu đã ở cạnh bà và nói ra.',
        unsafeChoices: [
          {
            text: 'Co ro một mình dưới bàn, không ai biết con sợ.',
            feedback:
              'Sợ là cảm xúc con được có. Con có thể đi tới bà và nói “con sợ”.',
          },
          {
            text: 'La “con không sợ!” trong khi run tay.',
            feedback:
              'Không cần giả mạnh. Bà luôn sẵn sàng nghe — con nói “con sợ” nhé.',
          },
        ],
      },
      {
        id: 'kn-cx-l1-s5',
        context: 'Nhiều cảm xúc trong ngày',
        prompt:
          'Sáng Bé Gấu vui đi lớp, trưa hơi buồn vì bạn vắng, chiều giận vì xếp hình đổ. Mẹ đón con. Mẹ hỏi: “Hôm nay con cảm thế nào?” Bé Gấu làm gì?',
        safeText: 'Kể mẹ: “Con vui, rồi buồn, rồi giận” — có thể từng ý một.',
        safeFeedback: 'Hay lắm! Một ngày có nhiều cảm xúc; Bé Gấu đang học gọi tên.',
        unsafeChoices: [
          {
            text: 'Nói “con không biết” và không kể gì.',
            feedback:
              'Chưa biết cũng ổn. Mẹ có thể gợi ý: vui, buồn, giận, sợ — con chọn một từ.',
          },
          {
            text: 'Nói “con xấu vì hay giận”.',
            feedback:
              'Giận không làm con xấu. Cảm xúc chỉ là tín hiệu — cùng mẹ nói lại: “con giận lúc nào?”.',
          },
        ],
      },
    ],
  },

  {
    id: 'kn-cx-l2',
    moduleId: 'cam-xuc',
    gradeBand: 'mam-3-6',
    title: 'Giận một chút',
    objective:
      'Khi giận: dừng một nhịp (hít thở hoặc đếm đến 3), rồi nói với ba mẹ hoặc người lớn.',
    teacherPrompt:
      'Cùng Bé Gấu thử: giận thì dừng — hít vào, thở ra, đếm một, hai, ba — rồi nói “con đang giận”.',
    parentNote:
      'Khi con giận, ngồi ngang tầm, hít thở chậm cùng con để cùng làm dịu. Gương mặt bình tĩnh, không quát “đừng giận”. Sau đó lắng nghe một câu ngắn của con.',
    situations: [
      {
        id: 'kn-cx-l2-s1',
        context: 'Xếp hình bị rơi',
        prompt:
          'Bé Gấu xếp tháp gần xong thì hình rơi tan. Tay Bé Gấu nắm chặt. Mẹ Gấu đang ngồi cạnh. Bé Gấu làm gì?',
        safeText: 'Hít thở ba lần, đếm một, hai, ba, rồi nói: “Mẹ ơi, con đang giận.”',
        safeFeedback: 'Giỏi! Bé Gấu dừng một nhịp và nhờ mẹ cùng lắng nghe.',
        unsafeChoices: [
          {
            text: 'Ném mảnh xếp hình xuống sàn.',
            feedback:
              'Giận trong người con — mình để đồ yên. Hít ba lần, rồi nói với mẹ.',
          },
          {
            text: 'Cắn môi im lặng, tự dồn giận trong bụng.',
            feedback:
              'Giận cần được thở ra, không cần nuốt hết. Hít cùng mẹ và nói một câu.',
          },
        ],
      },
      {
        id: 'kn-cx-l2-s2',
        context: 'Bạn chen lấy bút',
        prompt:
          'Bạn chen tay lấy bút màu Bé Gấu đang cầm. Bé Gấu muốn giật lại ngay. Cô giáo đứng gần. Bé Gấu làm gì?',
        safeText: 'Thả tay một nhịp, đếm một, hai, ba, giơ tay báo cô: “Cô ơi, con giận.”',
        safeFeedback: 'Đúng! Dừng một nhịp giúp tay không giật; cô sẽ giúp hai bạn.',
        unsafeChoices: [
          {
            text: 'Giật mạnh bút về phía mình.',
            feedback:
              'Tay đang giận — mình dừng. Đếm một, hai, ba và nhờ cô.',
          },
          {
            text: 'Đấm bàn vì không nói được lời.',
            feedback:
              'Giận có thể nói ra. Hít một hơi và nói với cô “con giận”.',
          },
        ],
      },
      {
        id: 'kn-cx-l2-s3',
        context: 'Muốn xem ti vi sớm',
        prompt:
          'Bố Gấu nói chưa tới giờ xem hoạt hình. Bé Gấu đỏ mặt, chân đạp sàn. Bố vẫn ngồi cạnh. Bé Gấu làm gì?',
        safeText: 'Hít vào thở ra, đếm một, hai, ba, nói: “Bố ơi, con giận vì con muốn xem.”',
        safeFeedback: 'Hay! Bé Gấu dùng lời thay chân đạp và bố vẫn ở đây.',
        unsafeChoices: [
          {
            text: 'La liên tục và ném gối.',
            feedback:
              'Giận mạnh — mình dừng tay. Gối để yên; hít cùng bố và nói một câu.',
          },
          {
            text: 'Im lặng, quay lưng, không nhìn bố.',
            feedback:
              'Con có thể cần thêm nhịp thở. Quay lại bố, đếm một, hai, ba, rồi nói “con giận”.',
          },
        ],
      },
      {
        id: 'kn-cx-l2-s4',
        context: 'Áo bị ướt khi rửa tay',
        prompt:
          'Bé Gấu rửa tay làm ướt tay áo. Cô nhắc nhẹ “áo ướt rồi”. Bé Gấu thấy bối rối và hơi giận. Cô ngồi ngang tầm với bé. Bé Gấu làm gì?',
        safeText: 'Hít thở chậm ba lần cùng cô, nói: “Con giận một chút.”',
        safeFeedback: 'Tốt lắm! Hít thở chậm cùng cô giúp cơn giận dịu lại.',
        unsafeChoices: [
          {
            text: 'Vỗ tay mạnh và quay đi.',
            feedback:
              'Tay cần nghỉ. Hít cùng cô và nói “con giận một chút”.',
          },
          {
            text: 'Nói “con không giận” trong khi mặt vẫn căng.',
            feedback:
              'Giận một chút vẫn được. Thử nói thật với cô sau ba hơi thở.',
          },
        ],
      },
      {
        id: 'kn-cx-l2-s5',
        context: 'Chờ mẹ cài áo',
        prompt:
          'Bé Gấu muốn ra sân chơi nhưng mẹ đang cài khuy áo chậm. Bé Gấu giận dỗi. Mẹ đang cài xong. Bé Gấu làm gì?',
        safeText: 'Đếm một, hai, ba trong đầu, nói: “Mẹ ơi, con giận vì con muốn ra ngoài.”',
        safeFeedback: 'Giỏi lắm! Bé Gấu chờ một nhịp rồi dùng lời với mẹ.',
        unsafeChoices: [
          {
            text: 'Giật áo và oà khóc to không nói.',
            feedback:
              'Khóc cũng ổn, nhưng mẹ cần một câu. Hít chậm, thử nói “con giận”.',
          },
          {
            text: 'Tự chạy ra cửa, không đợi mẹ.',
            feedback:
              'Ra ngoài cần mẹ cùng. Dừng, đếm một, hai, ba, nói với mẹ con đang giận.',
          },
        ],
      },
    ],
  },

  {
    id: 'kn-cx-l3',
    moduleId: 'cam-xuc',
    gradeBand: 'mam-3-6',
    title: 'Nói thay vì ném',
    objective:
      'Khi không thích: nói “con không thích” bằng lời; nhờ người lớn thay vì ném hoặc đánh.',
    teacherPrompt:
      'Cùng Bé Gấu: tay không ném đồ — miệng nói “con không thích” hoặc nhờ ba mẹ giúp.',
    parentNote:
      'Nếu con sắp ném, nhẹ nhàng giữ tay con và hít thở cùng con. Không mắng “sao ném” — gợi ý một câu ngắn con có thể nói lại.',
    situations: [
      {
        id: 'kn-cx-l3-s1',
        context: 'Bạn lấy xe của mình',
        prompt:
          'Bạn cầm xe của Bé Gấu mà chưa hỏi. Bé Gấu không thích. Bố Gấu đang ngồi gần. Bé Gấu làm gì?',
        safeText: 'Nói với bạn: “Con không thích.” Nếu khó, nhờ bố nói cùng.',
        safeFeedback: 'Đúng! Lời nói giúp bạn hiểu; bố ở cạnh nếu cần.',
        unsafeChoices: [
          {
            text: 'Ném xe vào sàn.',
            feedback:
              'Xe để yên. Nói “con không thích” hoặc nhờ bố giúp.',
          },
          {
            text: 'Im lặng, ôm chặt và giật xe về.',
            feedback:
              'Con có cảm xúc thật — thử nói trước khi giật. Bố có thể đứng cạnh.',
          },
        ],
      },
      {
        id: 'kn-cx-l3-s2',
        context: 'Em vẽ lên giấy của con',
        prompt:
          'Em bé vẽ nguệch lên tờ giấy Bé Gấu đang tô. Bé Gấu muốn quát. Mẹ Gấu ở bên bàn. Bé Gấu làm gì?',
        safeText: 'Nói với mẹ: “Con không thích em vẽ đây.” Nhờ mẹ giúp hai bên.',
        safeFeedback: 'Hay! Bé Gấu dùng lời với mẹ thay la hét.',
        unsafeChoices: [
          {
            text: 'Xé tờ giấy ném về phía em.',
            feedback:
              'Giấy không ném. Nói với mẹ “con không thích” và để mẹ giúp.',
          },
          {
            text: 'Đánh tay em vì tức.',
            feedback:
              'Tay không đánh. Nói “con không thích” và nhờ mẹ.',
          },
        ],
      },
      {
        id: 'kn-cx-l3-s3',
        context: 'Đồ ăn không vừa miệng',
        prompt:
          'Mẹ cho Bé Gấu một miếng rau Bé Gấu không thích vị. Bé Gấu muốn đẩy bát. Mẹ đang ngồi cạnh. Bé Gấu làm gì?',
        safeText: 'Nói: “Con không thích món này.” Nhờ mẹ gợi ý cách ăn hoặc đổi món nhỏ.',
        safeFeedback: 'Tốt! Con được nói không thích bằng lời lịch sự.',
        unsafeChoices: [
          {
            text: 'Ném thìa xuống đất.',
            feedback:
              'Thìa để trên bàn. Nói với mẹ “con không thích” và nghe mẹ gợi ý.',
          },
          {
            text: 'Nuốt trong lòng, không nói, rồi khóc to.',
            feedback:
              'Con có thể nói trước khi khóc. “Con không thích” giúp mẹ hiểu.',
          },
        ],
      },
      {
        id: 'kn-cx-l3-s4',
        context: 'Bạn đẩy nhẹ khi xếp hàng',
        prompt:
          'Xếp hàng ra sân, bạn đẩy nhẹ lưng Bé Gấu. Bé Gấu không thích. Cô đang dẫn lớp. Bé Gấu làm gì?',
        safeText: 'Giơ tay báo cô, nói: “Cô ơi, con không thích bị đẩy.”',
        safeFeedback: 'Giỏi! Bé Gấu nói với cô thay đẩy lại.',
        unsafeChoices: [
          {
            text: 'Đẩy mạnh bạn trả lại.',
            feedback:
              'Tay không đẩy. Nói với cô “con không thích bị đẩy”.',
          },
          {
            text: 'Cầm balo ném về phía bạn.',
            feedback:
              'Balo để vai. Nói “con không thích” và nhờ cô.',
          },
        ],
      },
      {
        id: 'kn-cx-l3-s5',
        context: 'Quần áo hơi chật',
        prompt:
          'Bà giúp Bé Gấu mặc quần hơi chật. Bé Gấu khó chịu, muốn đạp chân. Bà đang quỳ cạnh. Bé Gấu làm gì?',
        safeText: 'Nói với bà: “Con không thích chật.” Nhờ bà chỉnh hoặc đổi quần.',
        safeFeedback: 'Đúng rồi! Lời nói giúp bà hiểu cơ thể con.',
        unsafeChoices: [
          {
            text: 'Đạp chân và quăng quần ra xa.',
            feedback:
              'Quần để bà cầm. Nói “con không thích chật” và hít một hơi cùng bà.',
          },
          {
            text: 'Im lặng mặc, mặt đau đớn không nói.',
            feedback:
              'Cơ thể con quan trọng. Nói với bà “con không thích” nhé.',
          },
        ],
      },
    ],
  },

  {
    id: 'kn-cx-l4',
    moduleId: 'cam-xuc',
    gradeBand: 'mam-3-6',
    title: 'Chờ mẹ bận',
    objective:
      'Khi mẹ hoặc người lớn đang bận: chờ một chút, nhờ bằng lời thay vì quấy, la, hoặc ném đồ.',
    teacherPrompt:
      'Cùng Bé Gấu: mẹ bận thì con chờ và nói “mẹ ơi con cần” — không quấy liên tục.',
    parentNote:
      'Khi bận, nhìn con một lần, nói “mẹ nghe con sau một phút” và hít thở cùng con nếu con sốt ruột. Tránh “im đi” — thay bằng thời gian chờ ngắn cụ thể.',
    situations: [
      {
        id: 'kn-cx-l4-s1',
        context: 'Mẹ nấu ăn, con muốn kể',
        prompt:
          'Mẹ Gấu đang xào rau trên bếp. Bé Gấu muốn kể ngay chuyện lớp hôm nay. Mẹ nói “chờ mẹ một chút”. Bé Gấu làm gì?',
        safeText: 'Ngồi ghế gần bếp, hít thở chậm và nói: “Mẹ ơi, con chờ mẹ xong rồi kể ạ.”',
        safeFeedback: 'Hay! Bé Gấu chờ và báo mẹ bằng lời.',
        unsafeChoices: [
          {
            text: 'Kéo váy mẹ liên tục và la to.',
            feedback:
              'Mẹ vẫn yêu con — mình chờ một chút. Ngồi gần và nói “con cần kể sau”.',
          },
          {
            text: 'Ném gấu bông xuống đất vì chờ lâu.',
            feedback:
              'Gấu để yên nhé. Con hít thở chậm cùng mẹ và nói con đang chờ.',
          },
        ],
      },
      {
        id: 'kn-cx-l4-s2',
        context: 'Mẹ đang nghe điện thoại',
        prompt:
          'Mẹ Gấu đang nghe điện thoại quan trọng. Bé Gấu muốn mở bánh. Bé Gấu làm gì?',
        safeText: 'Chạm nhẹ tay mẹ, nói: “Mẹ ơi, con cần mở bánh.” Rồi chờ mẹ gật.',
        safeFeedback: 'Giỏi! Nhờ bằng lời và chờ mẹ xong cuộc gọi.',
        unsafeChoices: [
          {
            text: 'Tự leo ghế lấy bánh, không hỏi.',
            feedback:
              'Lấy đồ trên cao cần mẹ. Chạm tay mẹ và nói “con cần”.',
          },
          {
            text: 'Quấy liên tục, khóc và đập chân.',
            feedback:
              'Chờ khó — hít chậm cùng mẹ khi mẹ nhìn con. Nói “con cần” một lần rõ.',
          },
        ],
      },
      {
        id: 'kn-cx-l4-s3',
        context: 'Bố đang sửa đồ chơi',
        prompt:
          'Xe của Bé Gấu hỏng. Bố Gấu đang vặn ốc, cần tập trung. Bé Gấu muốn xe ngay. Bé Gấu làm gì?',
        safeText: 'Ngồi cạnh bố, nói: “Bố ơi, con chờ xe.” Có thể ôm gấu nhỏ trong lúc chờ.',
        safeFeedback: 'Tốt! Bé Gấu chờ cạnh bố và dùng lời.',
        unsafeChoices: [
          {
            text: 'Giật xe khỏi tay bố.',
            feedback:
              'Để bố cầm xe. Nói “con chờ” và ngồi cạnh.',
          },
          {
            text: 'Im lặng bực, ném đồ chơi khác.',
            feedback:
              'Bực là cảm xúc thật — nói với bố “con chờ khó” thay ném.',
          },
        ],
      },
      {
        id: 'kn-cx-l4-s4',
        context: 'Cô đang giúp bạn khác',
        prompt:
          'Bé Gấu cần cô cài khuy áo. Cô đang giúp bạn khác. Bé Gấu thấy sốt ruột. Bé Gấu làm gì?',
        safeText: 'Giơ tay nhẹ, nói: “Cô ơi, con chờ lượt — con cần cài áo.”',
        safeFeedback: 'Đúng! Cô biết Bé Gấu đang chờ lịch sự.',
        unsafeChoices: [
          {
            text: 'Chen người giữa cô và bạn.',
            feedback:
              'Xếp hàng chờ. Giơ tay và nói “con cần cài áo”.',
          },
          {
            text: 'Oà khóc to, không nói lý do.',
            feedback:
              'Khóc ổn — thêm một câu: “con chờ cô”. Cô sẽ đến sớm.',
          },
        ],
      },
      {
        id: 'kn-cx-l4-s5',
        context: 'Mẹ ru em bé ngủ',
        prompt:
          'Em bé đang ngủ trên tay mẹ. Bé Gấu muốn mẹ chơi ngay. Mẹ thì thầm “em đang ngủ”. Bé Gấu làm gì?',
        safeText: 'Nói nhỏ với mẹ: “Con chờ mẹ — con muốn chơi sau.” Ngồi cạnh hoặc chơi nhẹ.',
        safeFeedback: 'Hay lắm! Bé Gấu chờ và nói nhỏ cùng mẹ.',
        unsafeChoices: [
          {
            text: 'La to “mẹ chơi với con!”',
            feedback:
              'Em đang ngủ — mình nói nhỏ. “Con chờ mẹ” giúp cả nhà.',
          },
          {
            text: 'Đánh vào chăn em vì ghen.',
            feedback:
              'Ghen có thể xảy ra — tay không đánh. Nói với mẹ “con muốn chơi sau”.',
          },
        ],
      },
    ],
  },
];
