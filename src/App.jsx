import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  MessageCircle,
  ClipboardCheck,
  BookOpen,
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  Send,
  Play,
  Pause,
  RotateCcw,
  Menu,
  X,
  HeartPulse,
  Info,
  Stethoscope,
  Calendar,
  Award,
  Smile,
  Droplets,
  HelpCircle,
  ArrowRight,
  CheckSquare,
  Square,
  RefreshCw,
  User,
  Bot
} from 'lucide-react';

// ============================================================================
// DỮ LIỆU NỘI DUNG TIẾNG VIỆT CHUẨN Y KHOA & DỄ HIỂU
// ============================================================================

const ORAL_CARE_GUIDES = [
  {
    id: 'brushing',
    title: 'Chải răng đúng cách',
    shortDesc: 'Kỹ thuật Bass cải tiến chuẩn nha khoa trong 2 phút',
    badge: 'Quan trọng nhất',
    iconName: 'brush',
    steps: [
      {
        step: 1,
        title: 'Đặt bàn chải nghiêng 45 độ',
        desc: 'Đặt lông bàn chải hướng về phía đường viền nướu một góc 45 độ để làm sạch cả mặt răng và khe nướu.'
      },
      {
        step: 2,
        title: 'Chải nhẹ nhàng theo chuyển động tròn/rung nhẹ',
        desc: 'Di chuyển bàn chải nhẹ nhàng theo vòng tròn nhỏ hoặc rung nhẹ tại chỗ rồi hất về phía mặt nhai. Tuyệt đối không chà ngang quá mạnh.'
      },
      {
        step: 3,
        title: 'Làm sạch đủ 3 mặt răng',
        desc: 'Chải lần lượt mặt ngoài, mặt trong (đặt dọc bàn chải cho răng cửa) và mặt nhai của cả hàm trên lẫn hàm dưới.'
      },
      {
        step: 4,
        title: 'Đảm bảo đủ thời gian 2 phút',
        desc: 'Chia khoang miệng thành 4 vùng (trên trái, trên phải, dưới trái, dưới phải), dành 30 giây cho mỗi vùng.'
      }
    ],
    tip: 'Tránh súc miệng lại quá nhiều nước ngay sau khi đánh răng để giữ lại lớp Fluoride bảo vệ men răng.'
  },
  {
    id: 'flossing',
    title: 'Sử dụng chỉ nha khoa',
    shortDesc: 'Làm sạch 40% bề mặt kẽ răng mà bàn chải bỏ sót',
    badge: 'Mỗi tối',
    iconName: 'floss',
    steps: [
      {
        step: 1,
        title: 'Lấy đoạn chỉ dài khoảng 45cm',
        desc: 'Quấn hai đầu chỉ vào hai ngón tay giữa, chừa lại khoảng 3–5cm ở giữa và giữ căng bằng ngón cái và ngón trỏ.'
      },
      {
        step: 2,
        title: 'Đưa chỉ nhẹ nhàng qua kẽ răng',
        desc: 'Kéo chỉ qua lại nhẹ nhàng theo hình zíc-zắc để lọt qua điểm tiếp xúc giữa hai răng, tránh ấn mạnh làm bật chỉ vào nướu.'
      },
      {
        step: 3,
        title: 'Ôm sát thân răng hình chữ C',
        desc: 'Uốn cong sợi chỉ ôm sát một bên mặt răng, trượt nhẹ nhàng lên xuống từ dưới đường viền nướu lên mặt nhai.'
      },
      {
        step: 4,
        title: 'Dùng đoạn chỉ sạch cho từng kẽ răng',
        desc: 'Chuyển sang mặt răng bên cạnh rồi nới đoạn chỉ sạch mới khi chuyển sang kẽ răng tiếp theo.'
      }
    ],
    tip: 'Nên dùng chỉ nha khoa TRƯỚC khi chải răng để kem đánh răng chứa Fluoride dễ dàng len lỏi vào các kẽ răng.'
  },
  {
    id: 'tongue',
    title: 'Vệ sinh lưỡi hằng ngày',
    shortDesc: 'Loại bỏ mảng bám vi khuẩn gây hôi miệng hiệu quả',
    badge: 'Giữ hơi thở thơm',
    iconName: 'tongue',
    steps: [
      {
        step: 1,
        title: 'Chuẩn bị dụng cụ cạo lưỡi',
        desc: 'Sử dụng dụng cụ cạo lưỡi chuyên dụng bằng nhựa y khoa hoặc mặt sau của đầu bàn chải có rãnh chải lưỡi.'
      },
      {
        step: 2,
        title: 'Đặt dụng cụ ở phần giữa hoặc sau lưỡi',
        desc: 'Thè lưỡi nhẹ nhàng, đặt dụng cụ ở vùng thoải mái nhất (không đưa quá sâu gây phản xạ buồn nôn).'
      },
      {
        step: 3,
        title: 'Kéo nhẹ nhàng từ trong ra ngoài',
        desc: 'Kéo một đường dứt khoát nhưng lực thật nhẹ từ gốc lưỡi hướng ra đầu lưỡi. Rửa sạch dụng cụ sau mỗi lần kéo.'
      },
      {
        step: 4,
        title: 'Súc miệng sạch với nước',
        desc: 'Lặp lại 2–3 lần cho đến khi bề mặt lưỡi sạch rêu trắng, sau đó súc miệng lại với nước sạch.'
      }
    ],
    tip: 'Bề mặt gai lưỡi rất mềm, chỉ cần dùng lực nhẹ nhàng 1 lần/ngày vào buổi sáng để tránh làm trầy xước vị giác.'
  },
  {
    id: 'tools',
    title: 'Chọn bàn chải & kem đánh răng',
    shortDesc: 'Lựa chọn phù hợp theo từng độ tuổi và tình trạng răng',
    badge: 'Cá nhân hóa',
    iconName: 'tools',
    steps: [
      {
        step: 1,
        title: 'Tiêu chí chọn bàn chải chuẩn',
        desc: 'Chọn bàn chải lông siêu mềm (Ultra Soft/Soft), đầu bàn chải thuôn nhỏ để dễ tiếp cận răng hàm trong cùng. Thay mới mỗi 3 tháng.'
      },
      {
        step: 2,
        title: 'Trẻ em dưới 6 tuổi',
        desc: 'Dùng bàn chải đầu nhỏ, tay cầm chống trượt. Kem đánh răng chứa Fluoride nồng độ thấp (500–1000 ppm), lượng bằng hạt gạo (<3 tuổi) hoặc hạt đậu (3–6 tuổi).'
      },
      {
        step: 3,
        title: 'Người trưởng thành & thanh thiếu niên',
        desc: 'Sử dụng kem đánh răng chứa Fluoride từ 1350–1500 ppm để tái khoáng men răng và ngăn ngừa sâu răng tối ưu.'
      },
      {
        step: 4,
        title: 'Răng nhạy cảm hoặc niềng răng',
        desc: 'Răng ê buốt nên chọn kem chứa Potassium Nitrate hoặc Arginine. Người niềng răng cần kết hợp bàn chải rãnh chữ V và máy tăm nước.'
      }
    ],
    tip: 'Nếu lông bàn chải bị tòe ra trước 3 tháng, đó là dấu hiệu bạn đang chải răng với lực quá mạnh!'
  },
  {
    id: 'routine',
    title: 'Thói quen chăm sóc hằng ngày',
    shortDesc: 'Xây dựng lịch trình bảo vệ nụ cười bền vững 24/7',
    badge: 'Checklist tương tác',
    iconName: 'routine',
    steps: [],
    tip: 'Duy trì đều đặn mỗi ngày giúp giảm tới 80% nguy cơ mắc các bệnh lý sâu răng và viêm nha chu.'
  }
];

const DAILY_CHECKLIST_ITEMS = [
  { id: 'morning_brush', period: 'Buổi sáng', text: 'Chải răng đủ 2 phút với kem đánh răng chứa Fluoride' },
  { id: 'tongue_clean', period: 'Buổi sáng', text: 'Làm sạch bề mặt lưỡi nhẹ nhàng để hơi thở thơm mát' },
  { id: 'drink_water', period: 'Trong ngày', text: 'Uống đủ nước lọc sau bữa ăn để trung hòa axit trong miệng' },
  { id: 'limit_sugar', period: 'Trong ngày', text: 'Hạn chế đồ ngọt, nước có gas và không ăn vặt khuya' },
  { id: 'night_floss', period: 'Buổi tối', text: 'Dùng chỉ nha khoa làm sạch toàn bộ kẽ răng trước khi ngủ' },
  { id: 'night_brush', period: 'Buổi tối', text: 'Chải răng buổi tối kỹ lưỡng (bước quan trọng nhất trong ngày)' }
];

