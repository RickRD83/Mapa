var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Areas_Inundables_1 = new ol.format.GeoJSON();
var features_Areas_Inundables_1 = format_Areas_Inundables_1.readFeatures(json_Areas_Inundables_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Areas_Inundables_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Areas_Inundables_1.addFeatures(features_Areas_Inundables_1);
var lyr_Areas_Inundables_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Areas_Inundables_1, 
                style: style_Areas_Inundables_1,
                popuplayertitle: 'Areas_Inundables',
                interactive: true,
    title: 'Areas_Inundables<br />\
    <img src="styles/legend/Areas_Inundables_1_0.png" /> Alto<br />\
    <img src="styles/legend/Areas_Inundables_1_1.png" /> Crítico<br />\
    <img src="styles/legend/Areas_Inundables_1_2.png" /> Medio<br />' });
var format_Calles_inundacion_2 = new ol.format.GeoJSON();
var features_Calles_inundacion_2 = format_Calles_inundacion_2.readFeatures(json_Calles_inundacion_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Calles_inundacion_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Calles_inundacion_2.addFeatures(features_Calles_inundacion_2);
var lyr_Calles_inundacion_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Calles_inundacion_2, 
                style: style_Calles_inundacion_2,
                popuplayertitle: 'Calles_inundacion',
                interactive: true,
    title: 'Calles_inundacion<br />\
    <img src="styles/legend/Calles_inundacion_2_0.png" /> Alta<br />\
    <img src="styles/legend/Calles_inundacion_2_1.png" /> Medio<br />\
    <img src="styles/legend/Calles_inundacion_2_2.png" /> Crítica<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Areas_Inundables_1.setVisible(true);lyr_Calles_inundacion_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Areas_Inundables_1,lyr_Calles_inundacion_2];
lyr_Areas_Inundables_1.set('fieldAliases', {'id': 'id', 'Area': 'Area', 'Riesgo': 'Riesgo', });
lyr_Calles_inundacion_2.set('fieldAliases', {'id': 'id', 'Nombre': 'Nombre', 'Riesgo': 'Riesgo', 'Nivel Inun': 'Nivel Inun', 'Longitud': 'Longitud', 'Problema': 'Problema', 'Area_Afec': 'Area_Afec', 'Bombeo': 'Bombeo', });
lyr_Areas_Inundables_1.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', 'Riesgo': 'TextEdit', });
lyr_Calles_inundacion_2.set('fieldImages', {'id': 'TextEdit', 'Nombre': 'TextEdit', 'Riesgo': 'TextEdit', 'Nivel Inun': 'TextEdit', 'Longitud': 'TextEdit', 'Problema': 'TextEdit', 'Area_Afec': 'TextEdit', 'Bombeo': 'TextEdit', });
lyr_Areas_Inundables_1.set('fieldLabels', {'id': 'hidden field', 'Area': 'inline label - always visible', 'Riesgo': 'inline label - always visible', });
lyr_Calles_inundacion_2.set('fieldLabels', {'id': 'hidden field', 'Nombre': 'inline label - always visible', 'Riesgo': 'inline label - always visible', 'Nivel Inun': 'inline label - always visible', 'Longitud': 'inline label - always visible', 'Problema': 'inline label - always visible', 'Area_Afec': 'inline label - always visible', 'Bombeo': 'inline label - always visible', });
lyr_Calles_inundacion_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});