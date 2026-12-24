// Module nha-gon — Nhà gọn & sạch tay (Bé Gấu Lời Hay)
// Thói quen nhà mầm non 3–6. Chưa chuyên gia / GV duyệt. Không thu PII.
// App gợi ý KHI / LÀM GÌ; tập thật ngoài đời cùng người lớn. Không hướng dẫn chi tiết toilet / mặc đồ.

export const LESSONS = [
  {
    id: 'kn-nha-l1',
    moduleId: 'nha-gon',
    gradeBand: 'mam-3-6',
    title: 'Dọn đồ chơi',
    objective: 'Sau chơi, cất từng loại đồ về đúng hộp hoặc kệ.',
    teacherPrompt:
      'Một nơi một loại: gấu về hộp gấu, xe về hộp xe. Chơi cùng bé một vòng “cất một món” trước khi mở trò chơi.',
    parentNote:
      'Chia nhỏ việc: cùng bé cất một loại, khen khi xong. Trò chơi chỉ nhắc thói quen; dọn thật vẫn cần ba mẹ đi cùng.',
    situations: [
      {
        id: 'kn-nha-l1-s1',
        context: 'Phòng bừa sau chơi khối',
        prompt:
          'Bé Gấu vừa xếp khối xong, khối rải trên thảm. Mẹ Gấu đang ngồi gần. Giờ nghỉ, Bé Gấu làm gì?',
        safeText: 'Cùng Mẹ Gấu cất khối vào hộp khối trước khi chơi tiếp.',
        safeFeedback: 'Hay! Bé Gấu cất đồ về đúng chỗ, phòng gọn hơn.',
        unsafeChoices: [
          {
            text: 'Bỏ khối trên thảm, chạy lấy đồ chơi khác.',
            feedback: 'Chơi xong thì cất vào hộp. Mẹ Gấu giúp con một lần nhé.',
          },
          {
            text: 'Nhét tất cả khối vào một túi bừa.',
            feedback: 'Mỗi loại một hộp. Cùng mẹ xếp khối vào hộp khối.',
          },
        ],
      },
      {
        id: 'kn-nha-l1-s2',
        context: 'Xe lửa rải trên sàn',
        prompt:
          'Bé Gấu chơi xe lửa trên sàn phòng khách. Ba Gấu nhắc: “Hết giờ chơi rồi.” Bé Gấu làm gì?',
        safeText: 'Thu từng toa xe, cất vào hộp xe trên kệ.',
        safeFeedback: 'Giỏi! Xe về đúng hộp, lần sau dễ tìm.',
        unsafeChoices: [
          {
            text: 'Để xe trên sàn, chạy xem hoạt hình.',
            feedback: 'Cất xe vào hộp trước. Ba Gấu dọn cùng con một phút nhé.',
          },
          {
            text: 'Nhét xe dưới gầm ghế dài cho nhanh.',
            feedback: 'Không giấu dưới ghế dài. Cất lên kệ cùng ba nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l1-s3',
        context: 'Bạn rủ chơi khi chưa dọn',
        prompt:
          'Em bé rủ Bé Gấu chơi búp bê. Gấu bông vẫn nằm giữa phòng. Mẹ Gấu đang dọn bàn. Bé Gấu làm gì?',
        safeText: 'Cất gấu vào giỏ gấu, rồi mới chơi búp bê cùng em.',
        safeFeedback: 'Tốt lắm! Dọn xong một món, phòng vẫn gọn lối đi.',
        unsafeChoices: [
          {
            text: 'Bước qua gấu, chơi búp bê luôn.',
            feedback: 'Cất gấu vào giỏ trước. Mẹ Gấu giúp con nếu nhiều đồ.',
          },
          {
            text: 'Đẩy gấu sang góc, không cất vào giỏ.',
            feedback: 'Gấu về giỏ gấu. Một nơi một loại nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l1-s4',
        context: 'Đồ chơi bị lẫn lộn',
        prompt:
          'Trong hộp xếp hình có lẫn viên bi. Bé Gấu muốn đóng nắp cho xong. Ba Gấu đang ngồi cạnh. Bé Gấu làm gì?',
        safeText: 'Nhờ Ba Gấu tách bi ra hộp bi, khối xếp hình vào hộp xếp hình.',
        safeFeedback: 'Đúng rồi! Mỗi thứ đúng hộp, lần sau dễ chơi.',
        unsafeChoices: [
          {
            text: 'Lắc hộp cho lẫn, đóng nắp luôn.',
            feedback: 'Bi và xếp hình khác hộp. Ba Gấu cùng con tách nhé.',
          },
          {
            text: 'Vứt bi lẫn xếp hình vào túi rác.',
            feedback: 'Không vứt đồ chơi. Tách ra đúng hộp cùng ba nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l1-s5',
        context: 'Đồ chơi chắn lối đi',
        prompt:
          'Bé Gấu xếp bộ ghép hình giữa cửa phòng. Mẹ Gấu sắp mang thức ăn ra. Bé Gấu làm gì?',
        safeText: 'Gom bộ ghép hình vào hộp, đặt hộp lên kệ sách.',
        safeFeedback: 'Hay lắm! Cất gọn, mọi người đi lại dễ dàng.',
        unsafeChoices: [
          {
            text: 'Để bộ ghép hình ở cửa, chạy đi uống nước.',
            feedback: 'Đồ chơi không chắn cửa. Cất vào hộp cùng mẹ nhé.',
          },
          {
            text: 'Dồn bộ ghép hình sang một bên, không bỏ vào hộp.',
            feedback: 'Cất vào hộp rồi lên kệ. Mẹ Gấu giúp con gom nhanh nhé.',
          },
        ],
      },
    ],
  },

  {
    id: 'kn-nha-l2',
    moduleId: 'nha-gon',
    gradeBand: 'mam-3-6',
    title: 'Rửa tay đúng lúc',
    objective: 'Rửa tay cùng người lớn trước ăn và sau khi tay bẩn.',
    teacherPrompt:
      'Nhắc hai lúc: trước bữa ăn và sau khi tay bẩn vì chơi đất, cát, tô màu. Ở nhà ba mẹ hướng dẫn cách rửa; trò chơi chỉ luyện nhớ lúc nào.',
    parentNote:
      'Đặt ghế bé cạnh bồn, rửa cùng con. Không cần câu dài — một lần “tay sạch rồi ăn nhé” là đủ. Trò chơi không thay việc rửa tay thật.',
    situations: [
      {
        id: 'kn-nha-l2-s1',
        context: 'Trước bữa ăn trưa',
        prompt:
          'Mẹ Gấu gọi: “Ăn trưa nào!” Bé Gấu vừa chơi ô tô, tay còn hơi bụi. Bé Gấu làm gì?',
        safeText: 'Đi cùng Mẹ Gấu ra bồn, rửa tay xong rồi ngồi ăn.',
        safeFeedback: 'Tốt! Tay sạch rồi mới ăn, bụng khỏe hơn.',
        unsafeChoices: [
          {
            text: 'Chạy thẳng ra bàn, cầm thìa ăn luôn.',
            feedback: 'Trước ăn thì rửa tay. Mẹ Gấu cùng con ra bồn nhé.',
          },
          {
            text: 'Lấy khăn lau nhanh tay rồi ăn.',
            feedback: 'Tay bẩn thì rửa bằng nước cùng mẹ. Khăn không thay rửa tay.',
          },
        ],
      },
      {
        id: 'kn-nha-l2-s2',
        context: 'Sau khi nặn đất nặn',
        prompt:
          'Bé Gấu nặn đất nặn xong, tay dính màu. Ba Gấu đang rửa bát gần bồn. Bé Gấu làm gì?',
        safeText: 'Nói với Ba Gấu “con rửa tay”, rửa cùng ba sau khi chơi bẩn.',
        safeFeedback: 'Giỏi! Sau chơi bẩn thì rửa tay cùng người lớn.',
        unsafeChoices: [
          {
            text: 'Lấy áo lau tay rồi đi ôm gấu bông.',
            feedback: 'Tay còn đất nặn thì rửa ở bồn. Ba Gấu giúp con nhé.',
          },
          {
            text: 'Không rửa, chạy ra sân chơi tiếp.',
            feedback: 'Chơi xong bẩn thì rửa tay trước. Cùng ba một lần nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l2-s3',
        context: 'Muốn ăn táo sau chơi cát',
        prompt:
          'Bé Gấu chơi cát trong chậu xong, thấy táo trên bàn. Mẹ Gấu đang cạnh bếp. Bé Gấu làm gì?',
        safeText: 'Rửa tay cùng Mẹ Gấu, rồi mới cầm táo ăn.',
        safeFeedback: 'Đúng rồi! Tay sạch rồi mới ăn quả.',
        unsafeChoices: [
          {
            text: 'Cầm táo cắn ngay khi tay còn cát.',
            feedback: 'Tay còn cát thì rửa trước. Mẹ Gấu cùng con ra bồn nhé.',
          },
          {
            text: 'Phủi tay vào quần rồi ăn táo.',
            feedback: 'Phủi không đủ sạch. Rửa tay cùng mẹ nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l2-s4',
        context: 'Tay dính màu sau tô tranh',
        prompt:
          'Bé Gấu tô tranh xong, tay dính màu. Em bé đang ôm gấu bông trên ghế dài. Bé Gấu muốn ôm theo. Ba Gấu ở gần. Bé Gấu làm gì?',
        safeText: 'Rửa tay cùng Ba Gấu trước, rồi mới ôm gấu bông.',
        safeFeedback: 'Hay! Tay sạch rồi mới ôm đồ mềm.',
        unsafeChoices: [
          {
            text: 'Ôm gấu bông luôn, tay còn màu.',
            feedback: 'Tay bẩn thì rửa trước. Ba Gấu cùng con ra bồn nhé.',
          },
          {
            text: 'Lấy nước trong ly uống rửa tay trên bàn.',
            feedback: 'Rửa tay ở bồn cùng ba. Ly uống không dùng để rửa.',
          },
        ],
      },
      {
        id: 'kn-nha-l2-s5',
        context: 'Ba gọi ăn tối',
        prompt:
          'Ba Gấu gọi cả nhà ăn tối. Bé Gấu đang xếp hình trên bàn. Tay vừa cầm nhiều mảnh ghép. Bé Gấu làm gì?',
        safeText: 'Cất bộ ghép hình, rửa tay cùng ba, rồi ngồi ghế ăn.',
        safeFeedback: 'Tốt! Rửa tay trước bữa tối cùng ba mẹ.',
        unsafeChoices: [
          {
            text: 'Ngồi luôn vào bàn, không rửa tay.',
            feedback: 'Trước ăn thì rửa tay. Ba Gấu đi cùng con nhé.',
          },
          {
            text: 'Rửa nhanh một ngón tay rồi ăn.',
            feedback: 'Rửa cả hai tay cùng ba. Một lần ngắn là đủ.',
          },
        ],
      },
    ],
  },

  {
    id: 'kn-nha-l3',
    moduleId: 'nha-gon',
    gradeBand: 'mam-3-6',
    title: 'Dép ở cửa',
    objective: 'Trong nhà đi dép sạch; ra ngoài mang dép hoặc giày.',
    teacherPrompt:
      'Giày ngoài cửa, dép trong nhà. Khi ra sân hoặc cổng, bé mang dép. Không dọa — nhắc “đi dép nhé”.',
    parentNote:
      'Để kệ dép thấp cạnh cửa; ba mẹ làm mẫu cởi giày khi vào. Trò chơi chỉ ôn quy tắc, không thay việc mang dép thật khi ra ngoài.',
    situations: [
      {
        id: 'kn-nha-l3-s1',
        context: 'Vừa về nhà mang giày',
        prompt:
          'Bé Gấu vừa về nhà, vẫn đang mang giày ngoài trong phòng khách. Mẹ Gấu chỉ kệ giày ở cửa. Bé Gấu làm gì?',
        safeText: 'Cởi giày, để lên kệ cửa, mang dép trong nhà.',
        safeFeedback: 'Giỏi! Giày ở cửa, trong nhà đi dép.',
        unsafeChoices: [
          {
            text: 'Giữ giày, chạy vào phòng chơi.',
            feedback: 'Về nhà cởi giày lên kệ. Mẹ Gấu giúp con mang dép nhé.',
          },
          {
            text: 'Tuột giày, để giữa sàn không lên kệ.',
            feedback: 'Giày lên kệ cửa. Dép mang trong nhà nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l3-s2',
        context: 'Muốn ra sân chơi',
        prompt:
          'Bé Gấu đang đi dép trong nhà, bạn gọi ra sân nhà chơi. Ba Gấu mở cửa sân. Bé Gấu làm gì?',
        safeText: 'Đổi sang dép đi sân hoặc giày ngoài cùng Ba Gấu, rồi mới ra sân.',
        safeFeedback: 'Đúng rồi! Ra ngoài nhà mang dép hoặc giày.',
        unsafeChoices: [
          {
            text: 'Chạy ra sân chân trần.',
            feedback: 'Ra ngoài thì mang dép. Ba Gấu giúp con đi nhé.',
          },
          {
            text: 'Mang dép trong nhà ra sân, không đổi.',
            feedback: 'Ra sân dùng dép ngoài hoặc giày. Ba Gấu chọn cùng con nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l3-s3',
        context: 'Dép nằm giữa cửa',
        prompt:
          'Bé Gấu cởi dép giữa cửa, vào phòng chơi. Mẹ Gấu sắp đi qua với khay nước. Bé Gấu làm gì?',
        safeText: 'Quay lại, đặt dép vào kệ dép cạnh cửa.',
        safeFeedback: 'Hay! Dép về kệ, cửa không vướng.',
        unsafeChoices: [
          {
            text: 'Để dép giữa cửa, chơi tiếp.',
            feedback: 'Dép lên kệ dép. Mẹ Gấu cùng con đặt gọn nhé.',
          },
          {
            text: 'Đá dép sang góc tường.',
            feedback: 'Không để dép lung tung. Cất vào kệ nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l3-s4',
        context: 'Ra cổng lấy thư',
        prompt:
          'Có tiếng bấm chuông cổng. Ba Gấu nhờ Bé Gấu ra lấy thư. Bé Gấu đang đi dép trong nhà. Bé Gấu làm gì?',
        safeText: 'Mang dép ra cổng cùng Ba Gấu, hoặc đi giày ngoài ba đưa.',
        safeFeedback: 'Tốt! Ra cổng mang dép hoặc giày cùng ba.',
        unsafeChoices: [
          {
            text: 'Chạy ra cổng chân trần.',
            feedback: 'Ra cổng phải mang dép. Ba Gấu đi cùng con nhé.',
          },
          {
            text: 'Đứng trong nhà, nhờ ba mang hết.',
            feedback: 'Có thể nhờ ba, nhưng lần sau mang dép ra cùng ba nhé.',
          },
        ],
      },
      {
        id: 'kn-nha-l3-s5',
        context: 'Về nhà khi giày dính đất',
        prompt:
          'Bé Gấu vừa ra vườn, đế giày còn đất. Mẹ Gấu nhắc: “Giày bẩn đừng vào phòng.” Bé Gấu làm gì?',
        safeText: 'Cởi giày ở cửa, để kệ ngoài; mang dép sạch vào nhà.',
        safeFeedback: 'Giỏi! Giày bẩn ở cửa, trong nhà dép sạch.',
        unsafeChoices: [
          {
            text: 'Mang giày bẩn vào phòng ngủ.',
            feedback: 'Giày bẩn để ở cửa. Mẹ Gấu giúp con cởi và mang dép nhé.',
          },
          {
            text: 'Cởi giày giữa phòng, đi chân trần.',
            feedback: 'Cởi giày ở cửa, mang dép trong nhà nhé.',
          },
        ],
      },
    ],
  },
];