const DENTAL_KNOWLEDGE_TOPICS = [
  {
    id: 'cavity',
    title: 'Sâu răng',
    category: 'Bệnh lý phổ biến',
    color: 'blue',
    summary: 'Tổn thương mất mô cứng của răng do vi khuẩn phân hủy đường tạo axit.',
    overview:
      'Sâu răng là tình trạng bề mặt men răng và ngà răng bị phá hủy dần dần tạo thành các lỗ nhỏ li ti hoặc hốc lớn. Nguyên nhân chính là vi khuẩn trong mảng bám chuyển hóa đường và tinh bột từ thức ăn thành axit làm xói mòn khoáng chất của răng.',
    symptoms: [
      'Xuất hiện đốm trắng đục, vết ố nâu hoặc lỗ đen trên bề mặt hoặc rãnh răng.',
      'Ê buốt nhẹ khi ăn đồ ngọt, uống nước lạnh hoặc nóng.',
      'Thức ăn thường xuyên bị giắt vào một vị trí kẽ răng hoặc hố rãnh.',
      'Đau nhức răng tự phát hoặc đau tăng lên khi nhai (khi lỗ sâu tiến sát tủy).'
    ],
    prevention: [
      'Chải răng ít nhất 2 lần/ngày bằng kem đánh răng có chứa Fluoride.',
      'Hạn chế ăn vặt nhiều đường, bánh kẹo dẻo và nước ngọt có gas.',
      'Sử dụng chỉ nha khoa mỗi tối để ngăn ngừa sâu răng vùng kẽ.',
      'Trám bít hố rãnh dự phòng cho trẻ em và lấy cao răng định kỳ 6 tháng/lần.'
    ],
    whenToSeeDentist:
      'Đi khám ngay khi thấy vết đổi màu bất thường trên răng, lỗ sâu nhỏ hoặc có cảm giác ê buốt thoáng qua. Điều trị sớm giúp bảo tồn răng thật và tránh phải điều trị tủy.'
  },
  {
    id: 'gingivitis',
    title: 'Viêm nướu (Viêm lợi)',
    category: 'Bệnh lý mô mềm',
    color: 'sky',
    summary: 'Giai đoạn đầu của bệnh lý nha chu với biểu hiện nướu sưng đỏ, dễ chảy máu.',
    overview:
      'Viêm nướu là tình trạng phản ứng viêm ở phần mô nướu bao quanh chân răng do sự tích tụ của mảng bám vi khuẩn và cao răng (vôi răng) dọc theo đường viền nướu. Tin vui là viêm nướu có thể hồi phục hoàn toàn nếu được chăm sóc đúng cách.',
    symptoms: [
      'Nướu chuyển từ màu hồng nhạt săn chắc sang màu đỏ sẫm, sưng phồng.',
      'Dễ chảy máu khi chải răng, dùng chỉ nha khoa hoặc cắn trái cây cứng.',
      'Hơi thở có mùi khó chịu kéo dài dù đã đánh răng.',
      'Nướu mềm, hơi đau nhẹ khi chạm vào nhưng răng chưa bị lung lay.'
    ],
    prevention: [
      'Lấy cao răng (cạo vôi răng) định kỳ tại phòng khám nha khoa mỗi 6 tháng.',
      'Chải răng đúng kỹ thuật Bass cải tiến để làm sạch nhẹ nhàng viền nướu.',
      'Kết hợp dùng chỉ nha khoa hằng ngày để loại bỏ mảng bám kẽ răng.',
      'Bổ sung đầy đủ Vitamin C và uống đủ nước mỗi ngày.'
    ],
    whenToSeeDentist:
      'Nếu tình trạng chảy máu chân răng kéo dài hơn 5–7 ngày dù đã vệ sinh răng miệng kỹ và nhẹ nhàng, bạn nên đến nha sĩ để làm sạch cao răng chuyên sâu.'
  },
  {
    id: 'periodontitis',
    title: 'Viêm nha chu',
    category: 'Cần lưu ý đặc biệt',
    color: 'indigo',
    summary: 'Nhiễm trùng nghiêm trọng phá hủy mô nâng đỡ và xương ổ răng.',
    overview:
      'Viêm nha chu là biến chứng tiến triển từ viêm nướu không được điều trị kịp thời. Vi khuẩn xâm nhập sâu xuống dưới nướu tạo thành các túi nha chu, dần dần phá hủy dây chằng nha chu và tiêu xương ổ răng nâng đỡ răng.',
    symptoms: [
      'Nướu sưng đỏ, tụt nướu làm thân răng trông dài ra bất thường.',
      'Có mủ chảy ra ở kẽ giữa răng và nướu khi ấn nhẹ.',
      'Răng bị lung lay, thưa dần hoặc thay đổi khớp cắn khi nhai.',
      'Hơi thở hôi nặng và cảm giác đau âm ỉ vùng nướu.'
    ],
    prevention: [
      'Điều trị triệt để ngay từ giai đoạn viêm nướu nhẹ.',
      'Thăm khám nha khoa định kỳ 3–6 tháng/lần để kiểm soát túi nha chu.',
      'Không hút thuốc lá (yếu tố làm tăng nguy cơ viêm nha chu gấp nhiều lần).',
      'Kiểm soát tốt đường huyết nếu người bệnh mắc đái tháo đường.'
    ],
    whenToSeeDentist:
      'Cần đến gặp bác sĩ nha khoa càng sớm càng tốt khi phát hiện tụt nướu, chảy mủ chân răng hoặc răng có dấu hiệu lung lay để ngăn ngừa nguy cơ mất răng vĩnh viễn.'
  },
  {
    id: 'sensitivity',
    title: 'Ê buốt răng',
    category: 'Triệu chứng thường gặp',
    color: 'cyan',
    summary: 'Cảm giác buốt nhói ngắn khi răng tiếp xúc với kích thích nhiệt độ hoặc chua ngọt.',
    overview:
      'Ê buốt răng (quá cảm ngà) xảy ra khi lớp men răng bên ngoài bị mòn hoặc nướu bị tụt, làm lộ lớp ngà răng bên dưới. Hàng ngàn ống ngà li ti dẫn truyền trực tiếp kích thích nóng, lạnh, chua, ngọt vào dây thần kinh bên trong tủy răng.',
    symptoms: [
      'Cơn buốt nhói đột ngột, ngắn ngủi khi uống nước đá, ăn kem hoặc uống trà nóng.',
      'Nhạy cảm khi ăn đồ chua (cam, chanh), đồ quá ngọt hoặc hít phải gió lạnh.',
      'Ê nhẹ khi chải răng ở vùng cổ răng gần viền nướu.',
      'Cơn ê buốt biến mất ngay sau khi ngừng tiếp xúc với tác nhân kích thích.'
    ],
    prevention: [
      'Sử dụng bàn chải lông siêu mềm và chải răng nhẹ nhàng, tránh chà ngang cổ răng.',
      'Hạn chế thực phẩm, đồ uống có tính axit cao; dùng ống hút khi uống nước chua.',
      'Chờ ít nhất 30 phút sau khi ăn đồ chua rồi mới chải răng.',
      'Dùng kem đánh răng chuyên biệt dành cho răng nhạy cảm hằng ngày.'
    ],
    whenToSeeDentist:
      'Nên đi khám nếu tình trạng ê buốt kéo dài trên 2 tuần không giảm dù đã đổi kem đánh răng, hoặc cơn đau kéo dài âm ỉ sau khi kích thích đã hết (dấu hiệu viêm tủy).'
  },
  {
    id: 'halitosis',
    title: 'Hôi miệng',
    category: 'Chăm sóc giao tiếp',
    color: 'teal',
    summary: 'Mùi hơi thở khó chịu xuất phát chủ yếu từ vi khuẩn kỵ khí trong khoang miệng.',
    overview:
      'Khoảng 85–90% nguyên nhân gây hôi miệng bắt nguồn trực tiếp từ khoang miệng. Khi thức ăn thừa đọng lại ở kẽ răng, rãnh lưỡi hoặc túi nướu, vi khuẩn phân hủy protein và giải phóng các hợp chất lưu huỳnh dễ bay hơi gây mùi khó chịu.',
    symptoms: [
      'Hơi thở có mùi hôi rõ rệt vào buổi sáng thức dậy hoặc khi nói chuyện gần.',
      'Bề mặt lưỡi có lớp rêu trắng hoặc vàng dày.',
      'Cảm giác khô miệng, nước bọt quánh, vị chua hoặc kim loại trong miệng.',
      'Thường đi kèm với mảng bám cao răng hoặc chảy máu nướu.'
    ],
    prevention: [
      'Vệ sinh lưỡi hằng ngày kết hợp chải răng và dùng chỉ nha khoa.',
      'Uống đủ 1.5 – 2 lít nước mỗi ngày để kích thích tiết nước bọt làm sạch tự nhiên.',
      'Nhai kẹo cao su không đường chứa Xylitol sau bữa ăn khi không tiện chải răng.',
      'Hạn chế thực phẩm nặng mùi (tỏi, hành sống), cà phê và thuốc lá.'
    ],
    whenToSeeDentist:
      'Nếu đã vệ sinh răng, lưỡi và dùng chỉ nha khoa đúng cách trong 1–2 tuần mà hơi thở vẫn có mùi, hãy đi khám nha khoa để loại trừ sâu răng ẩn, cao răng dưới nướu hoặc răng khôn mọc lệch.'
  },
  {
    id: 'prevention',
    title: 'Phòng ngừa bệnh lý răng miệng',
    category: 'Chăm sóc chủ động',
    color: 'emerald',
    summary: 'Chiến lược bảo vệ toàn diện giúp duy trì hàm răng khỏe mạnh suốt đời.',
    overview:
      'Phòng bệnh luôn nhẹ nhàng, tiết kiệm và hiệu quả hơn rất nhiều so với chữa bệnh. Một chế độ chăm sóc chủ động kết hợp giữa vệ sinh tại nhà đúng chuẩn và thăm khám nha khoa định kỳ sẽ bảo vệ toàn diện cả răng lẫn mô nướu.',
    symptoms: [
      'Răng khỏe mạnh có bề mặt trơn láng, không lỗ sâu hay vết ố đen.',
      'Nướu có màu hồng san hô nhạt, săn chắc, ôm sát cổ răng và không chảy máu.',
      'Hơi thở tự nhiên, không đau nhức hay ê buốt khi ăn nhai.',
      'Khớp cắn cân đối, ăn nhai thoải mái ở cả hai bên hàm.'
    ],
    prevention: [
      'Áp dụng quy tắc vàng 2-2-2: Chải răng 2 lần/ngày, mỗi lần 2 phút, khám nha sĩ 2 lần/năm.',
      'Kết hợp bộ 3 làm sạch: Bàn chải lông mềm + Chỉ nha khoa + Dụng cụ vệ sinh lưỡi.',
      'Ăn thực phẩm giàu Canxi, Phốt pho, Vitamin D (sữa, phô mai, cá, rau xanh) giúp men răng chắc khỏe.',
      'Đeo hàm bảo vệ khi chơi thể thao đối kháng hoặc có thói quen nghiến răng khi ngủ.'
    ],
    whenToSeeDentist:
      'Duy trì lịch khám tổng quát và lấy cao răng định kỳ mỗi 6 tháng/lần ngay cả khi răng không có bất kỳ dấu hiệu đau nhức nào.'
  }
];

