var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_restaurant_1 = new ol.format.GeoJSON();
var features_restaurant_1 = format_restaurant_1.readFeatures(json_restaurant_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_restaurant_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_restaurant_1.addFeatures(features_restaurant_1);
var lyr_restaurant_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_restaurant_1, 
                style: style_restaurant_1,
                popuplayertitle: 'restaurant',
                interactive: true,
                title: '<img src="styles/legend/restaurant_1.png" /> restaurant'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_restaurant_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_restaurant_1];
lyr_restaurant_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_restaurant_1.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_restaurant_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_restaurant_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});