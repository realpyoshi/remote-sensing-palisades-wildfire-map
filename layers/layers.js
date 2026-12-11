var wms_layers = [];


        var lyr_ESRIWorldImagery_0 = new ol.layer.Tile({
            'title': 'ESRI World Imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_CaliforniaOutline_1 = new ol.format.GeoJSON();
var features_CaliforniaOutline_1 = format_CaliforniaOutline_1.readFeatures(json_CaliforniaOutline_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CaliforniaOutline_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CaliforniaOutline_1.addFeatures(features_CaliforniaOutline_1);
var lyr_CaliforniaOutline_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CaliforniaOutline_1,
maxResolution:28004.466152261964,
 minResolution:139.72800382204957,

                style: style_CaliforniaOutline_1,
                popuplayertitle: 'California Outline',
                interactive: false,
                title: '<img src="styles/legend/CaliforniaOutline_1.png" /> California Outline'
            });
var format_PalisadesWildfireArea_2 = new ol.format.GeoJSON();
var features_PalisadesWildfireArea_2 = format_PalisadesWildfireArea_2.readFeatures(json_PalisadesWildfireArea_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PalisadesWildfireArea_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PalisadesWildfireArea_2.addFeatures(features_PalisadesWildfireArea_2);
var lyr_PalisadesWildfireArea_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PalisadesWildfireArea_2, 
                style: style_PalisadesWildfireArea_2,
                popuplayertitle: 'Palisades Wildfire Area',
                interactive: false,
                title: '<img src="styles/legend/PalisadesWildfireArea_2.png" /> Palisades Wildfire Area'
            });
var group_Palisades = new ol.layer.Group({
                                layers: [lyr_PalisadesWildfireArea_2,],
                                fold: 'open',
                                title: 'Palisades'});

lyr_ESRIWorldImagery_0.setVisible(true);lyr_CaliforniaOutline_1.setVisible(true);lyr_PalisadesWildfireArea_2.setVisible(true);
var layersList = [lyr_ESRIWorldImagery_0,lyr_CaliforniaOutline_1,group_Palisades];
lyr_CaliforniaOutline_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'CENSUS_GEO': 'CENSUS_GEO', 'Shape__Are': 'Shape__Are', 'Shape__Len': 'Shape__Len', });
lyr_PalisadesWildfireArea_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'YEAR_': 'YEAR_', 'STATE': 'STATE', 'AGENCY': 'AGENCY', 'UNIT_ID': 'UNIT_ID', 'FIRE_NAME': 'FIRE_NAME', 'type': 'type', 'INC_NUM': 'INC_NUM', 'IRWINID': 'IRWINID', 'ALARM_DATE': 'ALARM_DATE', 'CONT_DATE': 'CONT_DATE', 'CAUSE': 'CAUSE', 'C_METHOD': 'C_METHOD', 'OBJECTIVE': 'OBJECTIVE', 'GIS_ACRES': 'GIS_ACRES', 'COMMENTS': 'COMMENTS', 'COMPLEX_NA': 'COMPLEX_NA', 'COMPLEX_ID': 'COMPLEX_ID', 'FIRE_NUM': 'FIRE_NUM', 'GlobalID': 'GlobalID', 'DECADES': 'DECADES', 'Shape__Are': 'Shape__Are', 'Shape__Len': 'Shape__Len', });
lyr_CaliforniaOutline_1.set('fieldImages', {'OBJECTID': 'Range', 'CENSUS_GEO': 'TextEdit', 'Shape__Are': 'TextEdit', 'Shape__Len': 'TextEdit', });
lyr_PalisadesWildfireArea_2.set('fieldImages', {'OBJECTID': 'Range', 'YEAR_': 'Range', 'STATE': 'TextEdit', 'AGENCY': 'TextEdit', 'UNIT_ID': 'TextEdit', 'FIRE_NAME': 'TextEdit', 'type': 'TextEdit', 'INC_NUM': 'TextEdit', 'IRWINID': 'TextEdit', 'ALARM_DATE': 'TextEdit', 'CONT_DATE': 'TextEdit', 'CAUSE': 'Range', 'C_METHOD': 'Range', 'OBJECTIVE': 'Range', 'GIS_ACRES': 'TextEdit', 'COMMENTS': 'TextEdit', 'COMPLEX_NA': 'TextEdit', 'COMPLEX_ID': 'TextEdit', 'FIRE_NUM': 'TextEdit', 'GlobalID': 'TextEdit', 'DECADES': 'TextEdit', 'Shape__Are': 'TextEdit', 'Shape__Len': 'TextEdit', });
lyr_CaliforniaOutline_1.set('fieldLabels', {'OBJECTID': 'no label', 'CENSUS_GEO': 'no label', 'Shape__Are': 'no label', 'Shape__Len': 'no label', });
lyr_PalisadesWildfireArea_2.set('fieldLabels', {'OBJECTID': 'no label', 'YEAR_': 'no label', 'STATE': 'no label', 'AGENCY': 'no label', 'UNIT_ID': 'no label', 'FIRE_NAME': 'no label', 'type': 'no label', 'INC_NUM': 'no label', 'IRWINID': 'no label', 'ALARM_DATE': 'no label', 'CONT_DATE': 'no label', 'CAUSE': 'no label', 'C_METHOD': 'no label', 'OBJECTIVE': 'no label', 'GIS_ACRES': 'no label', 'COMMENTS': 'no label', 'COMPLEX_NA': 'no label', 'COMPLEX_ID': 'no label', 'FIRE_NUM': 'no label', 'GlobalID': 'no label', 'DECADES': 'no label', 'Shape__Are': 'no label', 'Shape__Len': 'no label', });
lyr_PalisadesWildfireArea_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});