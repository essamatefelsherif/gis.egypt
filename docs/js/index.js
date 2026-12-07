/**
 * @module  gis-egypt
 * @desc    A module to implement the web map.
 */

/** @const map_center {object} - fixed map center throughout all screens */
const map_center = L.latLng(28.652031, 30.750732);

/** @const map_zoom {number} - fixed zoom level throughout all screens */
const map_zoom = 5;

/** @var map_html {object} - variable to hold the HTMLElement object */
let map_html;

/** @var map_leaflet {object} - variable to hold the Leaflet Map object */
let map_leaflet;

/** @var basemap_layers {object} - variable to hold the TileLayer objects */
let basemap_layers;

/** @var basemap_layers {object} - variable to hold the default TileLayer object */
let basemap_default;

/* variables to hold GeoJSON administrative objects */
let geojson_layer_eg0, geojson_layer_eg1, geojson_layer_eg2;

/* variables to hold GeoJSON population objects */
let geojson_layer_pop_0, geojson_layer_pop_1, geojson_layer_pop_2;

const pop_style_0 = ['#eff3ff','#bdd7e7','#6baed6','#3182bd','#08519c'],
	  pop_style_1 = ['#edf8e9','#bae4b3','#74c476','#31a354','#006d2c'],
	  pop_style_2 = ['#feedde','#fdbe85','#fd8d3c','#e6550d','#a63603'];

let pop_style_current = null;

let msg;

const my_credit = '<a href="https://essamatefelsherif.github.io/whoami" target="_blank" title="Essam A. El-Sherif">Essam A. El-Sherif</a>';

/**
 * @func
 * @desc function to run upon loading the web page.
 */
window.onload = () => {
	'use strict';

	init_basemap('Open Street');

	msg = L.themeMessageBox('', {position: 'bottomright', msgClassName:'egy-tooltip', className: 'egy-leaflet-control-messagebox', title: 'Open Message Box'});

	init_egypt();

	map_html= document.getElementById('mapid');

	map_leaflet = L.map(map_html, {
		zoomControl        : false,
		attributionControl : false,
		dragging           : true,
		doubleClickZoom :'center',
		scrollWheelZoom :'center',
	});

	screen_1();
};

/**
 * @func
 * @param {string} title - The default TileLayer object title.
 * @desc  Initialize the basemap_layers and basemap_default with TileLayer objects.
 */
function init_basemap(title){
	'use strict';

	const provider = L.tileLayerProvider();

	if(document.location.protocol === 'https:' || document.location.protocol === 'file:'){
		basemap_layers  = provider.getProviderTitleSsl();
	}
	else{
		basemap_layers  = provider.getProviderTitleUrl();
	}

	const basemap_credits = provider.getProviderTitleCredit();

	for(let title in basemap_layers){
		Object.defineProperty(basemap_layers, title, {enumerable: false});
		Object.defineProperty(basemap_credits, title, {enumerable: false});
	}

	basemap_layers ['Open Street'] = basemap_layers['OSM Standard'];
	basemap_credits['Open Street'] = basemap_credits['OSM Standard'];

	basemap_layers ['Satellite'] = basemap_layers['Google Satellite'];
	basemap_credits['Satellite'] = basemap_credits['Google Satellite'];

	basemap_layers ['Toner'] = basemap_layers['Stamen Toner Background'];
	basemap_credits['Toner'] = basemap_credits['Stamen Toner Background'];

	basemap_layers ['Watercolor'] = basemap_layers['Stamen Watercolor'];
	basemap_credits['Watercolor'] = basemap_credits['Stamen Watercolor'];

	for(let k in basemap_layers){
		basemap_layers[k] = L.tileLayer(basemap_layers[k], { attribution: basemap_credits[k] });
	}

	basemap_default = basemap_layers[title];
}

/**
 * @func
 *
 */