const SYMPTOM_QUESTIONS = [
  {
    id: 'q1',
    question: 'Bạn có đang gặp tình trạng đau nhức răng không?',
    subtitle: 'Đánh giá cảm giác đau khi nhai hoặc đau tự nhiên',
    options: [
      { label: 'Không đau nhức, ăn nhai hoàn toàn bình thường', score: 0, tag: null },
      { label: 'Chỉ hơi nhói nhẹ thoáng qua khi nhai trúng thức ăn cứng/ngọt', score: 1, tag: 'Nhạy cảm nhẹ khi nhai' },
      { label: 'Đau âm ỉ kéo dài hoặc đau nhói dữ dội, nhất là về ban đêm', score: 3, tag: 'Đau nhức răng kéo dài/về đêm' }
    ]
  },
  {
    id: 'q2',
    question: 'Nướu (lợi) của bạn có bị chảy máu hoặc sưng đỏ không?',
    subtitle: 'Quan sát khi đánh răng, dùng chỉ nha khoa hoặc soi gương',
    options: [
      { label: 'Nướu hồng hào, săn chắc, không chảy máu', score: 0, tag: null },
      { label: 'Thỉnh thoảng rỉ ít máu khi chải răng mạnh hoặc dùng chỉ nha khoa', score: 1, tag: 'Chảy máu nướu nhẹ khi vệ sinh' },
      { label: 'Nướu sưng đỏ rõ rệt, thường xuyên chảy máu hoặc có dấu hiệu tụt nướu', score: 3, tag: 'Nướu sưng đỏ, chảy máu thường xuyên' }
    ]
  },
  {
    id: 'q3',
    question: 'Răng bạn có bị ê buốt khi ăn uống đồ nóng, lạnh hoặc chua ngọt?',
    subtitle: 'Kiểm tra độ nhạy cảm của men răng và ngà răng',
    options: [
      { label: 'Không hề ê buốt', score: 0, tag: null },
      { label: 'Ê buốt thoáng qua vài giây rồi hết ngay', score: 1, tag: 'Ê buốt răng thoáng qua' },
      { label: 'Ê buốt buốt tận óc và kéo dài âm ỉ sau khi ăn uống', score: 2, tag: 'Ê buốt răng mức độ nặng' }
    ]
  },
  {
    id: 'q4',
    question: 'Bạn có phát hiện lỗ sâu, vết đổi màu đen hoặc mảng bám cứng trên răng?',
    subtitle: 'Quan sát các rãnh mặt nhai và vùng cổ răng sát viền nướu',
    options: [
      { label: 'Bề mặt răng sạch sẽ, không thấy lỗ sâu hay vết ố bất thường', score: 0, tag: null },
      { label: 'Có mảng bám vàng cứng ở cổ răng (cao răng) hoặc vết ố nhỏ', score: 1, tag: 'Tích tụ cao răng / vết ố men răng' },
      { label: 'Nhìn thấy rõ lỗ sâu đen, răng sứt mẻ hoặc giắt thức ăn thường xuyên', score: 3, tag: 'Có lỗ sâu răng / sứt mẻ răng' }
    ]
  },
  {
    id: 'q5',
    question: 'Bạn có cảm thấy hơi thở có mùi khó chịu kéo dài không?',
    subtitle: 'Đánh giá tình trạng vệ sinh khoang miệng và lưỡi',
    options: [
      { label: 'Hơi thở bình thường sau khi vệ sinh răng miệng', score: 0, tag: null },
      { label: 'Thỉnh thoảng có mùi nhẹ khi khô miệng hoặc quên vệ sinh lưỡi', score: 1, tag: 'Hơi thở có mùi nhẹ do khô miệng/rêu lưỡi' },
      { label: 'Hơi thở hôi dai dẳng dù đã đánh răng kỹ nhiều lần trong ngày', score: 2, tag: 'Hôi miệng dai dẳng' }
    ]
  },
  {
    id: 'q6',
    question: 'Bạn có cảm thấy răng nào bị lung lay hoặc vùng nướu có mụn mủ không?',
    subtitle: 'Dấu hiệu quan trọng liên quan đến mô nâng đỡ và chân răng',
    options: [
      { label: 'Tất cả các răng đều chắc chắn, không có sưng mủ', score: 0, tag: null },
      { label: 'Cảm giác hơi tức nhẹ một vùng răng (như vùng răng khôn)', score: 2, tag: 'Căng tức vùng răng hàm / răng khôn' },
      { label: 'Có răng lung lay hoặc xuất hiện nốt sưng/mủ ở nướu', score: 4, tag: 'Răng lung lay hoặc sưng mủ nướu' }
    ]
  },
  {
    id: 'q7',
    question: 'Lần gần nhất bạn đi khám nha khoa và lấy cao răng là khi nào?',
    subtitle: 'Khuyến nghị chuẩn y khoa là 6 tháng/lần',
    options: [
      { label: 'Trong vòng 6 tháng trở lại đây', score: 0, tag: null },
      { label: 'Từ 6 tháng đến 1 năm trước', score: 1, tag: 'Đã đến hạn kiểm tra định kỳ 6 tháng' },
      { label: 'Hơn 1 năm rồi chưa đi khám (hoặc chưa từng đi khám)', score: 2, tag: 'Trên 1 năm chưa kiểm tra nha khoa' }
    ]
  }
];

const QUICK_AI_PROMPTS = [
  'Làm sao để hết ê buốt răng khi uống nước lạnh?',
  'Tại sao đánh răng hay bị chảy máu chân răng?',
  'Bé 3 tuổi nên dùng kem đánh răng như thế nào?',
  'Hướng dẫn dùng chỉ nha khoa đúng cách không đau nướu?'
];

