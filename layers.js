var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_QROEventHub_1 = new ol.format.GeoJSON();
var features_QROEventHub_1 = format_QROEventHub_1.readFeatures(json_QROEventHub_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_QROEventHub_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QROEventHub_1.addFeatures(features_QROEventHub_1);
cluster_QROEventHub_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_QROEventHub_1
});
var lyr_QROEventHub_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_QROEventHub_1, 
                style: style_QROEventHub_1,
                popuplayertitle: 'QRO Event Hub',
                interactive: true,
    title: 'QRO Event Hub<br />\
    <img src="styles/legend/QROEventHub_1_0.png" /> Assault - injury<br />\
    <img src="styles/legend/QROEventHub_1_1.png" /> Blockade<br />\
    <img src="styles/legend/QROEventHub_1_2.png" /> Burglarly<br />\
    <img src="styles/legend/QROEventHub_1_3.png" /> Cargo theft<br />\
    <img src="styles/legend/QROEventHub_1_4.png" /> Deprivation of liberty<br />\
    <img src="styles/legend/QROEventHub_1_5.png" /> Detention<br />\
    <img src="styles/legend/QROEventHub_1_6.png" /> Discovery of human remains<br />\
    <img src="styles/legend/QROEventHub_1_7.png" /> Drug trafficking<br />\
    <img src="styles/legend/QROEventHub_1_8.png" /> Extortion<br />\
    <img src="styles/legend/QROEventHub_1_9.png" /> Fuel theft<br />\
    <img src="styles/legend/QROEventHub_1_10.png" /> Homicide<br />\
    <img src="styles/legend/QROEventHub_1_11.png" /> Kidnapping<br />\
    <img src="styles/legend/QROEventHub_1_12.png" /> Non-intentional homicide<br />\
    <img src="styles/legend/QROEventHub_1_13.png" /> Organized crime-related detention<br />\
    <img src="styles/legend/QROEventHub_1_14.png" /> Other acts related to possession or use of weapons and explosives<br />\
    <img src="styles/legend/QROEventHub_1_15.png" /> Possession or use of weapons and explosives<br />\
    <img src="styles/legend/QROEventHub_1_16.png" /> Robbery from the person<br />\
    <img src="styles/legend/QROEventHub_1_17.png" /> Robbery of an establishment or institution<br />\
    <img src="styles/legend/QROEventHub_1_18.png" /> Theft of a motorized vehicle or parts thereof<br />\
    <img src="styles/legend/QROEventHub_1_19.png" /> Vehicle accident<br />\
    <img src="styles/legend/QROEventHub_1_20.png" /> <br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_QROEventHub_1.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_QROEventHub_1];
lyr_QROEventHub_1.set('fieldAliases', {'Observation': 'Observation', 'Date': 'Date', 'Main offense': 'Main offense', 'Municipality': 'Municipality', 'Location': 'Location', 'Arrests': 'Arrests', 'Deaths': 'Deaths', 'Injured': 'Injured', 'Geo': 'Geo', 'Coordinates': 'Coordinates', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'On-site': 'On-site', 'Impact to AWS staff': 'Impact to AWS staff', 'Closest Site to the Incident': 'Closest Site to the Incident', 'Source': 'Source', 'Link': 'Link', });
lyr_QROEventHub_1.set('fieldImages', {'Observation': 'Range', 'Date': 'TextEdit', 'Main offense': 'TextEdit', 'Municipality': 'TextEdit', 'Location': 'TextEdit', 'Arrests': 'Range', 'Deaths': 'Range', 'Injured': 'Range', 'Geo': 'Range', 'Coordinates': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'On-site': 'CheckBox', 'Impact to AWS staff': 'CheckBox', 'Closest Site to the Incident': 'TextEdit', 'Source': 'Range', 'Link': 'TextEdit', });
lyr_QROEventHub_1.set('fieldLabels', {'Observation': 'hidden field', 'Date': 'inline label - always visible', 'Main offense': 'inline label - always visible', 'Municipality': 'hidden field', 'Location': 'hidden field', 'Arrests': 'hidden field', 'Deaths': 'hidden field', 'Injured': 'hidden field', 'Geo': 'hidden field', 'Coordinates': 'hidden field', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'On-site': 'hidden field', 'Impact to AWS staff': 'hidden field', 'Closest Site to the Incident': 'hidden field', 'Source': 'hidden field', 'Link': 'inline label - always visible', });
lyr_QROEventHub_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});