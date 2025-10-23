$(function() {
    var swiper = new Swiper(".mainVisual", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
    var swiper = new Swiper(".benefit", {
      pagination: {
        el: ".swiper-pagination",
        type: "progressbar",
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
})
$(function () {
  // 탭 클릭 이벤트
  $('.tabMenu li').on('click', function (e) {
    e.preventDefault(); // a 태그 기본동작 막기

    const index = $(this).index(); // 클릭한 탭의 인덱스

    // 1. 모든 탭에서 'on' 제거
    $('.tabMenu li').removeClass('on');

    // 2. 현재 클릭된 탭에만 'on' 추가
    $(this).addClass('on');

    // 3. 모든 아이템 리스트 숨기기 (on 제거)
    $('.recomItemList').removeClass('on');

    // 4. 인덱스에 해당하는 recomItemList만 보여주기
    $('.recomItemList').eq(index).addClass('on');
  });
});
$('.btn_close').on('click', function(){
  $('.skip_event').stop().slideUp();
})