function init_egypt(){
	'use strict';

	var flag_path = './img/gis/egypt', flag;
	var egyptFeaturesPop = L.egyptFeaturesPop();

	var geojson_eg0 = egyptFeaturesPop.getEgyptFeatures().eg0;
	var geojson_eg1 = egyptFeaturesPop.getEgyptFeatures().eg1;
	var geojson_eg2 = egyptFeaturesPop.getEgyptFeatures().eg2;

	var pop = egyptFeaturesPop.getEgyptPop();

	geojson_layer_eg0 = L.geoJSON(geojson_eg0, {style: styleFeature,   onEachFeature: bindFeature_0});
	geojson_layer_eg1 = L.geoJSON(geojson_eg1, {style: styleFeature,   onEachFeature: bindFeature_1});
	geojson_layer_eg2 = L.geoJSON(geojson_eg2, {style: styleFeature_2, onEachFeature: bindFeature_2});

	geojson_layer_pop_0 = L.geoJSON(geojson_eg1, {style: styleFeaturePop_0, onEachFeature: bindFeaturePop});
	geojson_layer_pop_1 = L.geoJSON(geojson_eg1, {style: styleFeaturePop_1, onEachFeature: bindFeaturePop});
	geojson_layer_pop_2 = L.geoJSON(geojson_eg1, {style: styleFeaturePop_2, onEachFeature: bindFeaturePop});

	geojson_layer_eg0.on('click', connectToMsg);
	geojson_layer_eg1.on('click', connectToMsg);
	geojson_layer_eg2.on('click', connectToMsg);

	geojson_layer_pop_0.on('click', connectToMsg);
	geojson_layer_pop_1.on('click', connectToMsg);
	geojson_layer_pop_2.on('click', connectToMsg);

	function connectToMsg(){
		if(msg.options.collapsed){
			!msg.isExpanded() ? msg.expand() : msg.collapse();
		}
	}

	function styleFeature(feature){
		var st={};

		st.stroke = true;
		st.color = '#3388ff';
		st.weight = 2;
		st.opacity = 1.0;
		st.lineCap = 'round';
		st.lineJoin = 'round';
		st.fillColor = '#3388ff'
		st.fill = true;
		st.fillOpacity = 0.1;

		return st;
	}

	function styleFeature_2(feature){
		var st=styleFeature(feature);

		st.dashArray ='7';
		return st;
	}

	function styleFeaturePop(feature){
		var st = {};

		st.stroke = true;
		st.color = '#000';
		st.weight = 1;
		st.opacity = 1.0;
		st.lineCap = 'round';
		st.lineJoin = 'round';
		st.fill = true;
		st.fillOpacity = 0.8;

		return st;
	}
	function styleFeaturePop_0(feature){
		var st = styleFeaturePop(feature);

		var population = pop[feature['properties']['ADM1_PCODE']];
		var populationCat = setPopCat(population, 5, 2000000);

		st.fillColor = pop_style_0[populationCat];

		return st;
	}
	function styleFeaturePop_1(feature){
		var st = styleFeaturePop(feature);

		var population = pop[feature['properties']['ADM1_PCODE']];
		var populationCat = setPopCat(population, 5, 2000000);

		st.fillColor = pop_style_1[populationCat];

		return st;
	}
	function styleFeaturePop_2(feature){
		var st = styleFeaturePop(feature);

		var population = pop[feature['properties']['ADM1_PCODE']];
		var populationCat = setPopCat(population, 5, 2000000);

		st.fillColor = pop_style_2[populationCat];

		return st;
	}

	function bindFeature_0(feature, layer){
		var tooltip_content;

		if(feature.properties['ADM0_EN']){
			tooltip_content = '<div class="egy-tooltip-title">';
			tooltip_content += (feature.properties['ADM0_EN'] + ' / ' + '<span class="arabic">' + feature.properties['ADM0_AR']);
			tooltip_content += '</span></div>';
		}else
			tooltip_content = 'NA';

		flag = flag_path + '/' + (feature.properties['ADM0_PCODE'] + '.png');
		tooltip_content += ('<div><hr><img class="egy-tooltip-img" src="' + flag + '"></div>');

		layer.bindTooltip(tooltip_content, {sticky: false, className:'egy-tooltip'});

		setLayerEvent(layer);
	}
	function bindFeature_1(feature, layer){
		var tooltip_content;

		if(feature.properties['ADM1_EN']){
			tooltip_content = '<div class="egy-tooltip-title">';
			tooltip_content += (feature.properties['ADM0_EN'] + ' / ' + '<span class="arabic">' + feature.properties['ADM0_AR']);
			tooltip_content += '</span></div><div>';
			tooltip_content += (feature.properties['ADM1_EN'] + ' / ' + '<span class="arabic">' + feature.properties['ADM1_AR']);
			tooltip_content += '</span></div>';
		}
		else
			tooltip_content = 'NA';

		flag = flag_path + '/' + (feature.properties['ADM1_PCODE'] + '.png');
		tooltip_content += ('<div><hr><img class="egy-tooltip-img" src="' + flag + '"></div>');

		layer.bindTooltip(tooltip_content, {sticky: false, className:'egy-tooltip'});

		setLayerEvent(layer);
	}
	function bindFeature_2(feature, layer){
		var tooltip_content;

		if(feature.properties['ADM2_EN']){
			tooltip_content = '<div class="egy-tooltip-title">';
			tooltip_content += (feature.properties['ADM0_EN'] + ' / ' + '<span class="arabic">' + feature.properties['ADM0_AR']);
			tooltip_content += '</span></div><div>';
			tooltip_content += (feature.properties['ADM1_EN'] + ' / ' + '<span class="arabic">' + feature.properties['ADM1_AR'] + '</span></div>');
			tooltip_content += '<div>'
			tooltip_content += (feature.properties['ADM2_EN'] + ' / ' + '<span class="arabic">' + feature.properties['ADM2_AR']);
			tooltip_content += '</span></div>';
		}
		else
			tooltip_content = 'NA';

		flag = flag_path + '/' + (feature.properties['ADM1_PCODE'] + '.png');
		tooltip_content += ('<div><img class="egy-tooltip-img" src="' + flag + '"></div>');

		layer.bindTooltip(tooltip_content, {sticky: false, className:'egy-tooltip'});

		setLayerEvent(layer);
	}

	function setLayerEvent(layer){
		var tooltip = layer.getTooltip();

		layer.on('mouseover', function(){
			this.setStyle({fillOpacity:0.3});
			msg.setContent(tooltip.getContent());
			if(msg.isExpanded())
				this.closeTooltip();
		});

		layer.on('mouseout', function(){
			this.setStyle({fillOpacity:0.1});
			msg.setContent('');
		});

		layer.on('click', function(){
			this.toggleTooltip();
		});
	}

	function bindFeaturePop(feature, layer){
		layer['pop'] = pop[feature['properties']['ADM1_PCODE']];
		layer['popCat'] = setPopCat(layer['pop'], 5, 2000000);
		layer['popTotal'] = pop[feature['properties']['ADM0_PCODE']];

		var tooltip_content,
			n = new Intl.NumberFormat().format(layer['pop']),
			p = (new Number((layer['pop']/layer['popTotal'])*100)).toFixed(2),
			t = new Intl.NumberFormat().format(layer['popTotal']);

		if(feature.properties['ADM1_EN']){
			tooltip_content = '<div class="egy-tooltip-title">';
			tooltip_content += (feature.properties['ADM1_EN'] + ' / ' + '<span class="arabic">' + feature.properties['ADM1_AR']);
			tooltip_content += '</span></div>';
			tooltip_content += '<div style="text-align:left">Population: ' + n + ' (' + p + '%)' +'</div>';
			tooltip_content += '<div style="text-align:left">Population Total: ' + t + '</div>';
		}

		layer.bindTooltip(tooltip_content, {sticky: true, className:'egy-tooltip'});

		setPopLayerEvent(feature, layer);
	}

	function setPopLayerEvent(feature, layer){
		var tooltip = layer.getTooltip();

		layer.on('mouseover', function(){
			var pop_style;
			if(pop_style_current !== null)
				switch(pop_style_current){
					case 0: pop_style = pop_style_0; break;
					case 1: pop_style = pop_style_1; break;
					case 2: pop_style = pop_style_2; break;
				}

			var content = tooltip.getContent();
			content += '<hr>';
			content += '<table style="font-size: 80%; width:100%">';
			content += '<tr><td style="border:1px solid #000;width:3em;background-color:'+ pop_style[4]+'"></td><td>08,000,000</td><td> - </td><td>10,000,000</td></tr>';
			content += '<tr><td style="border:1px solid #000;width:3em;background-color:'+ pop_style[3]+'"></td><td>06,000,000</td><td> - </td><td>08,000,000</td></tr>';
			content += '<tr><td style="border:1px solid #000;width:3em;background-color:'+ pop_style[2]+'"></td><td>04,000,000</td><td> - </td><td>06,000,000</td></tr>';
			content += '<tr><td style="border:1px solid #000;width:3em;background-color:'+ pop_style[1]+'"></td><td>02,000,000</td><td> - </td><td>04,000,000</td></tr>';
			content += '<tr><td style="border:1px solid #000;width:3em;background-color:'+ pop_style[0]+'"></td><td></td><td> - </td><td>02,000,000</td></tr>';
			content += '</table>';

			this.setStyle({weight:3});
			msg.setContent(content);

			if(msg.isExpanded())
				this.closeTooltip();
		});

		layer.on('mouseout', function(){
			this.setStyle({weight:1});
			msg.setContent('');
		});

		layer.on('click', function(){
			this.toggleTooltip();
		});
	}

	function setPopCat(pop, n, band){
		for(let i = 0; i < n; i++){
			if(pop > (n - i - 1) * band)
				return n - i - 1;
		}
	}
}

