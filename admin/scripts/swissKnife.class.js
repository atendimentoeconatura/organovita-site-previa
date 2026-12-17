
/*	----------------------------------------------------------------- 
	Classe Swiss Knife - Utilitários de Desenvolvimento
	Desenvolvida por Anderson Triacca - anderson@andersontriacca.com
	Data de Criação: 19/02/2007
	Última Modificação: 27/05/2011
-----------------------------------------------------------------	*/
/*
*
*	Declaração da Classe
*
*/
function SwissKnife() {
	/*
	*
	*	Variáveis de Idioma
	*	0 = pt
	*	1 = es
	*	2 = en
	*
	*/
	var idioma = 0;
	var textos_temp0 = new Array()
	textos_temp0[0] = 'O Campo';
	textos_temp0[1] = 'é obrigat\u00F3rio';
	var textos_temp1 = new Array()
	textos_temp1[0] = 'El campo';
	textos_temp1[1] = 'es requerido';
	var textos_temp2 = new Array()
	textos_temp2[0] = 'The field';
	textos_temp2[1] = 'is binded';
	var textos = new Array();
	textos[0] = textos_temp0;
	textos[1] = textos_temp1;
	textos[2] = textos_temp2;

	
	/*
	*
	* 	@description			Adiciona Ouvintes a ações de DOM
	*
	*	@param		obj			Objeto a ser monitorado
	*	@param		evento		Evento do objeto a ser monitorado
	*	@param		funcao		função a disparar junto com o evento
		@return					void
	*
	*/
	SwissKnife.prototype.addListener = addListener;		
	function addListener(obj, evento, funcao) {
		if(window.attachEvent) {
			obj.attachEvent('on'+evento, funcao);
		} else{
			obj.addEventListener(evento, funcao, false);
		} 
	}
	
	/*
	*
	* 	@description			Busca Valores de Querystring
	*
	*	@param		string		Nome da variável a buscar
	*	@return					valor contido na variável "string"
	*
	*/
	var req = window.location.search.substr(1,window.location.search.length);
	var dbl = req.split('&');
	var aPrm = new Array();
	var aVal = new Array();
	var objQS = new Object();
	for (i=0;i < dbl.length;i++) {
	  aPrm[i+1] = dbl[i].substring(0,dbl[i].indexOf('='));
	  aVal[i+1] = unescape(dbl[i].substring(dbl[i].indexOf('=')+1,dbl[i].length));
	  objQS[aPrm[i+1]] = aVal[i+1];
	}
	SwissKnife.prototype.retornarQueryString = retornarQueryString;		
	function retornarQueryString(string) {
	  return eval("objQS." + string);
	}
	
	/*
	*
	* 	@description			Substitui o conteúdo de uma DIV por um objeto SWF
	*
	*	@param		swf			Caminho do SWF a substituir
	*	@param		alvo		Elemento jquery a ser preenchido com o SWF
	*	@param		altura		Altura do SWF
	*	@param		largura		Largura do SWF
	*	@param		[variavel]	Array com as variáveis a Inserir dentro do SWF
	*	@param		[valor]		Array com os valores a Inserir dentro do SWF
	*	@return					void
	*
	*/
	SwissKnife.prototype.addSwf = addSwf;		
	function addSwf(swf, alvo, largura, altura, variavel, valor){
		// Ajustando as variáveis
		flashVars = '';
		for(i=0; i<variavel.length;i++){
			if(i==0){
				flashVars += variavel[i]+'='+valor[i];
			} else{
				flashVars += '&'+variavel[i]+'='+valor[i];
			}
		}
		
		// Criando o código e inserindo na página
		codigo_swf = "<embed type='application/x-shockwave-flash' width='"+largura+"' height='"+altura+"' src='"+swf+"' flashvars='"+flashVars+"' wmode='transparent' allowscriptaccess='always' allowfullscreen='true'></embed>";
		alvo.attr('innerHTML', codigo_swf);
	}
	
	/*
	*
	* 	@description			Sorteia um Número Randômico entre 1 e "limite"
	*
	*	@param		limite		Maior número a ser gerado
	*	@return					Número sorteado
	*
	*/
	SwissKnife.prototype.randomico = randomico;
	function randomico(limite){
		limite += 1;
		num = Math.floor(Math.random()*limite);
		if(num == 0){
			randomico(limite-1);
		} else{
			return num;
		}
	}
	
	/*
	*
	* 	@description			Verifica valores nos índices de um Array
	*
	*	@param		array		Array a ser consultado
	*	@param		valor		Valor a buscar dentro do Array
	*	@return		boolean		False se o valor não for encontrado no array, o valor se o mesmo for encontrado
	*
	*/
	SwissKnife.prototype.in_array = in_array;
	function in_array(array, valor){
		var retorno = false;
		for(axyoqyasds=0;axyoqyasds<array.length;axyoqyasds++){
			if(array[axyoqyasds] == valor){
				retorno = valor;	
			}
		}
		return retorno;
	}
	
	/*
	*



	* 	@description			Faz validação e limpeza automática dos campos do formulário
	*
	*	@return					void
	*
	*/
	SwissKnife.prototype.validaFormularios = validaFormularios;
	function validaFormularios(){
		// Decalaração das Variáveis
		formularios = new Array();

		var inputs = new Array();
		var textareas = new Array();
		var valores_padrao = new Array();
		contador = 0;
		
		// Pegando todos formulários, inputs text e textareas e largando nas variáveis
		$('form').each(function(){
			if(!$(this).hasClass('form_ignorar')){
				formularios[contador] = $(this);
				inputs[contador] = new Array();
				textareas[contador] = new Array();
				valores_padrao[contador] = new Array();
				$('input', this).each(function(){
					if($(this).attr('type') == 'text' || $(this).attr('type') == 'password'){
						inputs[contador].push($(this));
						if($(this).attr('name') != 'email'){
							valores_padrao[contador].push($(this).val());
						}
					}
				})
				$('textarea', this).each(function(){
					textareas[contador].push($(this));	
					valores_padrao[contador].push($(this).attr('innerHTML'));
				})
				contador++;
			}
		})

		// Fazendo a limpeza dos inputs de texto
		for(i=0;i<inputs.length;i++){
			campos_limpar = inputs[i];
			for(j=0;j<campos_limpar.length;j++){
				var contador = i;
				var valor = false;
				campos_limpar[j].attr('rel', j);
				campos_limpar[j].focus(function(j){
					valor = in_array(valores_padrao[contador], $(this).val());
					if(valor){
						$(this).val('');	
					}
				})
				campos_limpar[j].blur(function(){
					if($(this).val() == '' && valor){
						$(this).val(valor);	
					} else if($(this).val() == ''){
						numero_input = $(this).attr('rel');
						$(this).val(valores_padrao[contador][numero_input]);	
					}
				})
			}
		}
		
		// Fazendo a limpeza dos textareas
		for(i=0;i<textareas.length;i++){
			for(j=0;j<textareas[i].length;j++){
				var contador = i;
				var valor = false;
				textareas[i][j].focus(function(){
					valor = in_array(valores_padrao[contador], $(this).val());
					if(valor){
						$(this).val('');	
					}
				})
				textareas[i][j].blur(function(){
					if($(this).val() == '' && valor){
						$(this).val(valor);	
					}
				})
			}
		}
		// Monitorando o submit dos Formulários
		for(i=0;i<formularios.length;i++){
			var contador ;
			formularios[i].attr('id', i);
			formularios[i].submit(function(){
				contador = $(this).attr('id');
				var retorno = true;
				if(!validaInputs($(this), inputs[contador], valores_padrao[contador])){
					retorno = false;
				} else{
					if(!validaTextareas($(this), textareas[contador], valores_padrao[contador])){
						retorno = false;
					}
				}
				return retorno;
			})
		}
	}
	
	/*
	*
	* 	@description			Faz validação dos campos Input do formulário
	*
	*	@param		form		Formulário a ser validado
	*	@param		campos		Array contendo os inputs a serem validados
	*	@param		valores		Array contendo os valores originais dos campos
	*	@return					boolean
	*
	*/
	function validaInputs(form, campos, valores){
		var retorno = true;
		var campo = false;
		for(k=0;k<campos.length;k++){
			if(campos[k].attr('accept') == 'binded'){
				if(campos[k].val() == '' || !!in_array(valores, campos[k].val())){
					retorno = false;
				}
				if(campos[k].attr('id') == 'email'){
					var expression = new RegExp(/^[A-Za-z0-9_\-\.]+@[A-Za-z0-9_\-\.]{2,}\.[A-Za-z0-9]{2,}(\.[A-Za-z0-9])?/);
					if(!expression.test(campos[k].val())){
						retorno = false;
					}
				}
				if(campos[k].attr('id') == 'cpf'){
					if(!valida_cpf(campos[k].val())){
						retorno = false;
					}
				}
				if(!retorno){
					alert(textos[idioma][0]+' "'+campos[k].attr('title')+'" '+textos[idioma][1]);
					campos[k].focus();
					return false;
				}
			}
		}
		return true;
	}
	
	/*
	*
	* 	@description			Faz validação dos textareas do formulário
	*
	*	@param		form		Formulário a ser validado
	*	@param		campos		Array contendo os inputs a serem validados
	*	@param		valores		Array contendo os valores originais dos campos
	*	@return					boolean
	*
	*/
	function validaTextareas(form, campos, valores){
		var retorno = true;
		var campo = false;
		for(k=0;k<campos.length;k++){
			if(campos[k].attr('accept') == 'binded'){
				if(campos[k].val() == '' || !!in_array(valores, campos[k].val())){
					retorno = false;
				}
				if(campos[k].attr('id') == 'email'){
					var expression = new RegExp(/^[A-Za-z0-9_\-\.]+@[A-Za-z0-9_\-\.]{2,}\.[A-Za-z0-9]{2,}(\.[A-Za-z0-9])?/);
					if(!expression.test(campos[k].val())){
						retorno = false;
					}
				}
				if(!retorno){
					alert(textos[idioma][0]+' "'+campos[k].attr('title')+'" '+textos[idioma][1]);
					campos[k].focus();
					return false;
				}
			}
		}
		return true;
	}
	
	/*
	*
	* 	@description			Função que pré-carrega uma imagem no cache no navegador
	*
	*	@param		caminho		Caminho da imagem a pré-carregar
	*	@return		boolean		true se a imagem estiver carregada, false se não estiver
	*
	*/
	SwissKnife.prototype.preCarrega = preCarrega;
	function preCarrega(caminho){
		var objImagem = new Image();
		objImagem.src=caminho;
		objImagem.onload = function(){
			return true;
		}
		objImagem.onerror = function(){
			return false;
		}
	}
	
	/*
	*
	* 	@description			Função que criptografa uma string no padrão base64
	*
	*	@param		input		String		String a Ser criptografada
	*	@return					String		String criptografada
	*
	*/
	SwissKnife.prototype.base64_encode = base64_encode;
	var keyStr = "ABCDEFGHIJKLMNOP"+"QRSTUVWXYZabcdef"+"ghijklmnopqrstuv"+"wxyz0123456789+/"+"=";
	function base64_encode(input) {
	  input = escape(input);
	  var output = "";
	  var chr1, chr2, chr3 = "";
	  var enc1, enc2, enc3, enc4 = "";
	  var i = 0;
	
	  do {
		 chr1 = input.charCodeAt(i++);
		 chr2 = input.charCodeAt(i++);
		 chr3 = input.charCodeAt(i++);
	
		 enc1 = chr1 >> 2;
		 enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
		 enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
		 enc4 = chr3 & 63;
	
		 if (isNaN(chr2)) {
			enc3 = enc4 = 64;
		 } else if (isNaN(chr3)) {
			enc4 = 64;
		 }
	
		 output = output +
			keyStr.charAt(enc1) +
			keyStr.charAt(enc2) +
			keyStr.charAt(enc3) +
			keyStr.charAt(enc4);
		 chr1 = chr2 = chr3 = "";
		 enc1 = enc2 = enc3 = enc4 = "";
	  } while (i < input.length);
	
	  return output;
	}
	
	/*
	*
	* 	@description			Função que descriptografa uma string do padrão base64
	*
	*	@param		input		String		String a Ser descriptografada
	*	@return					String		String descriptografada
	*
	*/
	SwissKnife.prototype.base64_decode = base64_decode;
	function base64_decode(input) {
	  var output = "";
	  var chr1, chr2, chr3 = "";
	  var enc1, enc2, enc3, enc4 = "";
	  var i = 0;
	  var base64test = /[^A-Za-z0-9\+\/\=]/g;
	  if (base64test.exec(input)) {
		 alert("Anten\u00E7\u00E3o! Alguns caracteres s\u00E3o inv\u00E1lidos e podem ocorrer erros na convers\u00E3o.");
	  }
	  input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");
	
	  do {
		 enc1 = keyStr.indexOf(input.charAt(i++));
		 enc2 = keyStr.indexOf(input.charAt(i++));
		 enc3 = keyStr.indexOf(input.charAt(i++));
		 enc4 = keyStr.indexOf(input.charAt(i++));
	
		 chr1 = (enc1 << 2) | (enc2 >> 4);
		 chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
		 chr3 = ((enc3 & 3) << 6) | enc4;
	
		 output = output + String.fromCharCode(chr1);
	
		 if (enc3 != 64) {
			output = output + String.fromCharCode(chr2);
		 }
		 if (enc4 != 64) {
			output = output + String.fromCharCode(chr3);
		 }
	
		 chr1 = chr2 = chr3 = "";
		 enc1 = enc2 = enc3 = enc4 = "";
	
	  } while (i < input.length);
	
	  return unescape(output);
	}
	
	/*
	*
	* 	@description			Função que valida um CPf padrão brasileiro
	*
	*	@param		cpf			String		Número de CPF a ser validade
	*	@return					Boolean		True se "cpf" for válido, false se não for
	*
	*/
	SwissKnife.prototype.valida_cpf = valida_cpf;
	function valida_cpf(cpf){
		//Removendo Caracters Especiais
		cpf = soNumeros(cpf);
		
		//Validando os Números	
		var numeros, digitos, soma, i, resultado, digitos_iguais;
		digitos_iguais = 1;
		if (cpf.length < 11)
			return false;
		for (i = 0; i < cpf.length - 1; i++)
			if (cpf.charAt(i) != cpf.charAt(i + 1))
				  {
				  digitos_iguais = 0;
				  break;
				  }
		if (!digitos_iguais)
			{
			numeros = cpf.substring(0,9);
			digitos = cpf.substring(9);
			soma = 0;
			for (i = 10; i > 1; i--)
				  soma += numeros.charAt(10 - i) * i;
			resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
			if (resultado != digitos.charAt(0))
				  return false;
			numeros = cpf.substring(0,10);
			soma = 0;
			for (i = 11; i > 1; i--)
				  soma += numeros.charAt(11 - i) * i;
			resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
			if (resultado != digitos.charAt(1))
				  return false;
			return true;
			}
		else
			return false;
	}
	
	//Validação de CNPJ
	SwissKnife.prototype.valida_cnpj = valida_cnpj;
	function valida_cnpj(cnpj){
		//Removendo Caracteres Especiais
		cnpj = soNumeros(cnpj);
		
		//Validando o CNPJ
		var numeros, digitos, soma, i, resultado, pos, tamanho, digitos_iguais;
		digitos_iguais = 1;
		if (cnpj.length != 14)
			return false;
		for (i = 0; i < cnpj.length - 1; i++)
			if (cnpj.charAt(i) != cnpj.charAt(i + 1))
				  {
				  digitos_iguais = 0;
				  break;
				  }
		if (!digitos_iguais)
			{
			tamanho = cnpj.length - 2
			numeros = cnpj.substring(0,tamanho);
			digitos = cnpj.substring(tamanho);
			soma = 0;
			pos = tamanho - 7;
			for (i = tamanho; i >= 1; i--)
				  {
				  soma += numeros.charAt(tamanho - i) * pos--;
				  if (pos < 2)
						pos = 9;
				  }
			resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
			if (resultado != digitos.charAt(0))
				  return false;
			tamanho = tamanho + 1;
			numeros = cnpj.substring(0,tamanho);
			soma = 0;
			pos = tamanho - 7;
			for (i = tamanho; i >= 1; i--)
				  {
				  soma += numeros.charAt(tamanho - i) * pos--;
				  if (pos < 2)
						pos = 9;
				  }
			resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
			if (resultado != digitos.charAt(1))
				  return false;
			return true;
			}
		else
			return false;
	} 
	
	SwissKnife.prototype.soNumeros = soNumeros;
	function soNumeros(v){
		return v.replace(/\D/g,"");
	}
	
	SwissKnife.prototype.limpa_modelo = limpa_modelo;
	function limpa_modelo(v){
		v = v.replace('.', '');
		v = v.replace('-', '');
		v = v.replace('_', '');
		v = v.replace(',', '');
		v = v.replace('/', '');
		v = v.replace('\\', '');
		return v;
	}
	
	// # Função de mostrar o carregador
	SwissKnife.prototype.mostrar_carregador = mostrar_carregador;
	function mostrar_carregador(){
		$('body').append('<div class="carregador" style="width: 100%; height: 100%; position:fixed; top: 0; left: 0; background: #fff; opacity: 0.80; cursor: wait; z-index: 30000;"></div>');
		$('.carregador').fadeIn('fast');
	}
	
	// # Função de remover o carregador
	SwissKnife.prototype.remover_carregador = remover_carregador;
	function remover_carregador(){
		$('.carregador').fadeOut(500);
		setInterval("$('.carregador').remove()");
	}
	
}