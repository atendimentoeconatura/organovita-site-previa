/*#############################
##### JS gerais a todas páginas
#############################*/

// Incialização do website
$(document).ready(function(){
	/*#############################
	##### Ações Header
	#############################*/
		// # Clique do H1
		$('h1').click(function(e){
			e.preventDefault();
			window.location = root;
		})

		// # Menu mobile
		$('.bt_fechar_mobile').click(function(e){
			e.preventDefault();
			$('.menu_mobile').removeClass('aberto');
		})
		$('.bt_menu_mobile').click(function(e){
			e.preventDefault();
			$('.menu_mobile').addClass('aberto');
			tamanhos_basicos();
		})

		// # Marca o menu
		$('.bt_'+pagina).addClass('selected');
		if(pagina == 'blog_interno'){
			$('.bt_blog').addClass('selected');
		}

		// # Controle menu mobile
		$('.bt_abrir_menu_mobile').click(function(e){
			e.preventDefault();
			$('#pag_menu').stop().addClass('aberto');
		})	
		$('.bt_fechar_menu_mobile').click(function(e){
			e.preventDefault();
			$('#pag_menu').stop().removeClass('aberto');
		})



	/*#############################
	##### Ações de Rolagem
	#############################*/
		// # Botão de rolar automático
		$('.bt_rolar').click(function(e){
			e.preventDefault();
			$("html, body").animate({ scrollTop: $('.limite_bt_rolar').offset().top-94}, {duration: 420, easing: "easeOutCubic"});
		})

		// # Adiciona classe de reduzir o mobile ao rolar
		/*if(pagina != 'nosso_blog'){
			$(window).scroll(function(){
				// # Move o menu
				$max = 100;
				if(pagina == 'index'){
					$max = $(window).height()/1.5;				
				}			
				if($(window).scrollTop() >= $max){
					$('header').addClass('ativo');
				} else {
					$('header').removeClass('ativo');
				}		
			})			
		}*/

		// ## Carrossel quem somos
		$('#quem_somos .owl-carousel').owlCarousel({
		    items: 1,
		    loop: true,
		    autoplay: true,
		    autoplayTimeout: 4000,
		    nav: false,
		    dots: false,
		  })
		  $('#quem_somos .anterior').click(function(){
		    $('#quem_somos .owl-carousel').trigger('prev.owl.carousel');
		  });
		  $('#quem_somos .proximo').click(function(){
		    $('#quem_somos .owl-carousel').trigger('next.owl.carousel');
		  });

	/*#############################
	##### Ações de Mídias
	#############################*/
		$('.bt_video').click(function(e){
			e.preventDefault();
			$code_video = $(this).data('codigo');
			$w = $(this).width();
			$h = $(this).height();
			$html = '<iframe width="'+$w+'" height="'+$h+'" src="https://www.youtube.com/embed/'+$code_video+'" frameborder="0" allow="accelerometer; autoplay; muted; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>'
			$('.mask_video', $(this)).html($html);
		})			
})