/**
 * @module esm-leaflet-basemap
 * @desc   A module that defines a class 'L.TileLayerProvider' for WMS service providers, to use with the Leaflet.js {@link https://leafletjs.com/reference-1.9.4.html#tilelayer L.tileLayer method}.
 */

(function(global, factory){

	if(typeof exports === 'object' && typeof module !== 'undefined')
		factory(exports);
	else
	if(typeof define === 'function' && define.amd)
		define(['exports'], factory);
	else
		factory(global.L);

}(this, function(exports){
	'use strict';

	/**
	 * @const {object} basemap.
	 * @desc  An object with keys representing groups of WMS service providers, each is an object of different variances provided.
	 */
	const basemap = {
		google:{
			satellite:{
				title:    'Google Hybrid',
				credit:   'Map data ©2015 Google',
				url:      'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
				ssl:      'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
				yorigin:  'top',
				zoom_min:  0,
				zoom_max:  20,
			},
			satellite_no_labels:{
				title:    'Google Satellite',
				credit:   'Map data ©2015 Google',
				url:      'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
				ssl:      'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			},
			road:{
				title:    'Google Road',
				credit:   'Map data ©2015 Google',
				url:      'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
				ssl:      'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			},
			terrain:{
				title:    'Google Terrain',
				credit:   'Map data ©2015 Google',
				url:      'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',
				ssl:      'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			}
		},
		osm:{
			standard:{
				title:    'OSM Standard',
				credit:   '© OpenStreetMap contributors, CC-BY-SA',
				url:      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
				ssl:      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 19,
			},
			topo:{
				title:    'OpenTopoMap',
				credit:   'Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)',
				url:      'https://a.tile.opentopomap.org/{z}/{x}/{y}.png',
				ssl:      'https://a.tile.opentopomap.org/{z}/{x}/{y}.png',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 18,
			}
		},
		stamen:{
			toner:{
				title:    'Stamen Toner',
				credit:   '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
				url:      'https://tiles.stadiamaps.com/tiles/stamen_toner/{z}/{x}/{y}{r}.png',
				ssl:      'https://tiles.stadiamaps.com/tiles/stamen_toner/{z}/{x}/{y}{r}.png',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			},
			toner_lite:{
				title:    'Stamen Toner Lite',
				credit:   '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
				url:      'https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}{r}.png',
				ssl:      'https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}{r}.png',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			},
			toner_background:{
				title:    'Stamen Toner Background',
				credit:   '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
				url:      'https://tiles.stadiamaps.com/tiles/stamen_toner_background/{z}/{x}/{y}{r}.png',
				ssl:      'https://tiles.stadiamaps.com/tiles/stamen_toner_background/{z}/{x}/{y}{r}.png',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			},
			toner_lines:{
				title:    'Stamen Toner Lines',
				credit:   '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
				url:      'https://tiles.stadiamaps.com/tiles/stamen_toner_lines/{z}/{x}/{y}{r}.png',
				ssl:      'https://tiles.stadiamaps.com/tiles/stamen_toner_lines/{z}/{x}/{y}{r}.png',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			},
			toner_labels:{
				title:    'Stamen Toner Labels',
				credit:   '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
				url:      'https://tiles.stadiamaps.com/tiles/stamen_toner_labels/{z}/{x}/{y}{r}.png',
				ssl:      'https://tiles.stadiamaps.com/tiles/stamen_toner_labels/{z}/{x}/{y}{r}.png',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			},
			terrain:{
				title:    'Stamen Terrain',
				credit:   '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
				url:      'https://tiles.stadiamaps.com/tiles/stamen_terrain/{z}/{x}/{y}{r}.png',
				ssl:      'https://tiles.stadiamaps.com/tiles/stamen_terrain/{z}/{x}/{y}{r}.png',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 20,
			},
			watercolor:{
				title:    'Stamen Watercolor',
				credit:   '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
				url:      'https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg',
				ssl:      'https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg',
				yorigin:  'top',
				zoom_min: 0,
				zoom_max: 16,
			},
		}
	};

	/**
	 * @class TileLayerProvider
	 * @desc  A class that extends Leaflet L.Class, for WMS service providers.
	 * @see   {@link https://leafletjs.com/examples-v1/extending/extending-1-classes.html Extending Leaflet}.
	 */
	const TileLayerProvider = L.Class.extend({
			initialize: function(provObj){

				// Validate the provObj given to override the default
				if(typeof provObj !== 'object') return;
				if(Object.keys(provObj).length === 0) return;

				for(let prov in provObj){
					if(typeof provObj[prov] !== 'object') return;
					if(Object.keys(provObj[prov]).length === 0) return;

					for(let variant in provObj[prov]){
						if(typeof provObj[prov][variant] !== 'object') return;

						if(!('title' in provObj[prov][variant])) return;
						if(!('url'   in provObj[prov][variant])) return;
						if(!('ssl'   in provObj[prov][variant])) return;

						if(typeof provObj[prov][variant]['title'] !== 'string') return;
						if(typeof provObj[prov][variant]['url']   !== 'string') return;
						if(typeof provObj[prov][variant]['ssl']   !== 'string') return;

						if(!provObj[prov][variant]['title']) return;
						if(!provObj[prov][variant]['url']) return;
						if(!provObj[prov][variant]['ssl']) return;
					}
				}
				this.providers = provObj;
			}
		});

	TileLayerProvider.include( {providers: basemap} );

	/**
	 * @func
	 * @param  {object} provObj - (OPTIONAL) Object given to override the default this.providers object.
	 * @return {object} An instance of TileLayerProvider.
	 * @desc   Factory function to create and return an instance of TileLayerProvider.
	 */
	const tileLayerProvider = function(provObj){
		return new TileLayerProvider(provObj);
	}

	/**
	 * @method   getProviderObj
	 * @instance
	 * @memberof module:esm-leaflet-basemap~TileLayerProvider
	 * @param    {string} prov - (OPTIONAL) The WMS service provider group.
	 * @param    {string} variant - (OPTIONAL) The WMS service provider group variant.
	 * @return   {object} Depending on the parameters given, returns the top level object, the group object or the group/variant object.
	 * @desc     Method to return the top level object, the group object or the group/variant object.
	 * @throws   {Error} In case of invalid arguments.
	 */
	TileLayerProvider.prototype.getProviderObj = function(prov, variant){

		switch(arguments.length){
			// return the top level object - this.providers
			case 0:
				return this.providers;

			// return level 1 object - this.providers[<prov>]
			case 1:
				if(typeof prov !== 'string')
					throw new Error('TileLayerProvider.getProviderObj: invalid provider type');

				if(!this.providers[prov])
					throw new Error('TileLayerProvider.getProviderObj: provider not found');

				return this.providers[prov];

			// return level 2 object - this.providers[<prov>][<variant>]
			default:
				if(typeof prov !== 'string' || typeof variant !== 'string')
					throw new Error('TileLayerProvider.getProviderObj: invalid provider/variant type');

				if(!this.providers[prov])
					throw new Error('TileLayerProvider.getProviderObj: provider not found');

				if(!this.providers[prov][variant])
					throw new Error('TileLayerProvider.getProviderObj: variant not found');

				return this.providers[prov][variant];
		}
	};

	/**
	 * @method   getProviderTitleUrl
	 * @instance
	 * @memberof module:esm-leaflet-basemap~TileLayerProvider
	 * @param    {string} prov - (OPTIONAL) The WMS service provider group.
	 * @param    {string} variant - (OPTIONAL) The WMS service provider group variant.
	 * @return   {object} Depending on the parameters given, returns an object of titles and http url's.
	 * @desc     Method to return an object of titles and http url's.
	 */
	TileLayerProvider.prototype.getProviderTitleUrl = function(prov, variant){
		let obj = {}, temp;

		switch(arguments.length){
			case 0:
				temp = this.getProviderObj();
				for(let prov in temp)
					for(let variant in temp[prov])
						obj[temp[prov][variant]['title']] = temp[prov][variant]['url'];
				break;
			case 1:
				try{
					temp = this.getProviderObj(prov);
					for(let variant in temp)
						obj[temp[variant]['title']] = temp[variant]['url'];
				}catch(e){}
				break;
			default:
				try{
					temp = this.getProviderObj(prov, variant);
					obj[temp['title']] = temp['url'];
				}catch(e){}
				break;
		}
		return obj;
	};

	/**
	 * @method   getProviderTitleSsl
	 * @instance
	 * @memberof module:esm-leaflet-basemap~TileLayerProvider
	 * @param    {string} prov - (OPTIONAL) The WMS service provider group.
	 * @param    {string} variant - (OPTIONAL) The WMS service provider group variant.
	 * @return   {object} Depending on the parameters given, returns an object of titles and https url's.
	 * @desc     Method to return an object of titles and https url's.
	 */
	TileLayerProvider.prototype.getProviderTitleSsl = function(prov, variant){
		let obj = {}, temp;

		switch(arguments.length){
			case 0:
				temp = this.getProviderObj();
				for(let i in temp)
					for(let j in temp[i])
						obj[temp[i][j]['title']] = temp[i][j]['ssl'];
				break;
			case 1:
				try{
					temp = this.getProviderObj(prov);
					for(let j in temp)
						obj[temp[j]['title']] = temp[j]['ssl'];
				}catch(e){}
				break;
			default:
				try{
					temp = this.getProviderObj(prov, variant);
					obj[temp['title']] = temp['ssl'];
				}catch(e){}
				break;
		}
		return obj;
	};

	/**
	 * @method   getProviderTitleCredit
	 * @instance
	 * @memberof module:esm-leaflet-basemap~TileLayerProvider
	 * @param    {string} prov - (OPTIONAL) The WMS service provider group.
	 * @param    {string} variant - (OPTIONAL) The WMS service provider group variant.
	 * @return   {object} Depending on the parameters given, returns an object of titles and credits.
	 * @desc     Method to return an object of titles and https credits.
	 */
	TileLayerProvider.prototype.getProviderTitleCredit = function(prov, variant){
		let obj = {}, temp;

		switch(arguments.length){
			case 0:
				temp = this.getProviderObj();
				for(let i in temp)
					for(let j in temp[i])
						obj[temp[i][j]['title']] = temp[i][j]['credit'];
				break;
			case 1:
				try{
					temp = this.getProviderObj(prov);
					for(let j in temp)
						obj[temp[j]['title']] = temp[j]['credit'];
				}catch(e){}
				break;
			default:
				try{
					temp = this.getProviderObj(prov, variant);
					obj[temp['title']] = temp['credit'];
				}catch(e){}
				break;
		}
		return obj;
	};

	exports.TileLayerProvider = TileLayerProvider;
	exports.tileLayerProvider = tileLayerProvider;
}));