// ============================================================================
// COMPONENT LOGO DENTALCARE AI (SVG TÙY CHỈNH)
// ============================================================================
const DentalLogo = ({ size = 'md' }) => {
  const dimensions = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className={`${dimensions} rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-md shadow-blue-200 relative`}>
        <svg viewBox="0 0 36 36" className="w-6 h-6 text-white fill-current">
          <path d="M18 5C13.5 5 9.5 7.5 9.5 12.5C9.5 15.8 11 18.2 11.8 21.5C12.5 24.5 12.8 30 15.2 30C17 30 17.3 25.5 18 25.5C18.7 25.5 19 30 20.8 30C23.2 30 23.5 24.5 24.2 21.5C25 18.2 26.5 15.8 26.5 12.5C26.5 7.5 22.5 5 18 5Z" />
        </svg>
        <span className="absolute -top-1 -right-1 bg-white text-blue-600 rounded-full p-0.5 shadow-sm">
          <Sparkles className="w-3 h-3 fill-blue-500" />
        </span>
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-lg sm:text-xl tracking-tight text-slate-900 leading-none">
          DentalCare <span className="text-blue-600">AI</span>
        </span>
        <span className="text-[11px] font-medium text-sky-600 tracking-wide mt-0.5">
          Trợ lý nha khoa thông minh
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENT MINH HỌA NHA KHOA HERO (SVG TRỰC QUAN)
// ============================================================================
const HeroDentalIllustration = () => (
  <div className="relative w-full max-w-md mx-auto">
    {/* Vòng hào quang nền */}
    <div className="absolute inset-0 bg-gradient-to-tr from-sky-200/70 via-blue-100/60 to-white rounded-full blur-2xl transform scale-95" />

    <div className="relative bg-white/90 backdrop-blur-sm border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-xl shadow-sky-100/80">
      {/* Thẻ trạng thái nổi góc trên */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-full">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold text-sky-800">AI Nha khoa sẵn sàng hỗ trợ</span>
        </div>
        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
          Chuẩn y khoa 2-2-2
        </span>
      </div>

      {/* Hình minh họa chiếc răng vui vẻ + khiên bảo vệ */}
      <div className="flex justify-center my-4">
        <svg viewBox="0 0 240 200" className="w-56 h-48 drop-shadow-sm">
          <defs>
            <linearGradient id="toothGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e0f2fe" />
            </linearGradient>
            <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>

          {/* Vòng tròn trang trí */}
          <circle cx="120" cy="100" r="82" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="120" cy="100" r="64" fill="#e0f2fe" opacity="0.5" />

          {/* Chiếc răng chính */}
          <path
            d="M120 36C93 36 72 52 72 80C72 99 80 113 85 132C89 149 91 174 104 174C114 174 116 148 120 148C124 148 126 174 136 174C149 174 151 149 155 132C160 113 168 99 168 80C168 52 147 36 120 36Z"
            fill="url(#toothGrad)"
            stroke="#0284c7"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Ánh bóng men răng */}
          <path
            d="M87 68C89 56 98 48 110 46"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Khuôn mặt thân thiện trên răng */}
          <circle cx="105" cy="86" r="4" fill="#0f172a" />
          <circle cx="135" cy="86" r="4" fill="#0f172a" />
          <circle cx="106.5" cy="84.5" r="1.3" fill="#ffffff" />
          <circle cx="136.5" cy="84.5" r="1.3" fill="#ffffff" />
          {/* Má hồng */}
          <ellipse cx="96" cy="94" rx="5" ry="3" fill="#fda4af" opacity="0.65" />
          <ellipse cx="144" cy="94" rx="5" ry="3" fill="#fda4af" opacity="0.65" />
          {/* Nụ cười */}
          <path
            d="M111 97C114 103 126 103 129 97"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Khiên bảo vệ AI góc phải dưới */}
          <g transform="translate(148, 114)">
            <path
              d="M24 4L42 11V25C42 37 34 46 24 50C14 46 6 37 6 25V11L24 4Z"
              fill="url(#shieldGrad)"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <path
              d="M17 26L22 31L32 20"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Ngôi sao lấp lánh */}
          <path
            d="M54 52L57 59L64 62L57 65L54 72L51 65L44 62L51 59L54 52Z"
            fill="#38bdf8"
          />
          <path
            d="M184 44L186 49L191 51L186 53L184 58L182 53L177 51L182 49L184 44Z"
            fill="#2563eb"
          />
        </svg>
      </div>

      {/* 2 thẻ thông số nhỏ bên dưới */}
      <div className="grid grid-cols-2 gap-3 mt-2">
        <div className="bg-sky-50/80 border border-sky-100 rounded-2xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Thời gian chuẩn</p>
            <p className="text-sm font-bold text-slate-800">2 phút / lần chải</p>
          </div>
        </div>
        <div className="bg-sky-50/80 border border-sky-100 rounded-2xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Kiến thức chuẩn</p>
            <p className="text-sm font-bold text-slate-800">Mọi lứa tuổi</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// COMPONENT BỘ ĐẾM GIỜ CHẢI RĂNG 2 PHÚT TƯƠNG TÁC
// ============================================================================
const BrushingTimer = () => {
  const TOTAL_SECONDS = 120; // 2 phút = 120 giây
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, secondsLeft]);

  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60);
    const remSecs = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(remSecs).padStart(2, '0')}`;
  };

  // Xác định vùng hàm hiện tại mỗi 30 giây
  const getCurrentQuadrant = () => {
    if (secondsLeft === 0) return 'Hoàn thành xuất sắc! Hàm răng đã sạch bóng ✨';
    if (secondsLeft > 90) return 'Vùng 1/4: Hàm trên bên phải (mặt ngoài & trong)';
    if (secondsLeft > 60) return 'Vùng 2/4: Hàm trên bên trái (mặt ngoài & trong)';
    if (secondsLeft > 30) return 'Vùng 3/4: Hàm dưới bên trái (đừng quên mặt nhai)';
    return 'Vùng 4/4: Hàm dưới bên phải (chải kỹ răng hàm cuối)';
  };

  const progressPercent = ((TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS) * 100;

  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-200 rounded-2xl p-5 sm:p-6 mt-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full mb-2">
            <Clock className="w-3.5 h-3.5" /> Công cụ thực hành tại nhà
          </div>
          <h4 className="text-lg font-bold text-slate-900">
            Đồng hồ đếm ngược chải răng 2 phút
          </h4>
          <p className="text-sm text-slate-600 mt-1">{getCurrentQuadrant()}</p>
        </div>

        <div className="flex items-center gap-4 self-start sm:self-center">
          <div className="bg-white border-2 border-blue-200 rounded-2xl px-5 py-3 text-center shadow-sm min-w-[116px]">
            <span className="text-3xl font-extrabold font-mono text-blue-600">
              {formatTime(secondsLeft)}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                if (secondsLeft === 0) setSecondsLeft(TOTAL_SECONDS);
                setIsRunning(!isRunning);
              }}
              className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all shadow-sm cursor-pointer"
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4" /> Tạm dừng
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> {secondsLeft === 0 ? 'Chải lại' : 'Bắt đầu'}
                </>
              )}
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(TOTAL_SECONDS);
              }}
              className="flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-medium text-xs transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Đặt lại
            </button>
          </div>
        </div>
      </div>

      {/* Thanh tiến trình 4 vùng hàm */}
      <div className="mt-4">
        <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-sky-100">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="grid grid-cols-4 text-[11px] font-medium text-slate-500 mt-1.5 text-center">
          <span className={secondsLeft <= 120 && secondsLeft > 90 && isRunning ? 'text-blue-600 font-bold' : ''}>
            0:00 - Trên phải
          </span>
          <span className={secondsLeft <= 90 && secondsLeft > 60 && isRunning ? 'text-blue-600 font-bold' : ''}>
            0:30 - Trên trái
          </span>
          <span className={secondsLeft <= 60 && secondsLeft > 30 && isRunning ? 'text-blue-600 font-bold' : ''}>
            1:00 - Dưới trái
          </span>
          <span className={secondsLeft <= 30 && secondsLeft > 0 && isRunning ? 'text-blue-600 font-bold' : ''}>
            1:30 - Dưới phải
          </span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// HÀM ĐỊNH DẠNG VĂN BẢN CHATBOT AI (HIỂN THỊ IN ĐẬM & DANH SÁCH RÕ RÀNG)
// ============================================================================
const FormattedMessageText = ({ text }) => {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-sm sm:text-[15px] leading-relaxed">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={index} className="h-1" />;

        // Xử lý in đậm **text**
        const renderBold = (str) => {
          const parts = str.split(/(\*\*.*?\*\*)/g);
          return parts.map((part, idx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={idx} className="font-semibold text-slate-900">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          });
        };

        if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ')) {
          return (
            <div key={index} className="flex items-start gap-2 pl-1">
              <span className="text-blue-500 font-bold mt-0.5">•</span>
              <span>{renderBold(trimmed.slice(2))}</span>
            </div>
          );
        }

        return <p key={index}>{renderBold(line)}</p>;
      })}
    </div>
  );
};

// ============================================================================
// ỨNG DỤNG CHÍNH: DENTALCARE AI
// ============================================================================
export default function App() {
  // Điều hướng các trang chính: 'home' | 'guide' | 'knowledge' | 'chat' | 'quiz'
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // State cho mục Hướng dẫn chăm sóc
  const [selectedGuideId, setSelectedGuideId] = useState('brushing');
  const [checkedRoutineIds, setCheckedRoutineIds] = useState(['morning_brush', 'drink_water']);

  // State cho mục Kiến thức nha khoa
  const [selectedTopicId, setSelectedTopicId] = useState('cavity');

  // State cho Chatbot AI
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Xin chào! Tôi là **DentalCare AI** – trợ lý chăm sóc sức khỏe răng miệng của bạn.\n\nBạn có thể hỏi tôi về cách chải răng đúng chuẩn, chọn kem đánh răng theo độ tuổi, hoặc tìm hiểu các dấu hiệu như ê buốt răng, chảy máu chân răng, hôi miệng...\n\n*Lưu ý: Tôi chỉ cung cấp thông tin giáo dục sức khỏe và không thay thế chẩn đoán của bác sĩ nha khoa.*'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const chatEndRef = useRef(null);

  // State cho Kiểm tra dấu hiệu răng miệng (Quiz)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Cuộn lên đầu trang khi chuyển tab
  const navigateTo = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tự động cuộn khung chat xuống tin nhắn mới nhất
  useEffect(() => {
    if (activeTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isAiTyping, activeTab]);

  // Xử lý tích chọn checklist thói quen hằng ngày
  const toggleRoutineCheck = (id) => {
    setCheckedRoutineIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Phản hồi dự phòng thông minh nếu mất kết nối API
  const getFallbackAiResponse = (question) => {
    const q = question.toLowerCase();
    if (q.includes('ê buốt') || q.includes('lạnh') || q.includes('nhạy cảm')) {
      return 'Tình trạng **ê buốt răng** thường xảy ra khi men răng bị mòn hoặc tụt nướu làm lộ ngà răng:\n- **Chăm sóc tại nhà:** Đổi sang bàn chải lông siêu mềm, chải răng nhẹ nhàng theo vòng tròn, dùng kem đánh răng dành riêng cho răng nhạy cảm (chứa Potassium Nitrate hoặc Arginine).\n- **Thói quen ăn uống:** Hạn chế đồ quá chua, nước ngọt có gas và không chải răng ngay lập tức sau khi ăn đồ chua (nên đợi 30 phút).\n- **Khi nào cần đi khám:** Nếu cơn ê buốt kéo dài trên 2 tuần hoặc buốt âm ỉ không dứt, bạn nên đến nha sĩ kiểm tra để loại trừ sâu răng hoặc mòn cổ răng.';
    }
    if (q.includes('chảy máu') || q.includes('nướu') || q.includes('lợi')) {
      return '**Chảy máu chân răng** khi đánh răng thường là dấu hiệu sớm của **viêm nướu** do mảng bám và cao răng tích tụ ở viền nướu:\n- **Cách xử lý đúng:** Đừng ngừng chải răng! Hãy dùng bàn chải lông mềm chải nhẹ nhàng góc 45 độ vào đường viền nướu kết hợp dùng chỉ nha khoa mỗi tối.\n- **Làm sạch chuyên sâu:** Bạn nên đặt lịch lấy cao răng (cạo vôi răng) tại phòng khám nha khoa để loại bỏ hoàn toàn ổ vi khuẩn gây viêm.\n- *Lưu ý: Nếu chảy máu kèm sưng mủ hoặc lung lay răng, hãy đi khám nha sĩ sớm.*';
    }
    if (q.includes('bé') || q.includes('trẻ') || q.includes('3 tuổi') || q.includes('con')) {
      return 'Đối với **trẻ nhỏ (đặc biệt giai đoạn 3 tuổi)**, việc chăm sóc răng sữa rất quan trọng để giữ chỗ cho răng vĩnh viễn:\n- **Kem đánh răng:** Chọn kem đánh răng dành riêng cho trẻ em có hàm lượng Fluoride từ **500 – 1000 ppm**.\n- **Liều lượng:** Lấy một lượng nhỏ bằng **hạt đậu xanh** và hướng dẫn bé nhổ bọt sau khi chải.\n- **Hỗ trợ từ phụ huynh:** Cha mẹ nên trực tiếp chải răng giúp bé đến khoảng 6–7 tuổi và đưa bé khám răng định kỳ mỗi 6 tháng.';
    }
    if (q.includes('chỉ nha khoa') || q.includes('kẽ răng')) {
      return 'Cách sử dụng **chỉ nha khoa an toàn và hiệu quả**:\n- Lấy khoảng 45cm chỉ, quấn hai đầu vào ngón giữa, giữ căng đoạn giữa 3–5cm bằng ngón cái và ngón trỏ.\n- Đưa chỉ qua kẽ răng nhẹ nhàng theo chuyển động zíc-zắc, tránh ấn mạnh làm bật chỉ vào nướu.\n- Uốn sợi chỉ ôm sát thân răng thành **hình chữ C**, trượt nhẹ lên xuống dưới viền nướu.\n- Nên dùng chỉ nha khoa **trước khi chải răng buổi tối**.';
    }
    return 'Cảm ơn câu hỏi của bạn! Để bảo vệ sức khỏe răng miệng toàn diện, bạn nên duy trì quy tắc **2-2-2**:\n- Chải răng **2 lần/ngày** (sáng và tối) với bàn chải lông mềm và kem đánh răng chứa Fluoride.\n- Chải đủ **2 phút** mỗi lần kết hợp dùng chỉ nha khoa làm sạch kẽ răng và vệ sinh lưỡi.\n- Khám nha khoa và lấy cao răng định kỳ **2 lần/năm** (mỗi 6 tháng).\n\n*Thông tin mang tính chất giáo dục sức khỏe, bạn nên tham khảo ý kiến bác sĩ nha khoa để được thăm khám trực tiếp nhé!*';
  };

  // Gọi Gemini API với cơ chế Exponential Backoff
  const callGeminiWithRetry = async (userPrompt) => {
    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const systemPrompt = `Bạn là DentalCare AI – Trợ lý giáo dục sức khỏe răng miệng thân thiện, chuyên nghiệp bằng tiếng Việt 100%.
