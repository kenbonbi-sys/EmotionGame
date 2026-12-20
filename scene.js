/* Đổi vai — independently authored office stories. No messages leave this page. */
(() => {
  'use strict';

  // Each first choice has its own exchange and two possible endings.
  // An ending contains the player's line, the consequence and the other person's perspective.
  const stories = [
    {
      id:'ok',title:'Một chữ “Ừ”',name:'An',time:'09:12',color:'#ffb0cd',wall:'#bcb4f7',paper:'#f9f0ff',shirt:'#ffdf64',
      context:'Bạn vừa gửi bản thiết kế mất cả tuần để làm. An thường nhắn rất dài. Lần này chỉ có…',
      line:'Ừ.',
      choices:[
        ['Bản này có gì chưa ổn hả An?',
         'Ơ, mình mới xem được trang đầu. Có chuyện gì vậy?',[
          ['Thấy An nhắn ngắn nên mình hơi lo.','An gửi một tấm ảnh chụp cảnh đang chen trên xe buýt.','Một tay mình đang bám tay vịn! Mình định ngồi xuống rồi mới góp ý kỹ.'],
          ['Không sao. Trưa nay mình xin góp ý về màu nhé?','An hẹn bạn lúc 11 giờ và gửi kèm bảng màu của nhóm.','Biết bạn cần góp ý về màu thì mình dễ tập trung hơn. Mình cứ tưởng bạn chỉ báo đã gửi xong.']
        ]],
        ['An xem giúp mình phần nào trước được nhỉ?',
         'Để mình xuống xe đã. Bạn sắp cần chốt gì à?',[
          ['Ừ, mình cần chốt bố cục lúc 10 giờ.','An đề nghị gọi nhanh lúc 9 giờ 30 thay vì gõ trên xe.','Mình tưởng còn cả ngày. Biết giờ chốt rồi, mình sắp lại được việc.'],
          ['An cứ đi cho an toàn, tới nơi nhắn mình nha.','Đến văn phòng, An gửi một đoạn ghi âm khen phần mở đầu.','Mình nhắn một chữ vì sợ bạn đợi. Hóa ra chữ ấy lại làm bạn băn khoăn.']
        ]]
      ],
      takeaway:'Lần tới khi một tin nhắn làm bạn chột dạ, thử phân biệt câu mình đọc được với giọng điệu mình tự nghe thấy.'
    },
    {
      id:'mic',title:'Chiếc mic im lặng',name:'Minh',time:'10:35',color:'#ffdd56',wall:'#9fdbc7',paper:'#e6f9ee',shirt:'#c9a4ff',
      context:'Cuộc họp sắp hết giờ. Minh phụ trách lịch giao hàng, nhưng từ đầu buổi đến giờ mic vẫn tắt. Một dòng chat hiện lên.',
      line:'Mọi người cứ tiếp tục đi.',
      choices:[
        ['Minh góp ý trong khung chat cũng được nhé.',
         'Mình đang gõ, có một chỗ mình chưa chắc.',[
          ['Mọi người chờ một phút để cùng đọc nhé.','Minh gửi ảnh hai mốc giao hàng bị trùng. Cả nhóm chỉnh lịch.','Mình cần nhìn hai bảng cùng lúc. Viết ra giúp mình giải thích rõ hơn bật mic ngay.'],
          ['Mình ghi là lịch tạm. Minh kiểm tra sau buổi họp nhé?','Minh nhận kiểm tra và báo lại sau mười phút.','Mình hơi ngại làm cả nhóm chờ. Có một khoảng riêng để đối chiếu, mình yên tâm hơn.']
        ]],
        ['Mình nhắn riêng nhé. Minh có muốn thêm thời gian không?',
         'Cảm ơn. Chỗ mình hơi ồn, mình ngại bật mic.',[
          ['Minh nhắn ý chính, mình đọc hộ nếu bạn muốn.','Minh đồng ý và gửi hai ý ngắn. Bạn đọc rồi hỏi Minh xem đã đủ chưa.','Chỗ mình đang sửa nhà. Mình muốn góp ý mà không phải giải thích tiếng khoan với cả phòng.'],
          ['Mình gửi biên bản để Minh bổ sung bằng chữ nhé?','Minh đánh dấu ngay hai chỗ cần xác nhận trong biên bản.','Mình thích có thời gian đọc lại. Trong cuộc họp, mình vừa nghe vừa lo mic lọt tiếng ồn.']
        ]]
      ],
      takeaway:'Trước khi chốt một cuộc họp, thử dành một phút để mọi người góp ý bằng lời hoặc bằng chữ.'
    },
    {
      id:'late',title:'17 giờ 58',name:'Vy',time:'17:58',color:'#a6e49b',wall:'#ffbb91',paper:'#fff1dc',shirt:'#628be5',
      context:'Bạn sắp rời văn phòng để kịp một cuộc hẹn. Vy đặt máy tính xuống cạnh bạn, mắt vẫn dán vào bảng số liệu.',
      line:'Cứu mình với! Xem hộ mình báo cáo này được không?',
      choices:[
        ['Mình còn hai phút. Vy cần xem gấp chỗ nào?',
         'Chỉ có ô tổng bị lệch. Mình nhìn mãi không ra.',[
          ['Để mình cùng dò công thức ở ô đó thôi nhé.','Hai bạn phát hiện một hàng bị ẩn. Bạn vẫn kịp ra về.','Lúc cuống lên mình gọi cả việc là “báo cáo”. Thật ra chỉ vướng đúng một ô.'],
          ['Mình gửi cách lọc hàng trùng. Mai mình xem kỹ hơn.','Vy lưu hướng dẫn và hẹn bạn đầu giờ sáng.','Mình có thể tự thử tiếp. Chỉ cần một gợi ý bắt đầu là đủ rồi.']
        ]],
        ['Mình có hẹn rồi. Báo cáo cần gửi lúc mấy giờ?',
         'Trước 10 giờ sáng mai. Mình sợ sáng mai không kịp.',[
          ['8 giờ 30 mai mình dành 15 phút cùng xem nhé?','Vy gửi lịch hẹn và đánh dấu sẵn phần cần bạn xem.','Mình sợ mai không ai rảnh. Có giờ cụ thể, mình không cần canh tin nhắn cả tối nữa.'],
          ['Vy muốn mình chỉ chỗ mở bản mẫu đã đối chiếu không?','Vy xin đường dẫn và tự so hai bản trước khi về.','Mình không biết nhóm có bản mẫu. Mình cứ nghĩ chỉ bạn mới kiểm tra được phần này.']
        ]]
      ],
      takeaway:'Khi ai đó nhờ gấp, thử nói rõ mình còn bao nhiêu thời gian và hỏi phần nào cần hỗ trợ nhất.'
    },
    {
      id:'credit',title:'Ai làm biểu đồ?',name:'Lâm',time:'11:20',color:'#b3d9ff',wall:'#fabae1',paper:'#fff0f5',shirt:'#eb6d4b',
      context:'Bạn xử lý số liệu, Lâm vẽ biểu đồ. Trong buổi tổng kết, cả phòng chỉ nhắc tên bạn. Lâm nhắn riêng.',
      line:'Biểu đồ hôm nay được khen nhiều nhỉ.',
      choices:[
        ['Ừ! Mình muốn nhắc phần Lâm làm ngay trong cuộc họp.',
         'Khoan, mình hơi ngại bị gọi bất ngờ.',[
          ['Mình ghi tên hai đứa ở cuối slide, được không?','Lâm thêm một dòng mô tả phần việc của mỗi người.','Mình muốn khách biết ai làm phần nào để hỏi đúng người. Mình không thích đứng lên nhận lời khen.'],
          ['Lâm muốn mình nói thế nào cho thoải mái?','Lâm nhờ bạn gửi lời cảm ơn trong nhóm sau buổi họp.','Mình thích được ghi nhận, nhưng nghe tên giữa cuộc họp làm mình sợ bị mời thuyết trình ngay.']
        ]],
        ['Lâm muốn kể cho nhóm cách bạn vẽ nó không?',
         'Mình thích đấy. Nhưng còn hai phút thôi.',[
          ['Bạn nói một ý, mình giữ giờ cho nhé?','Lâm trình bày cách chọn màu. Một đồng nghiệp xin dùng lại bảng màu ấy.','Mình đã chuẩn bị phần này. Có bạn để ý thời gian, mình đủ tự tin mở lời.'],
          ['Hay mình dành hẳn một mục cho bạn ở buổi sau?','Lâm đăng ký năm phút chia sẻ kèm bản minh họa.','Hai phút thì mình dễ nói vội. Mình muốn chỉ từng bước để mọi người cũng làm được.']
        ]]
      ],
      takeaway:'Khi ghi nhận công sức của ai đó, thử hỏi họ muốn được nhắc đến theo cách nào.'
    },
    {
      id:'fix',title:'Sửa cho hay hơn',name:'Thư',time:'14:25',color:'#ff9f7f',wall:'#b5d4fa',paper:'#eaf4ff',shirt:'#ffdf64',
      context:'Bạn đã viết lại lời giới thiệu ba lần. Thư vừa để lại một bình luận mới trên tài liệu.',
      line:'Đoạn này sửa cho hay hơn được không?',
      choices:[
        ['Thư chỉ mình câu nào khiến bạn khựng lại nhé?',
         'Ngay câu đầu. Đọc xong mình vẫn chưa biết ai sẽ dùng nó.',[
          ['Nếu mở bằng một tình huống của khách thì sao?','Thư kể chuyện vị khách đầu tiên. Hai bạn có một câu mở đầu mới.','Lúc đọc mình cứ nhớ tới khách hàng hôm qua. Giá mà mình kể ví dụ ấy từ đầu.'],
          ['Mình đưa tên nhóm người dùng lên đầu rồi gửi lại nhé.','Thư đồng ý giữ nguyên phần còn lại và chờ một câu thay thế.','Mình chỉ thấy thiếu người đọc cụ thể. Mình không ngờ câu góp ý lại khiến bạn định viết lại cả đoạn.']
        ]],
        ['Mình đang hơi bí. “Hay hơn” là ngắn hơn hay gần gũi hơn?',
         'Gần gũi hơn ấy. Bản này nghe giống thông báo quá.',[
          ['Thư đọc thử bằng giọng bạn nói với khách được không?','Thư đọc thành tiếng, bật cười rồi đổi vài từ trang trọng.','Mãi đến khi đọc lên mình mới nghe ra chỗ gượng. Trước đó mình chỉ thấy vướng vướng.'],
          ['Mình thử hai giọng văn, bạn chọn cùng mình nhé?','Hai bạn so hai phiên bản và chọn câu gần với lời nói hằng ngày.','Mình khó gọi tên giọng văn mình muốn. Được so hai câu cụ thể thì mình chọn dễ hơn.']
        ]]
      ],
      takeaway:'Khi nhận một góp ý mơ hồ, thử xin một ví dụ cụ thể trước khi sửa cả phần việc.'
    },
    {
      id:'lunch',title:'Chiếc ghế trống',name:'Nhi',time:'12:03',color:'#c9affc',wall:'#ffdb6e',paper:'#fff8dc',shirt:'#92dfbf',
      context:'Mấy hôm nay Nhi đều ăn trưa riêng. Hôm nay nhóm đã để dành một ghế. Nhi vừa nhắn cho bạn.',
      line:'Hôm nay mình lại không xuống cùng mọi người nhé.',
      choices:[
        ['Ừ, Nhi muốn mình mua gì mang lên không?',
         'Nếu tiện thì cho mình một bánh mì. Mình cần yên tĩnh một lúc.',[
          ['Mình để bánh ở bàn rồi nhắn Nhi nhé.','Nhi gửi lời cảm ơn và một hình vẽ chiếc bánh mì đội mũ.','Cả sáng mình gọi điện liên tục. Giờ mình muốn có mười phút không phải nói chuyện.'],
          ['Quán có bàn ngoài sân vắng lắm. Nhi muốn ngồi riêng ở đó không?','Nhi xin địa chỉ quán và tự đi sau nhóm vài phút.','Mình nhớ khoảng sân yên tĩnh hôm trước. Có một chỗ ngồi riêng mà vẫn ra ngoài được thì thích quá.']
        ]],
        ['Ừ nhé. Mai Nhi muốn mình rủ tiếp hay để bạn chủ động?',
         'Mai cứ rủ mình nha. Mấy hôm nay giờ nghỉ của mình lệch nhóm.',[
          ['Mai cả nhóm đi muộn hơn một chút thì Nhi tiện không?','Nhi đề xuất 12 giờ 30. Bạn hỏi cả nhóm xem ai đi được giờ đó.','Mình muốn ăn cùng lắm. Mấy hôm nay mình nhận bàn giao đúng lúc mọi người đi ăn.'],
          ['Mai mình nhắn địa điểm. Nhi ghé lúc nào tiện nhé.','Hôm sau Nhi ghé quán khi nhóm đang gọi món tráng miệng.','Biết mọi người ở đâu là mình ghé được. Mình ngại nhất là để cả nhóm chờ.']
        ]]
      ],
      takeaway:'Một lời mời có thể để ngỏ cả hai khả năng, tham gia khi tiện hoặc dành thời gian cho riêng mình.'
    }
  ];

  const icons = {
    brand:'<g transform="rotate(-11 10 11)"><path fill="#fff6d5" d="M1 6Q1 3 4 3h11q3 0 3 3v6q0 3-3 3H9l-5 3v-3q-3 0-3-3z"/></g><g transform="rotate(10 16 16)"><path fill="#ffb2d4" d="M8 11q0-3 3-3h9q3 0 3 3v5q0 3-3 3v3l-5-3h-4q-3 0-3-3z"/><path d="M12 12v1m7-1v1m-5 2q1.5 2 3 0"/></g>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    close:'<path d="M5 5l14 14M5 19 19 5"/>',
    pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
    play:'<path fill="currentColor" d="M6 4v16l14-8z"/>',
    check:'<path stroke-width="3" d="m4 13 5 5L20 6"/>',
    replay:'<path d="M4 9a8.6 8.6 0 1 1-.2 5M4 4v5h5"/>',
    wink:'<path d="M8 7v3m6 0q2-3 4 0M6 14q6 8 12 0"/><circle cx="12" cy="12" r="10"/>',
    star:'<path fill="#ffdb53" d="M11 2q1-2 2 0l2 6 7 1q1 0 0 1l-5 5 1 6q0 1-1 1l-5-4-6 3q-1 1-1-1l2-6-5-5q-1-1 1-1h6Z"/>'
  };
  function svg(body,box='0 0 24 24',cls='sg-i',line=1.9){
    return '<svg aria-hidden="true" focusable="false" class="'+cls+'" viewBox="'+box+'" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+line+'">'+body+'</svg>';
  }
  const icon=id=>svg(icons[id]);
  const shapes = [
    'M-74-25C-100-68-59-109-22-79C-5-118 53-106 48-66C93-83 116-27 78-5C121 21 88 77 47 59C47 110-22 114-34 68C-70 94-109 56-82 22C-120 7-110-34-74-25Z',
    'M-91-6Q-98-83-20-86Q79-100 86-23Q99 70 20 83Q-88 99-91-6Z',
    'M-90-5Q-104-53-60-59Q-68-107-18-102Q0-102 11-83Q28-108 57-90Q81-75 68-52Q111-52 93-4L89 34Q85 91 2 85Q-94 93-90-5Z',
    'M-22-78Q-10-107 2-87L24-58 69-70Q84-74 78-55L66-20 98 1Q112 13 91 21L59 32 61 76Q62 91 43 82L5 64-25 89Q-43 102-45 77L-51 47-91 40Q-110 35-97 19L-74-10-91-46Q-100-65-76-60L-39-53Z',
    'M-89-11C-88-55-78-96-39-86C7-72 80-97 85-42Q96 28 75 58Q65 82-7 80Q-101 93-89-11Z',
    'M-83-3C-94-49-19-60-5-97Q4-112 19-90C44-59 90-44 88 4Q86 82 6 81Q-86 88-83-3Z'
  ];
  function head(index, expression) {
    const s=stories[index],happy=expression==='end', thinking=expression==='reply';
    const cheeks='<g fill="#f06965" opacity=".65" stroke="none"><ellipse cx="-50" cy="13" rx="12" ry="7"/><ellipse cx="50" cy="13" rx="12" ry="7"/></g>';
    const eyes='<g class="sg-eyes"><g class="sg-blink">'+
      (happy?'<path d="M-45-1Q-34-19-23-1M23-1Q34-19 45-1" stroke-width="6"/>':
      '<g fill="#25221f"><ellipse cx="-33" cy="-7" rx="5" ry="9"/><ellipse cx="33" cy="-7" rx="5" ry="9"/></g>')+'</g></g>';
    const brow=happy?'':thinking?'<path d="M-45-26q12-1 17-8m54 8 17 2"/>':'<path d="M-44-29q7-4 14-3m57-4 14 3"/>';
    const glasses=index===1||index===4?'<g stroke-width="3"><circle cx="-33" cy="-5" r="22"/><circle cx="33" cy="-5" r="22"/><path d="M-11-7q10-8 22 0M-55-9l-31-6M55-9l29-7"/></g>':'';
    const mouth=happy?'<path fill="#262321" d="M-21 20Q0 24 21 20Q4 60-21 20Z"/><path fill="#ee867d" stroke="none" d="M-11 31q12-7 21 0-11 10-21 0"/>':
      thinking?'<ellipse cx="1" cy="21" rx="7" ry="8" fill="currentColor"/>':'<path d="M-13 19Q2 27 16 18"/>';
    const extra=[
      '<path d="M-48-51l3-11M60 8l11-4M-70 15l5 3" stroke="#fff8df" stroke-width="6"/>',
      '<path fill="#72b89c" d="M-76-42Q-67-100 4-96Q53-96 73-54L36-66Q-3-74-76-42Z"/><path fill="#b7e796" d="M25-67Q15-98 40-105Q65-107 61-74M0-70Q70-68 105-37Q73-34 33-53Z"/>',
      '<path fill="#ff9ec2" d="M-77-65Q-92-115-35-77Q-12-113 1-91L-17-63Q-42-51-77-65Z"/><circle fill="#fedd63" cx="-38" cy="-70" r="10"/>',
      '<path fill="#f2555b" d="M42-49Q27-69 42-75Q51-77 54-66Q61-77 71-71Q84-61 56-45L48-40Z"/>',
      '<path d="M-31-62q-16-58 37-43Q29-96 5-86Q-6-79-5-62" fill="#ffd55f"/>',
      '<path d="M-2-99q-41-8-44-33 28-1 44 33 13-41 51-34-6 30-51 34Z" fill="#82bc67"/>'
    ][index];
    return '<g class="sg-head"><path fill="'+s.color+'" d="'+shapes[index]+'"/>'+extra+cheeks+brow+eyes+glasses+mouth+'</g>';
  }
  function drawing(index,phase) {
    const s=stories[index], clock=s.time.split(':').map(Number);
    const hands='<g transform="translate(68 75)"><circle r="37" fill="#fff7dd"/><path stroke-width="4" d="M0-29v5M0 24v5M-29 0h5M24 0h5"/><path transform="rotate('+(clock[0]*30+clock[1]*.5)+')" d="M0 0V-16"/><path transform="rotate('+(clock[1]*6)+')" d="M0 0V-23"/><circle r="3" fill="currentColor"/></g>';
    const sky='<g transform="translate(326 -11)"><rect width="138" height="162" rx="3" fill="#f8ebcc"/><rect x="8" y="8" width="122" height="146" fill="'+(index===2?'#ffbd86':'#a7def9')+'"/><circle cx="91" cy="48" r="27" fill="#ffdb53"/><g class="sg-cloud"><path d="M31 89q-24-1-16-13 4-5 13-5Q22 51 44 48q18-3 21 17 9-8 20 0 17 19-2 21Z" fill="#fffaf1" stroke-width="2.4"/></g><path fill="#b8a5dd" d="M8 154v-41h16V95h31v59Z"/><path fill="#7999c7" d="M66 154v-35h26V92h38v62Z"/><path stroke-width="4" d="M34 107v6m10-6v6m-10 10v6m10-6v6m58-24v7m13-7v7m-13 10v7m13-7v7"/><path d="M69 8v146m-61-54h122"/></g>';
    const desk='<path fill="#ffdb97" d="M-550 291H1030v119H-550z"/><path opacity=".5" stroke-width="2" stroke="#c78652" d="M7 318h44m310 22h99m-121 16h42M19 341h16"/>';
    const plant='<g transform="translate(46 246)"><g class="sg-plant" fill="#63b572"><path d="M-7 15Q-67-38-35-66-16-75-7 15Z"/><path d="M-5 15Q-22-131 12-96Q28-79-5 15Z"/><path d="M-3 17Q29-82 45-57Q70-38-3 17Z"/></g><path fill="#ef845d" d="M-35 2h68l-8 50h-49Z"/><path fill="#fea579" d="M-36 0h72v13h-72Z"/><path d="M-12 26v3m24-3v3M-6 35q5 7 12 0"/></g>';
    const character='<g transform="translate(240 143)"><rect x="-95" y="21" width="190" height="163" rx="45" fill="#61526a"/><g class="sg-puppet"><path fill="'+s.shirt+'" d="M-112 151Q-111 36-4 41Q93 38 117 151Z"/><path d="M-42 62Q3 127 43 62" fill="#fff9de"/>'+head(index,phase)+'<g transform="translate(101 119)"><g class="sg-wave"><path d="M-24 9Q-6-9 4-4L20-46 46-35 23 21Q15 36-8 30Z" fill="'+s.shirt+'"/><path fill="'+s.color+'" d="M18-48Q-5-60 3-69 9-75 19-67Q9-94 19-95 26-99 32-77Q32-102 43-96 50-94 45-73 58-96 65-82 68-76 56-61 67-67 71-58 77-48 48-33Z"/></g></g></g></g>';
    const laptop='<g transform="translate(126 221)"><path d="M25 102 0 6Q-2 0 6 0H174q6 0 7 7l23 95Z" fill="#f0e6ff"/><rect x="22" y="98" width="212" height="11" rx="5" fill="#c5b7e3"/><path fill="#ff98b5" d="M101 70C50 44 83 23 97 41 105 18 149 29 101 70Z"/><path d="M23 19h33m-30 9h18" stroke="#b9adcc" stroke-width="5"/></g>';
    const mug='<g transform="translate(412 287)"><g class="sg-steam" stroke-width="5" stroke="#fff8e6"><path d="M-14-15q-11-11 0-19t0-20m17 39q-10-10 1-18"/></g><path fill="#fff8db" d="M20 3q38-1 34 20-4 17-32 16v-8q23-2 22-12 0-6-24-5Z"/><path fill="#ff9fb5" d="M-30-5h60v36q0 16-16 16h-28q-16 0-16-16Z"/><ellipse cy="-4" rx="30" ry="7" fill="#7f502c"/><path stroke="#fffdf4" stroke-width="6" d="M-16 6v23M0 9v27M16 6v23"/></g>';
    const notes='<g transform="translate(26 129) rotate(-10)"><rect width="38" height="42" fill="#ffdf62" stroke-width="2"/><path d="M9 15h21M9 23h17M9 31h14" stroke-width="2.5"/><path stroke="#ff9380" stroke-width="7" d="M13-4h15"/></g>';
    return svg(sky+hands+notes+desk+plant+character+laptop+mug,'0 0 480 354','sg-stage',3.5);
  }

  const list = Object.freeze(stories.map(({id,title})=>Object.freeze({id,title})));
  let active = null;
  const button=(cmd,text,css='',label='')=>'<button type="button" data-sg="'+cmd+'" class="sg-btn '+css+'"'+(label?' aria-label="'+label+'" title="'+label+'"':'')+'>'+text+'</button>';

  function open({onExit,onComplete,completed=[]}={}){
    if(active?.open) return;
    const dialog=document.createElement('dialog');
    active=dialog;
    const opener=document.activeElement;
    const done=new Set([...completed].filter(id=>stories.some(s=>s.id===id)));
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const first=stories.findIndex(s=>!done.has(s.id));
    let index=first<0?0:first,branch=-1,ending=-1,picker=false,paused=false,closed=false;
    const command = (action,label) => button(action,icon(action),'sg-round',label);
    const restart=()=>{branch=-1;ending=-1;picker=false;render()};
    const progress=() => done.size+'/'+stories.length;
    const next=()=>{
      for(let offset=1;offset<stories.length;offset++){
        const i=(index+offset)%stories.length;
        if(!done.has(stories[i].id)){index=i;restart();return;}
      }
      index=(index+1)%stories.length;restart();
    };
    function dismiss(){
      if(closed)return;
      closed=true;
      if(dialog.open) dialog.close();
      dialog.remove();
      document.documentElement.classList.remove('sg-lock');
      active=null;
      if(opener?.isConnected) opener.focus({preventScroll:true});
      if(typeof onExit==='function')onExit();
    }
    function steps(step){
      return '<div class="sg-step"><span class="sg-track" aria-hidden="true">'+
      [0,1,2].map(n=>'<i class="'+(n<=step?'sg-filled':'')+'"></i>').join('')+
      '</span>'+(step===2?'Đã đổi vai':('Lượt '+(step+1)+'/2'))+'</div>';
    }
    function showMenu(){
      return '<section class="sg-picker"><h2 id="sg-title" tabindex="-1">Hôm nay gặp ai?</h2>'+
        '<p>Chọn một cuộc trò chuyện. Bạn đã thử '+progress()+' tình huống.</p><div class="sg-grid">'+stories.map((s,i)=>{
          const face=svg(head(i,done.has(s.id)?'end':'start'),'-115 -145 230 260','sg-small-face',4);
          return '<button data-sg="pick-'+i+'" class="sg-btn sg-tile" style="--sg-tile:'+s.wall+';" type="button">'+
          (done.has(s.id)?'<span class="sg-stamp" aria-label="Đã chơi">'+icon('check')+'</span>':'')+face+
          '<span><span class="sg-person">'+s.name+' · '+s.time+'</span><b>'+s.title+'</b></span></button>';
        }).join('')+'</div>'+button('resume','Tiếp tục cuộc trò chuyện','sg-plain')+'</section>';
    }
    function replies(options){
      return '<div class="sg-options">'+options.map((c,n)=>button('reply-'+n,
        '<span class="sg-key" aria-hidden="true">'+(n+1)+'</span><span>'+c[0]+'</span>','sg-choice')).join('')+'</div>';
    }
    function scene(s){
      const choice=s.choices[branch],result=choice?.[2][ending],step=result?2:choice?1:0;
      const phase=['start','reply','end'][step];
      const actor='<div class="sg-stagebox sg-'+phase+'"><div class="sg-visual" aria-hidden="true">'+drawing(index,phase)+
        (step===2?'<span class="sg-burst">'+icon('star')+icon('star')+icon('star')+'</span>':'')+'</div>'+
        '<div id="sg-conversation" class="sg-chat"><strong>'+s.name+(step===2?' nghĩ thầm':' · '+s.time)+'</strong><p>'+
        (step===2?result[2]:step===1?choice[1]:s.line)+'</p></div></div>';
      const banner=steps(step)+'<h2 id="sg-title" tabindex="-1" aria-describedby="sg-detail sg-conversation">'+(step===2?'Nếu bạn là '+s.name+'…':s.title)+'</h2>';
      const detail=step===0?'<p>'+s.context+'</p>':
        '<p class="sg-said"><b>Bạn</b> '+(result?result[0]:choice[0])+'</p>'+(result?'<p class="sg-consequence">'+result[1]+'</p>':'');
      const question='<div class="sg-question"><strong>'+(step===1?'Bạn nói gì tiếp?':'Bạn sẽ đáp thế nào?')+'</strong>'+
        replies(step===1?choice[2]:s.choices)+'</div>';
      const onward=done.size===stories.length ? button('pick',icon('check')+'Xem lại cả 6 vai','sg-primary','Xem lại sáu tình huống') : button('next','Tình huống tiếp theo','sg-primary');
      const outro='<div class="sg-reflection"><strong>'+icon('star')+' Thử ngoài đời</strong><p>'+s.takeaway+'</p>'+
        '<div class="sg-actions">'+onward+
        button('again',icon('replay')+'Thử lại','sg-plain')+'</div></div>';
      return '<div class="sg-layout sg-phase-'+phase+'"><section class="sg-intro">'+banner+'<div id="sg-detail">'+detail+'</div></section>'+actor+
        (step<2?question:outro)+'</div>';
    }
    function render(){
      const s=stories[index];
      dialog.style.setProperty('--sg-bg',picker?'#fff4dc':s.paper);
      dialog.style.setProperty('--sg-wall',s.wall);
      dialog.style.setProperty('--sg-shirt',s.shirt);
      dialog.classList.toggle('sg-paused',paused);
      dialog.innerHTML='<div class="sg-top"><div class="sg-bar"><div class="sg-brand">'+icon('brand')+'Đổi vai</div>'+
        '<div class="sg-tools">'+(picker?'':button('pick',icon('grid')+'<span>Tình huống</span> '+progress(),'sg-menu','Chọn tình huống. Đã chơi '+progress()))+
        (motion.matches?'':command(paused?'play':'pause',paused?'Bật chuyển động':'Tạm dừng chuyển động'))+
        command('close','Thoát trò chơi')+'</div></div></div>'+
        '<div class="sg-body">'+(picker?showMenu():scene(s))+'</div>';
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;
      dialog.querySelector('#sg-title').focus({preventScroll:true});
    }
    function respond(n){
      if(picker||ending!==-1)return;
      if(branch===-1){branch=n;render();return;}
      ending=n;
      const {id,title}=stories[index];
      done.add(id);
      render();
      if(typeof onComplete==='function')onComplete({id,title});
    }
    dialog.addEventListener('click',evt=>{
      const target=evt.target.closest('button[data-sg]');
      if(!target||!dialog.contains(target))return;
      evt.stopPropagation();
      const [action,number]=target.dataset.sg.split('-');
      switch(action){
        case 'close':dismiss();break;
        case 'pick':
          if(number===undefined){picker=true;render();}
          else {index=Number(number);restart();}
          break;
        case 'resume':picker=false;render();break;
        case 'again':restart();break;
        case 'reply':respond(Number(number));break;
        case 'next':next();break;
        case 'pause':case 'play':{
          paused=!paused;
          dialog.classList.toggle('sg-paused',paused);
          target.innerHTML=icon(paused?'play':'pause');
          const label=paused?'Bật chuyển động':'Tạm dừng chuyển động';
          target.dataset.sg=paused?'play':'pause';
          target.title=label;
          target.setAttribute('aria-label',label);
          break;
        }
      }
    });
    dialog.addEventListener('keydown',evt=>{
      if(evt.metaKey||evt.ctrlKey||evt.altKey||evt.repeat||picker)return;
      if(evt.key==='1'||evt.key==='2'){evt.preventDefault();respond(Number(evt.key)-1);}
    });
    dialog.addEventListener('cancel',evt=>{evt.preventDefault();dismiss()});
    dialog.addEventListener('close',dismiss);
    dialog.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||paused||motion.matches||picker)return;
      const x=e.clientX/window.innerWidth-.5,y=e.clientY/window.innerHeight-.5;
      dialog.style.setProperty('--sg-gaze',(x*7).toFixed(2)+'px');
      dialog.style.setProperty('--sg-gaze-y',(y*6).toFixed(2)+'px');
    });
    dialog.className='sg-game';
    dialog.setAttribute('aria-label','Đổi vai · Trò chơi hội thoại');
    document.documentElement.classList.add('sg-lock');
    document.body.appendChild(dialog);
    render();
  }
  window.SceneGame=Object.freeze({open,list});
})();


