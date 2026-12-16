$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){

	var TOTAL = $('.balloons').length;  // jumlah balon = jumlah huruf nama
	var settled = false;  // true setelah tombol "Selamat Ulang Tahun" ditekan

	// Hitung ukuran balon & susunan baris sesuai lebar layar
	// Nama pendek (sampai 7 huruf) atau layar lebar: 1 baris. Nama panjang di layar sempit: 2 baris
	function layoutInfo(){
		var W = $(window).width();
		var rows = (W >= 1150 || TOTAL <= 7) ? [TOTAL] : [4, TOTAL - 4];
		var widest = Math.max.apply(null, rows);
		var s = Math.min(100, Math.floor((W - 20) / widest));
		return {W: W, rows: rows, s: s};
	}

	// Skalakan balon (dan hurufnya) supaya muat di layar
	function sizeBalloons(){
		var l = layoutInfo();
		var h = Math.round(l.s * 1.83);
		$('.balloons').css({
			'width': l.s,
			'height': h,
			'background-size': l.s + 'px ' + h + 'px'
		});
		$('.balloons h2').css({
			'font-size': Math.round(l.s * 0.5) + 'px',
			'margin-top': Math.round(l.s * 0.2) + 'px',
			'margin-bottom': 0
		});
	}

	// Susun balon membentuk tulisan nama
	function settle(duration){
		var l = layoutInfo();
		var h = Math.round(l.s * 1.83);
		var idx = 0;
		for (var row = 0; row < l.rows.length; row++){
			var inRow = l.rows[row];
			for (var col = 0; col < inRow; col++){
				idx++;
				var left = Math.round(l.W / 2 - (inRow * l.s) / 2 + col * l.s);
				var top = 240 + row * Math.round(h * 0.72);
				var $b = $('#b' + idx);
				if (duration > 0){
					var curTop = $b.css('top'), curLeft = $b.css('left');
					$b.css({top: curTop, left: curLeft, bottom: 'auto'});
					$b.animate({top: top, left: left}, duration);
				} else {
					$b.css({top: top, left: left, bottom: 'auto'});
				}
			}
		}
	}

	$(window).resize(function(){
		sizeBalloons();
		if (settled){
			$('.balloons').stop(true);
			settle(0);
		}
	});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	// Satu fungsi untuk semua balon: terbang acak sampai balon disusun
	function loop(n) {
		var W = $(window).width(), H = $(window).height();
		var randleft = Math.max(0, W - 100) * Math.random();
		var randbottom = Math.max(0, H - 200) * Math.random();
		$('#b' + n).animate({left: randleft, bottom: randbottom}, 10000, function(){
			if (!settled) { loop(n); }
		});
	}

	$('#balloons_flying').click(function(){
		sizeBalloons();
		$('.balloon-border').animate({top:-500},8000);
		for (var n = 1; n <= TOTAL; n++){
			// pola putar bergantian seperti aslinya
			var one = (n === 1 || n === 4 || n === 5 || n === 7 || n === 9 || n === 11);
			$('#b' + n).addClass(one ? 'balloons-rotate-behaviour-one' : 'balloons-rotate-behaviour-two');
			loop(n);
		}

		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});


	$('#wish_message').click(function(){
		settled = true;
		$('.balloons').stop(true);
		sizeBalloons();
		settle(500);
		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});

	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});

		// jumlah paragraf pesan dihitung otomatis
		var total = $('.message p').length;
		var last = total + 3;

		function msgLoop (i) {
			$(".message p:nth-child("+i+")").fadeOut('slow').delay(800).promise().done(function(){
			i=i+1;
			$(".message p:nth-child("+i+")").fadeIn('slow').delay(1000);
			if(i==last){
				$(".message p:nth-child("+(last-1)+")").fadeOut('slow').promise().done(function () {
					$('.cake').fadeIn('fast');
				});

			}
			else{
				msgLoop(i);
			}

		});
		}

		msgLoop(0);

	});
});
