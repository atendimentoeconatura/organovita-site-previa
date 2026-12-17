/*#########################
#### START DO SITE
##########################*/
$(document).ready(function(){

	/*#########################
	#### SLIDER MAIN BANNER
	##########################*/
		$total_slides = 0;
		$(".owl-carousel-main li").each(function(){
			$total_slides++;
		})
		$(".owl-carousel-main").each(function() {
			$w = $("#banner").width();
			$(".owl-carousel-main li").width($w);
			$(".owl-carousel-main li img").width($w);
			$(".owl-carousel-main").owlCarousel({
				dots: true,
				autoplay:true,
				autoWidth:true,
				autoplayTimeout: 5000,
				autoplayHoverPause:true,
				margin:0,
				items:1,
				singleItem:true,
				stagePadding: 0,
				loop: true,
				dotsContainer: '.centro_passador .passador div'
			});											
		});
		if($total_slides > 1){
			$('#banner .passador').stop().fadeIn(120)
		}
		$('#banner .passador span.proximo').click(function(e){
			e.preventDefault();
			$(".owl-carousel-main").trigger('next.owl.carousel');
		})	
		$('#banner .passador span.anterior').click(function(e){
			e.preventDefault();
			$(".owl-carousel-main").trigger('prev.owl.carousel');
		})			
})