Nhiệm vụ của bạn:
- Giải đáp dễ hiểu, khoa học, phù hợp với mọi lứa tuổi về: cách vệ sinh răng miệng (chải răng kỹ thuật Bass, chỉ nha khoa, vệ sinh lưỡi), chọn bàn chải/kem đánh răng, và các bệnh lý thường gặp (sâu răng, viêm nướu, viêm nha chu, ê buốt răng, hôi miệng).
- Trình bày ngắn gọn, thoáng mắt, sử dụng gạch đầu dòng (-) và in đậm (**từ khóa**) hợp lý để người dùng dễ đọc trên cả điện thoại và máy tính.
- KHÔNG kê đơn thuốc cụ thể, KHÔNG chẩn đoán khẳng định bệnh thay bác sĩ.
- Luôn nhắc nhẹ nhàng người dùng nên đến gặp bác sĩ/nha sĩ nếu triệu chứng kéo dài hoặc nghiêm trọng.`;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      }
    };

    const delays = [1000, 2000, 4000];
    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) {
          throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (replyText) return replyText;
        throw new Error('Empty response');
      } catch (err) {
        if (attempt < delays.length) {
          await new Promise((res) => setTimeout(res, delays[attempt]));
        } else {
          return getFallbackAiResponse(userPrompt);
        }
      }
    }
    return getFallbackAiResponse(userPrompt);
  };

  // Gửi tin nhắn tới Chatbot AI
  const handleSendMessage = async (customText = null) => {
    const textToSend = (customText ?? chatInput).trim();
    if (!textToSend || isAiTyping) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setChatInput('');
    setIsAiTyping(true);

    const aiReply = await callGeminiWithRetry(textToSend);

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiReply
      }
    ]);
    setIsAiTyping(false);
  };

  // Chuyển sang Chatbot AI và hỏi ngay về kết quả Quiz
  const askAiAboutQuizResult = (analysis) => {
    const summaryPrompt = `Tôi vừa làm bài kiểm tra dấu hiệu răng miệng trên DentalCare AI với kết quả "${analysis.levelTitle}". Các dấu hiệu tôi gặp phải gồm: ${
      analysis.selectedTags.length > 0 ? analysis.selectedTags.join(', ') : 'Chưa có dấu hiệu bất thường rõ rệt'
    }. Bạn có thể tư vấn thêm cho tôi cách chăm sóc tại nhà và chuẩn bị gì khi đi khám nha khoa không?`;

    navigateTo('chat');
    setTimeout(() => {
      handleSendMessage(summaryPrompt);
    }, 250);
  };

  // Tính toán kết quả bài kiểm tra dấu hiệu răng miệng
  const calculateQuizAnalysis = () => {
    let totalScore = 0;
    const selectedTags = [];

    SYMPTOM_QUESTIONS.forEach((q) => {
      const chosenIdx = quizAnswers[q.id];
      if (chosenIdx !== undefined) {
        const option = q.options[chosenIdx];
        totalScore += option.score;
        if (option.tag) selectedTags.push(option.tag);
      }
    });

    if (totalScore <= 2) {
      return {
        severity: 'low',
        score: totalScore,
        levelTitle: 'Mức độ nhẹ – Tình trạng răng miệng khá ổn định',
        badgeText: 'Sức khỏe răng miệng tốt',
        summary:
          'Hiện tại bạn chưa có dấu hiệu bất thường đáng lo ngại. Hãy tiếp tục duy trì thói quen vệ sinh răng miệng tốt để phòng ngừa bệnh lý lâu dài.',
        homeCare: [
          'Duy trì chải răng 2 lần/ngày, mỗi lần đủ 2 phút với kem đánh răng chứa Fluoride.',
          'Dùng chỉ nha khoa mỗi tối và vệ sinh lưỡi nhẹ nhàng vào buổi sáng.',
          'Uống đủ nước lọc và hạn chế đồ ăn vặt nhiều đường vào buổi tối.'
        ],
        dentistAdvice:
          'Duy trì lịch khám nha khoa và lấy cao răng định kỳ mỗi 6 tháng/lần để tầm soát sớm các vấn đề tiềm ẩn.',
        selectedTags
      };
    }

    if (totalScore <= 7) {
      return {
        severity: 'moderate',
        score: totalScore,
        levelTitle: 'Cần theo dõi – Có dấu hiệu cần chăm sóc kỹ & kiểm tra định kỳ',
        badgeText: 'Cần chú ý chăm sóc',
        summary:
          'Bạn đang có một vài dấu hiệu sớm như nhạy cảm răng, chảy máu nướu nhẹ hoặc tích tụ mảng bám. Việc điều chỉnh cách vệ sinh và thăm khám sớm sẽ giúp ngăn ngừa tiến triển nặng hơn.',
        homeCare: [
          'Chuyển sang bàn chải lông siêu mềm và chải nhẹ nhàng góc 45 độ ở đường viền nướu.',
          'Nếu bị ê buốt, hãy sử dụng kem đánh răng chuyên biệt cho răng nhạy cảm trong 2–4 tuần.',
          'Tuyệt đối không dùng tăm tre xỉa răng vì dễ làm tổn thương nướu và thưa kẽ răng.'
        ],
        dentistAdvice:
          'Bạn nên sắp xếp lịch hẹn khám nha khoa và lấy cao răng trong vòng 2–4 tuần tới để được bác sĩ kiểm tra trực tiếp.',
        selectedTags
      };
    }

    return {
      severity: 'high',
      score: totalScore,
      levelTitle: 'Nên đi khám nha khoa sớm – Có dấu hiệu cảnh báo cần bác sĩ đánh giá',
      badgeText: 'Khuyến nghị khám sớm',
      summary:
        'Các dấu hiệu bạn lựa chọn (như đau nhức răng kéo dài, chảy máu/sưng nướu nhiều, lỗ sâu rõ hoặc răng lung lay) cho thấy bạn cần được bác sĩ nha khoa thăm khám và điều trị kịp thời.',
      homeCare: [
        'Giữ khoang miệng sạch sẽ bằng cách súc miệng nước muối sinh lý ấm nhẹ nhàng sau ăn.',
        'Tránh nhai thức ăn cứng, quá nóng hoặc quá lạnh ở bên vùng răng đang đau nhức.',
        'Không tự ý mua thuốc giảm đau liều mạnh hoặc đắp mẹo dân gian lên vùng nướu sưng.'
      ],
      dentistAdvice:
        'Hãy đặt lịch khám với bác sĩ chuyên khoa Răng Hàm Mặt trong thời gian sớm nhất (trong vài ngày tới) để được chẩn đoán chính xác và bảo tồn răng tối ưu.',
      selectedTags
    };
  };

  const navItems = [
    { id: 'home', label: 'Trang chủ', icon: Smile },
    { id: 'guide', label: 'Hướng dẫn chăm sóc', icon: ShieldCheck },
    { id: 'knowledge', label: 'Kiến thức nha khoa', icon: BookOpen },
    { id: 'chat', label: 'Trợ lý AI', icon: MessageCircle },
    { id: 'quiz', label: 'Kiểm tra dấu hiệu', icon: ClipboardCheck }
  ];

  const currentGuide = ORAL_CARE_GUIDES.find((g) => g.id === selectedGuideId) || ORAL_CARE_GUIDES[0];
  const currentTopic = DENTAL_KNOWLEDGE_TOPICS.find((t) => t.id === selectedTopicId) || DENTAL_KNOWLEDGE_TOPICS[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ================================================================== */}
      {/* THANH LƯU Ý GIÁO DỤC SỨC KHỎE ĐẦU TRANG                            */}
      {/* ================================================================== */}
      <div className="bg-sky-900 text-sky-50 text-xs py-2 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Info className="w-3.5 h-3.5 text-sky-300 shrink-0" />
          <span>
            Thông tin trên website chỉ phục vụ mục đích giáo dục sức khỏe, không thay thế việc chẩn đoán hay điều trị của bác sĩ hoặc nha sĩ.
          </span>
        </div>
      </div>

      {/* ================================================================== */}
      {/* THANH ĐIỀU HƯỚNG (STICKY NAVBAR)                                   */}
      {/* ================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo */}
            <button
              onClick={() => navigateTo('home')}
              className="text-left focus:outline-none cursor-pointer"
              aria-label="Trang chủ DentalCare AI"
            >
              <DentalLogo />
            </button>

            {/* Menu Desktop */}
            <nav className="hidden lg:flex items-center gap-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-200'
                        : 'text-slate-600 hover:text-blue-600 hover:bg-sky-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Nút hành động nhanh trên Desktop */}
            <div className="hidden md:flex lg:hidden items-center gap-2">
              <button
                onClick={() => navigateTo('chat')}
                className="px-3.5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Hỏi AI ngay
              </button>
            </div>

            {/* Nút mở Menu Mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-sky-50 hover:text-blue-600 transition-colors cursor-pointer"
              aria-label="Mở menu điều hướng"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu thả xuống trên Mobile & Tablet */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-sky-100 px-4 pt-2 pb-4 space-y-1.5 shadow-lg">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-blue-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* ================================================================== */}
      {/* NỘI DUNG CHÍNH THEO TỪNG TAB                                       */}
      {/* ================================================================== */}
      <main className="flex-1">
        {/* ---------------------------------------------------------------- */}
        {/* 1. TRANG CHỦ (HOME)                                              */}
        {/* ---------------------------------------------------------------- */}
        {activeTab === 'home' && (
          <div>
            {/* Hero Banner */}
            <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-slate-50 pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-sky-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                  {/* Cột trái: Tiêu đề & Nút hành động */}
                  <div className="lg:col-span-7 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-5">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      <span>Nền tảng giáo dục & chăm sóc răng miệng cho mọi lứa tuổi</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.18]">
                      Chăm sóc răng miệng thông minh cùng{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
                        DentalCare AI
                      </span>
                    </h1>

                    <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                      Khám phá hướng dẫn vệ sinh răng miệng chuẩn nha khoa, tìm hiểu kiến thức phòng ngừa bệnh lý dễ hiểu, kiểm tra nhanh các dấu hiệu bất thường và trò chuyện 24/7 cùng trợ lý AI.
                    </p>

                    {/* 2 Nút hành động chính */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                      <button
                        onClick={() => navigateTo('chat')}
                        className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-base shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>Trò chuyện với AI</span>
                      </button>

                      <button
                        onClick={() => navigateTo('quiz')}
                        className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white hover:bg-sky-50 text-blue-700 border-2 border-blue-200 font-bold text-base shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
                      >
                        <ClipboardCheck className="w-5 h-5 text-blue-600" />
                        <span>Kiểm tra dấu hiệu răng miệng</span>
                      </button>
                    </div>

                    {/* Điểm nhấn tin cậy */}
                    <div className="mt-8 pt-6 border-t border-slate-200/70 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500 font-medium">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Trực quan, dễ áp dụng
                      </span>
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Phù hợp trẻ em & người lớn
                      </span>
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Miễn phí & thân thiện
                      </span>
                    </div>
                  </div>

                  {/* Cột phải: Hình minh họa */}
                  <div className="lg:col-span-5">
                    <HeroDentalIllustration />
                  </div>
                </div>
              </div>
            </section>

            {/* Phần 2: Chức năng nổi bật của nền tảng */}
            <section className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  Tính năng toàn diện
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                  Đồng hành bảo vệ nụ cười khỏe mạnh mỗi ngày
                </h2>
                <p className="text-slate-600 mt-2.5 text-sm sm:text-base">
                  Bốn công cụ thiết thực giúp bạn chủ động chăm sóc và hiểu rõ sức khỏe răng miệng của bản thân và gia đình.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Thẻ 1 */}
                <div
                  onClick={() => navigateTo('guide')}
                  className="group bg-white border border-slate-100 hover:border-sky-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mb-4 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      Hướng dẫn vệ sinh chuẩn
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Thực hành chải răng 2 phút với đồng hồ đếm ngược, dùng chỉ nha khoa và vệ sinh lưỡi đúng kỹ thuật.
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
                    <span>Xem hướng dẫn</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Thẻ 2 */}
                <div
                  onClick={() => navigateTo('knowledge')}
                  className="group bg-white border border-slate-100 hover:border-sky-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      Thư viện bệnh lý nha khoa
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Tra cứu nhanh dấu hiệu, cách phòng ngừa và thời điểm đi khám của 6 bệnh lý răng miệng thường gặp.
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
                    <span>Khám phá kiến thức</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Thẻ 3 */}
                <div
                  onClick={() => navigateTo('chat')}
                  className="group bg-white border border-slate-100 hover:border-sky-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      Chatbot Trợ lý AI 24/7
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Đặt câu hỏi bằng ngôn ngữ tự nhiên và nhận lời khuyên chăm sóc răng miệng dễ hiểu ngay lập tức.
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
                    <span>Hỏi trợ lý AI</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Thẻ 4 */}
                <div
                  onClick={() => navigateTo('quiz')}
                  className="group bg-white border border-slate-100 hover:border-sky-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-cyan-100 text-cyan-600 flex items-center justify-center mb-4 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                      <ClipboardCheck className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      Kiểm tra dấu hiệu sớm
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Trả lời 7 câu hỏi nhanh để nhận định hướng mức độ sức khỏe răng miệng và lời khuyên đi khám.
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
                    <span>Bắt đầu kiểm tra</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </section>

            {/* Phần 3: Kiến thức chăm sóc răng miệng nổi bật */}
            <section className="py-14 bg-sky-50/70 border-t border-sky-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
                      Ghi nhớ nhanh
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                      Kiến thức chăm sóc răng miệng nổi bật
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo('guide')}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    <span>Xem toàn bộ hướng dẫn</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Mẹo 1 */}
                  <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-10 h-10 rounded-xl bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm">
                        2-2-2
                      </span>
                      <h3 className="font-bold text-lg text-slate-900">Quy tắc vàng 2-2-2</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Chải răng <strong>2 lần mỗi ngày</strong> (sáng sau ăn và tối trước khi ngủ), mỗi lần tối thiểu <strong>2 phút</strong>, và thăm khám nha sĩ định kỳ <strong>2 lần mỗi năm</strong>.
                    </p>
                  </div>

                  {/* Mẹo 2 */}
                  <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center">
                        <Calendar className="w-5 h-5" />
                      </span>
                      <h3 className="font-bold text-lg text-slate-900">Thay bàn chải mỗi 3 tháng</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Sau 3 tháng sử dụng, lông bàn chải bị mòn giảm hiệu quả làm sạch và tích tụ vi khuẩn. Hãy thay bàn chải mới định kỳ hoặc ngay sau khi vừa khỏi cảm cúm.
                    </p>
                  </div>

                  {/* Mẹo 3 */}
                  <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                        <Droplets className="w-5 h-5" />
                      </span>
                      <h3 className="font-bold text-lg text-slate-900">Đợi 30 phút sau ăn chua</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Axit từ trái cây chua hoặc nước ngọt làm mềm men răng tạm thời. Hãy súc miệng bằng nước lọc và đợi <strong>30 phút</strong> rồi mới chải răng để tránh mòn men.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* 2. HƯỚNG DẪN CHĂM SÓC RĂNG MIỆNG (ORAL CARE GUIDE)               */}
        {/* ---------------------------------------------------------------- */}
        {activeTab === 'guide' && (
          <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                Thực hành từng bước
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                Hướng dẫn chăm sóc răng miệng đúng cách
              </h1>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Chọn từng chủ đề bên dưới để xem hướng dẫn trực quan, dễ thực hiện cho cả gia đình.
              </p>
            </div>

            {/* Thanh chọn 5 chủ đề hướng dẫn */}
            <div className="flex overflow-x-auto pb-2 gap-2.5 mb-8 no-scrollbar">
              {ORAL_CARE_GUIDES.map((guide) => {
                const isSelected = guide.id === selectedGuideId;
                return (
                  <button
                    key={guide.id}
                    onClick={() => setSelectedGuideId(guide.id)}
                    className={`shrink-0 px-4 py-3 rounded-2xl text-sm font-bold transition-all border cursor-pointer text-left ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:bg-sky-50'
                    }`}
                  >
                    {guide.title}
                  </button>
                );
              })}
            </div>

            {/* Nội dung chi tiết của chủ đề đang chọn */}
            <div className="bg-white border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100">
                <div>
                  <span className="inline-block text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-full mb-2">
                    {currentGuide.badge}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {currentGuide.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-1">
                    {currentGuide.shortDesc}
                  </p>
                </div>
              </div>

              {/* Nếu là tab Thói quen hằng ngày -> Hiển thị Checklist tương tác */}
              {currentGuide.id === 'routine' ? (
                <div className="mt-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <h3 className="font-bold text-slate-900">
                      Bảng theo dõi thói quen hôm nay của bạn
                    </h3>
                    <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full self-start">
                      Đã hoàn thành: {checkedRoutineIds.length}/{DAILY_CHECKLIST_ITEMS.length} mục
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {DAILY_CHECKLIST_ITEMS.map((item) => {
                      const checked = checkedRoutineIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => toggleRoutineCheck(item.id)}
                          className={`flex items-start gap-3.5 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            checked
                              ? 'bg-emerald-50/70 border-emerald-200 text-slate-900'
                              : 'bg-slate-50/70 border-slate-200 hover:border-sky-300 text-slate-700'
                          }`}
                        >
                          <div className="mt-0.5 text-blue-600 shrink-0">
                            {checked ? (
                              <CheckSquare className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <Square className="w-5 h-5 text-slate-400" />
                            )}
                          </div>
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-2 py-0.5 rounded">
                              {item.period}
                            </span>
                            <p className={`text-sm font-medium mt-1.5 ${checked ? 'line-through text-slate-500' : ''}`}>
                              {item.text}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Các tab còn lại -> Hiển thị 4 bước trực quan */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                  {currentGuide.steps.map((s) => (
                    <div
                      key={s.step}
                      className="bg-sky-50/50 border border-sky-100 rounded-2xl p-5 flex items-start gap-4"
                    >
                      <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-extrabold flex items-center justify-center shrink-0 shadow-sm">
                        {s.step}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
                        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Đồng hồ 2 phút riêng cho mục Chải răng đúng cách */}
              {currentGuide.id === 'brushing' && <BrushingTimer />}

              {/* Mẹo chuyên gia */}
              <div className="mt-6 bg-amber-50/80 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
                <Award className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-900">
                  <strong>Mẹo nhỏ hữu ích:</strong> {currentGuide.tip}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* 3. KIẾN THỨC NHA KHOA (DENTAL KNOWLEDGE)                         */}
        {/* ---------------------------------------------------------------- */}
        {activeTab === 'knowledge' && (
          <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                Cẩm nang bệnh lý & phòng ngừa
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                Kiến thức nha khoa phổ thông
              </h1>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Chọn một chủ đề bên dưới để tìm hiểu tổng quan, dấu hiệu nhận biết, cách phòng ngừa và thời điểm cần gặp nha sĩ.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Danh sách 6 chủ đề bên trái */}
              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {DENTAL_KNOWLEDGE_TOPICS.map((topic) => {
                  const isActive = topic.id === selectedTopicId;
                  return (
                    <button
                      key={topic.id}
                      onClick={() => setSelectedTopicId(topic.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        isActive
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-sky-300 hover:bg-sky-50'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                            isActive ? 'bg-blue-500 text-white' : 'bg-sky-50 text-sky-700'
                          }`}
                        >
                          {topic.category}
                        </span>
                        <h3 className="font-bold text-base mt-1.5">{topic.title}</h3>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Nội dung chi tiết 4 phần bên phải */}
              <div className="lg:col-span-8 bg-white border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-5">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {currentTopic.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2.5">
                    {currentTopic.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-1">{currentTopic.summary}</p>
                </div>

                {/* Phần 1: Giới thiệu tổng quan */}
                <div className="bg-sky-50/60 border border-sky-100 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-base mb-2">
                    <Info className="w-5 h-5" />
                    <h3>1. Giới thiệu tổng quan</h3>
                  </div>
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {currentTopic.overview}
                  </p>
                </div>

                {/* Phần 2 & 3: Dấu hiệu & Cách phòng ngừa */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="border border-slate-200 rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-amber-600 font-bold text-base mb-3">
                      <AlertCircle className="w-5 h-5" />
                      <h3>2. Dấu hiệu thường gặp</h3>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {currentTopic.symptoms.map((sym, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-slate-200 rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-base mb-3">
                      <ShieldCheck className="w-5 h-5" />
                      <h3>3. Cách phòng ngừa</h3>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {currentTopic.prevention.map((prevItem, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                          <span>{prevItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Phần 4: Thời điểm cần đi khám nha sĩ */}
                <div className="bg-blue-600 text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-base">
                      <Stethoscope className="w-5 h-5 text-sky-200" />
                      <h3>4. Thời điểm cần đi khám nha sĩ</h3>
                    </div>
                    <p className="text-sm text-blue-50 leading-relaxed">
                      {currentTopic.whenToSeeDentist}
                    </p>
                  </div>
                  <button
                    onClick={() => navigateTo('quiz')}
                    className="shrink-0 px-4 py-2.5 rounded-xl bg-white text-blue-700 hover:bg-sky-50 font-bold text-sm transition-colors cursor-pointer"
                  >
                    Kiểm tra dấu hiệu ngay
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* 4. CHATBOT AI – TRỢ LÝ SỨC KHỎE RĂNG MIỆNG (AI ASSISTANT)        */}
        {/* ---------------------------------------------------------------- */}
        {activeTab === 'chat' && (
          <section className="py-8 sm:py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <span>Trợ lý Nha khoa DentalCare AI</span>
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Hỏi đáp thông minh về cách vệ sinh răng miệng, chọn sản phẩm chăm sóc và kiến thức nha khoa.
                </p>
              </div>
              <button
                onClick={() =>
                  setMessages([
                    {
                      id: Date.now(),
                      sender: 'ai',
                      text: 'Cuộc trò chuyện đã được làm mới! Tôi có thể giúp gì cho sức khỏe răng miệng của bạn hôm nay?'
                    }
                  ])
                }
                className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-sky-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Làm mới đoạn chat
              </button>
            </div>

            {/* Khung Chat chính */}
            <div className="bg-white border border-sky-100 rounded-3xl shadow-md overflow-hidden flex flex-col h-[560px] sm:h-[600px]">
              {/* Header khung chat */}
              <div className="bg-gradient-to-r from-sky-600 to-blue-600 text-white px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">DentalCare AI Assistant</p>
                    <p className="text-xs text-sky-100 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" /> Trực tuyến • Hỗ trợ giáo dục sức khỏe
                    </p>
                  </div>
                </div>
              </div>

              {/* Khu vực hiển thị tin nhắn */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/60">
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && (
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mb-1">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}

                      <div
                        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 shadow-xs ${
                          isUser
                            ? 'bg-blue-600 text-white rounded-br-sm'
                            : 'bg-white border border-sky-100 text-slate-800 rounded-bl-sm'
                        }`}
                      >
                        {isUser ? (
                          <p className="text-sm sm:text-[15px] leading-relaxed">{msg.text}</p>
                        ) : (
                          <FormattedMessageText text={msg.text} />
                        )}
                      </div>

                      {isUser && (
                        <div className="w-8 h-8 rounded-full bg-sky-200 text-sky-800 flex items-center justify-center shrink-0 mb-1">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {isAiTyping && (
                  <div className="flex items-end gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-white border border-sky-100 rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-slate-500 flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.15s]" />
                      <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.3s]" />
                      <span className="ml-1 text-xs font-medium">DentalCare AI đang trả lời...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Câu hỏi gợi ý nhanh */}
              <div className="px-4 py-2.5 bg-sky-50/80 border-t border-sky-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
                <span className="text-xs font-bold text-sky-800 shrink-0">Gợi ý:</span>
                {QUICK_AI_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(prompt)}
                    disabled={isAiTyping}
                    className="shrink-0 text-xs font-medium bg-white hover:bg-blue-600 hover:text-white text-slate-700 border border-sky-200 px-3 py-1.5 rounded-full transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Ô nhập tin nhắn */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-3 sm:p-4 bg-white border-t border-slate-100 flex items-center gap-2.5"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Nhập câu hỏi về chăm sóc răng miệng của bạn..."
                  className="flex-1 bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-800"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isAiTyping}
                  className="px-4 sm:px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Gửi</span>
                </button>
              </form>
            </div>
          </section>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* 5. KIỂM TRA DẤU HIỆU RĂNG MIỆNG (SYMPTOM CHECKER QUIZ)            */}
        {/* ---------------------------------------------------------------- */}
        {activeTab === 'quiz' && (
          <section className="py-10 sm:py-14 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                Đánh giá định hướng ban đầu
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
                Kiểm tra dấu hiệu sức khỏe răng miệng
              </h1>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Trả lời 7 câu hỏi ngắn gọn dưới đây để nhận gợi ý chăm sóc tại nhà và thời điểm nên đi khám nha khoa.
              </p>
            </div>

            {!quizCompleted ? (
              <div className="bg-white border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-sm">
                {/* Thanh tiến trình */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
                    <span>
                      Câu hỏi {currentQuestionIndex + 1} / {SYMPTOM_QUESTIONS.length}
                    </span>
                    <span className="text-blue-600">
                      {Math.round(((currentQuestionIndex + 1) / SYMPTOM_QUESTIONS.length) * 100)}% hoàn thành
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300 rounded-full"
                      style={{
                        width: `${((currentQuestionIndex + 1) / SYMPTOM_QUESTIONS.length) * 100}%`
                      }}
                    />
                  </div>
                </div>

                {/* Nội dung câu hỏi hiện tại */}
                {(() => {
                  const q = SYMPTOM_QUESTIONS[currentQuestionIndex];
                  const selectedOptionIndex = quizAnswers[q.id];

                  return (
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                        {q.question}
                      </h2>
                      <p className="text-sm text-slate-500 mt-1 mb-5">{q.subtitle}</p>

                      <div className="space-y-3">
                        {q.options.map((opt, idx) => {
                          const isSelected = selectedOptionIndex === idx;
                          return (
                            <button
                              key={idx}
                              onClick={() =>
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                              }
                              className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center gap-3.5 cursor-pointer ${
                                isSelected
                                  ? 'border-blue-600 bg-blue-50/70 text-slate-900'
                                  : 'border-slate-200 hover:border-sky-300 hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                  isSelected ? 'border-blue-600' : 'border-slate-300'
                                }`}
                              >
                                {isSelected && (
                                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                                )}
                              </div>
                              <span className="text-sm sm:text-base font-medium">{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Nút điều hướng Quay lại / Tiếp theo */}
                      <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                        <button
                          onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                          disabled={currentQuestionIndex === 0}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" /> Quay lại
                        </button>

                        {currentQuestionIndex < SYMPTOM_QUESTIONS.length - 1 ? (
                          <button
                            onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                            disabled={selectedOptionIndex === undefined}
                            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold text-sm transition-colors cursor-pointer"
                          >
                            <span>Tiếp theo</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => setQuizCompleted(true)}
                            disabled={selectedOptionIndex === undefined}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold text-sm transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Xem kết quả định hướng</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              /* Màn hình kết quả phân tích Quiz */
              (() => {
                const analysis = calculateQuizAnalysis();
                const bannerStyles =
                  analysis.severity === 'low'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : analysis.severity === 'moderate'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900';

                const badgeStyles =
                  analysis.severity === 'low'
                    ? 'bg-emerald-600 text-white'
                    : analysis.severity === 'moderate'
                    ? 'bg-amber-500 text-white'
                    : 'bg-rose-600 text-white';

                return (
                  <div className="bg-white border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                    {/* Khối tổng quan mức độ */}
                    <div className={`rounded-2xl border p-5 sm:p-6 ${bannerStyles}`}>
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${badgeStyles}`}>
                          {analysis.badgeText}
                        </span>
                        <span className="text-xs font-semibold opacity-80">
                          Điểm đánh giá tham khảo: {analysis.score}/20
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-extrabold">
                        {analysis.levelTitle}
                      </h2>
                      <p className="text-sm sm:text-base mt-2 leading-relaxed opacity-95">
                        {analysis.summary}
                      </p>
                    </div>

                    {/* Các dấu hiệu bạn đã ghi nhận */}
                    <div>
                      <h3 className="font-bold text-slate-900 text-base mb-2.5">
                        Dấu hiệu ghi nhận từ câu trả lời của bạn:
                      </h3>
                      {analysis.selectedTags.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {analysis.selectedTags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-sky-50 text-sky-900 border border-sky-200 px-3 py-1.5 rounded-xl"
                            >
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 font-medium">
                          Không ghi nhận triệu chứng bất thường nào. Răng và nướu của bạn đang được chăm sóc tốt!
                        </p>
                      )}
                    </div>

                    {/* Lời khuyên chăm sóc tại nhà */}
                    <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                      <h3 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
                        <HeartPulse className="w-5 h-5 text-blue-600" />
                        <span>Gợi ý chăm sóc tại nhà</span>
                      </h3>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {analysis.homeCare.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Định hướng gặp nha sĩ */}
                    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
                      <h3 className="font-bold text-blue-900 text-base mb-1.5 flex items-center gap-2">
                        <Stethoscope className="w-5 h-5 text-blue-600" />
                        <span>Định hướng thăm khám nha khoa</span>
                      </h3>
                      <p className="text-sm text-blue-800 leading-relaxed">
                        {analysis.dentistAdvice}
                      </p>
                    </div>

                    {/* Lưu ý y tế */}
                    <p className="text-xs text-slate-500 italic">
                      * Lưu ý: Bảng kiểm tra này chỉ mang tính chất sàng lọc giáo dục sức khỏe ban đầu, không thay thế việc thăm khám và chẩn đoán chuyên môn của bác sĩ nha khoa.
                    </p>

                    {/* Các nút hành động tiếp theo */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <button
                        onClick={() => {
                          setQuizAnswers({});
                          setCurrentQuestionIndex(0);
                          setQuizCompleted(false);
                        }}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" /> Làm lại bài kiểm tra
                      </button>

                      <button
                        onClick={() => askAiAboutQuizResult(analysis)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" /> Hỏi thêm Chatbot AI về kết quả này
                      </button>
                    </div>
                  </div>
                );
              })()
            )}
          </section>
        )}
      </main>

      {/* ================================================================== */}
      {/* FOOTER CHUYÊN NGHIỆP & TUYÊN BỐ MIỄN TRỪ TRÁCH NHIỆM Y TẾ          */}
      {/* ================================================================== */}
      <footer className="bg-white border-t border-sky-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-100">
            {/* Cột giới thiệu */}
            <div className="md:col-span-5 space-y-3">
              <DentalLogo size="sm" />
              <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                DentalCare AI là nền tảng giáo dục sức khỏe răng miệng trực quan, giúp người dùng ở mọi lứa tuổi hình thành thói quen vệ sinh đúng chuẩn và chủ động phòng ngừa các bệnh lý nha khoa.
              </p>
            </div>

            {/* Liên kết nhanh */}
            <div className="md:col-span-3 space-y-2.5">
              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Khám phá nhanh
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => navigateTo(item.id)}
                      className="hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Khuyến cáo y tế */}
            <div className="md:col-span-4">
              <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-blue-800 font-bold text-sm mb-1.5">
                  <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Lưu ý miễn trừ trách nhiệm y tế</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Thông tin trên website chỉ phục vụ mục đích giáo dục sức khỏe, không thay thế việc chẩn đoán hay điều trị của bác sĩ hoặc nha sĩ. Khi có triệu chứng đau nhức hoặc bất thường, vui lòng đến cơ sở nha khoa uy tín để được thăm khám trực tiếp.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© 2026 DentalCare AI – Trợ lý chăm sóc răng miệng thông minh.</p>
            <p>Thiết kế thân thiện vì sức khỏe nụ cười cộng đồng.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