/**
 * @func
 *
 */
function screen_1(){
	'use strict';

	map_leaflet.options.minZoom = 4; map_leaflet.options.maxZoom = 18;
	map_leaflet.setView(map_center, map_zoom);
	var map_bounds = map_leaflet.getBounds();

	basemap_default.addTo(map_leaflet);

	var banner_center = L.latLng(map_center.lat - 6, map_center.lng);
	var banner_marker = L.marker(banner_center, {opacity:0.0, riseOnHover:true, bubblingMouseEvents:true});

	var banner = 'EGYPT';
	banner += '<div class="small"><span class="divide">welcome to</span> exploring the map</div>';
	banner += '<div class="small">click to proceed</div>';

	banner_marker.addTo(map_leaflet);
	banner_marker.bindTooltip('', {direction:'center', permanent:true, interactive:true, className:'egy-banner'});

	setTimeout(function(){
		banner_marker.getTooltip().setContent(banner);
	}, 350);

	var f1, f2;
	map_leaflet.on('resize zoomend', f1 = function (e){
		this.fitBounds(map_bounds);
	});

	map_leaflet.on('dragend',f2 = function (e){
		this.panTo(map_center);
	});

	banner_marker.once('click', function(){
		banner_marker.remove();
		map_leaflet.off('resize zoomend', f1);
		map_leaflet.off('dragend',f2);

		L.DomUtil.removeClass(map_html, 'background');
		map_leaflet.invalidateSize(true);
		map_leaflet.setView(map_center, map_zoom);

		var count = 0, elt;
		var t = setInterval(function(){
			if(count++ < 12){
				map_leaflet.invalidateSize(true);
				map_leaflet.setView(map_center, map_zoom);
			}else{
				clearInterval(t);
				map_leaflet.setView(map_center, map_zoom);

				elt = document.getElementById('frame');
				L.DomUtil.removeClass(elt, 'background');

				elt = document.getElementsByTagName('body')[0];
				L.DomUtil.removeClass(elt, 'background');

				screen_2();
			}
		}, 100);
	});
}

/**
 * @func
 *
 */
function screen_2(){
	'use strict';

	var ribbon = document.getElementsByClassName('esm-ribbon');
	ribbon[0].parentNode.removeChild(ribbon[0]);

	map_leaflet.options.doubleClickZoom = map_leaflet.options.scrollWheelZoom = true;

	/* add zoom control */
	var control_zoom = L.themeZoomControl({position:'topleft', className:'egy-leaflet-control-zoom'});
	control_zoom.addTo(map_leaflet);

	/* add screen control */
	var control_screen = L.themeScreenControl({position:'topleft', singleButton: true, className: 'egy-leaflet-control-screen'});
	control_screen.addTo(map_leaflet);

	/* add bookmark control */
	var control_bm = L.themeBookmarkControl({position: 'topleft', center: map_center, zoom: map_zoom, title: 'Egypt', textButton: 'E', textButton: 'E', className: 'egy-leaflet-control-bookmark'});
	control_bm.addTo(map_leaflet);

	/* add scale control */
	var control_scale = L.control.scale({imperial:false, maxWidth:100});
	control_scale.addTo(map_leaflet);

	/* add baselayers control */
	var control_layers_base = L.themeLayersControl(basemap_layers, {}, {
		position:'topright',
		title: 'Baselayers',
		mutual: true,
		className:{
			link:'egy-leaflet-control-layer-link-11',
			form: 'egy-leaflet-control-layer-form-12',
			baselayer:'', overlay:'', separator:'' }
		}
	);
	control_layers_base.addTo(map_leaflet);

	/* add overlayers control 1 */
	var overlay = {'Egypt': geojson_layer_eg0, 'Egypt Governorates': geojson_layer_eg1, 'Egypt Governorates Sections': geojson_layer_eg2};

	var control_layers_overlays = L.themeLayersControl({}, overlay, {
			position:'topright',
			title: 'Administration',
			mutual: true,
			className:{
				link:'egy-leaflet-control-layer-link-12',
				form:'egy-leaflet-control-layer-form-12',
				baselayer:'', overlay:'', separator:''}
		}
	);
	control_layers_overlays.addTo(map_leaflet);

	/* add overlayers control 2 */
	var pop_control_style = L.themeLayersControl({}, {
		'Style Blue': geojson_layer_pop_0,
		'Style Green': geojson_layer_pop_1,
		'Style Orange': geojson_layer_pop_2,},
		{
			position:'topright',
			title: 'Population',
			mutual:true,
			className:{
				link:'egy-leaflet-control-layer-link-13',
				form:'egy-leaflet-control-layer-form-12',
				baselayer:'egy-leaflet-control-layer-base',
				overlay:  'egy-leaflet-control-layer-overlay',
				separator:'egy-leaflet-control-layer-sep'}
		}
	);
	pop_control_style.addTo(map_leaflet);

	map_leaflet.on('overlayadd', function(e){
		var pop = false;
		switch(e.name){
			case 'Style Blue': pop_style_current = 0; pop = true; break;
			case 'Style Green': pop_style_current = 1; pop = true; break;
			case 'Style Orange': pop_style_current = 2; pop = true; break;
		}

		if(pop){
			this.hasLayer(geojson_layer_eg0) && this.removeLayer(geojson_layer_eg0);
			this.hasLayer(geojson_layer_eg1) && this.removeLayer(geojson_layer_eg1);
			this.hasLayer(geojson_layer_eg2) && this.removeLayer(geojson_layer_eg2);
		}else{
			this.hasLayer(geojson_layer_pop_0) && this.removeLayer(geojson_layer_pop_0);
			this.hasLayer(geojson_layer_pop_1) && this.removeLayer(geojson_layer_pop_1);
			this.hasLayer(geojson_layer_pop_2) && this.removeLayer(geojson_layer_pop_2);
		}
	});

	/* add attribution control */
	var control_attr = L.themeAttributionControl({
		position:'bottomright',
		postfix: my_credit,
		className:'egy-leaflet-control-attribution',
	});
	control_attr.addTo(map_leaflet);

	var active_layer = basemap_default;
	var active_credit = active_layer.getAttribution();
	var control_attr_prefix = control_attr.options.prefix;
	var	narrow_screen = (map_leaflet.getSize().x < 768);

	if(narrow_screen){
		if(control_attr.options.postfix)
			control_attr.setPrefix('');
		control_attr.removeAttribution(active_credit);
	}

	map_leaflet.on('baselayerchange', function(e){
		active_layer = e.layer;
		active_credit = active_layer.getAttribution();

		if(narrow_screen){
			if(control_attr.options.postfix)
				control_attr.setPrefix('');
			control_attr.removeAttribution(active_credit);
		}
	});

	map_leaflet.on('resize', function(e){
		narrow_screen = (e.newSize.x < 768);

		if(narrow_screen){
			if(control_attr.options.postfix)
				control_attr.setPrefix('');
			control_attr.removeAttribution(active_credit);
		}
		else{
			control_attr.setPrefix(control_attr_prefix);
			control_attr.addAttribution(active_credit);
		}
	});

	/* add message control 1 */
	msg.addTo(map_leaflet);

	/* add leaflet control */
	var control_leaflet = L.control.theme({position: 'topright', leaflet: false, className: 'egy-leaflet-control'});
	control_leaflet.addTo(map_leaflet);

	control_leaflet.options.func = function(){
		if(control_leaflet.options.leaflet){
				control_zoom.options.className = '';
				control_zoom.update();

				control_screen.options.className = '';
				control_screen.update();

				control_bm.options.className = '';
				control_bm.update();

				control_layers_base.options.className = {link:'', form: '', baselayer:'', overlay:'', separator:'' };
				control_layers_base.update();

				control_layers_overlays.options.className = {link:'', form:'', baselayer:'', overlay:'', separator:''};
				control_layers_overlays.update();

				pop_control_style.options.className = {link:'', form:'', baselayer:'', overlay:'', separator:''};
				pop_control_style.update();

				msg.options.className = '';
				msg.update();

				control_attr.options.className = '';
				control_attr.update();
		}
		else{
				control_zoom.options.className = 'egy-leaflet-control-zoom';
				control_zoom.update();

				control_screen.options.className = 'egy-leaflet-control-screen';
				control_screen.update();

				control_bm.options.className = 'egy-leaflet-control-bookmark';
				control_bm.update();

				control_layers_base.options.className = {
					link:'egy-leaflet-control-layer-link-11',
					form: 'egy-leaflet-control-layer-form-12',
					baselayer:'', overlay:'', separator:'' };
				control_layers_base.update();

				control_layers_overlays.options.className = {
					link:'egy-leaflet-control-layer-link-12',
					form:'egy-leaflet-control-layer-form-12',
					baselayer:'', overlay:'', separator:''};
				control_layers_overlays.update();

				pop_control_style.options.className = {
					link:'egy-leaflet-control-layer-link-13',
					form:'egy-leaflet-control-layer-form-12',
					baselayer:'egy-leaflet-control-layer-base',
					overlay:  'egy-leaflet-control-layer-overlay',
					separator:'egy-leaflet-control-layer-sep'};
				pop_control_style.update();

				msg.options.className = 'egy-leaflet-control-messagebox';
				msg.update();

				control_attr.options.className = 'egy-leaflet-control-attribution';
				control_attr.update();
		}
	}

	/* initialize map */
	geojson_layer_eg0.addTo(map_leaflet);
}
