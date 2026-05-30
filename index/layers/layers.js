ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([682747.560329, 9187656.528720, 699581.639365, 9198357.077872]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1 = new ol.format.GeoJSON();
var features_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1 = format_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1.readFeatures(json_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1.addFeatures(features_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1);
var lyr_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1, 
                style: style_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1,
                popuplayertitle: 'aksesibilitas_univ — Praktikum 12 - WebGIS/aksesibilitas_univ.gpkg',
                interactive: true,
    title: 'aksesibilitas_univ — Praktikum 12 - WebGIS/aksesibilitas_univ.gpkg<br />\
    <img src="styles/legend/aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1_1.png" /> 2,4km (30 menit)<br />\
    <img src="styles/legend/aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1_2.png" /> <br />' });
var format_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2 = new ol.format.GeoJSON();
var features_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2 = format_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2.readFeatures(json_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2.addFeatures(features_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2);
var lyr_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2, 
                style: style_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2,
                popuplayertitle: 'univ_surabaya — Praktikum 12 - WebGIS/univ_surabaya.gpkg',
                interactive: true,
    title: 'univ_surabaya — Praktikum 12 - WebGIS/univ_surabaya.gpkg<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_3.png" /> UNAIR A<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_4.png" /> UNAIR B<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_5.png" /> UNAIR C<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2_9.png" /> <br />' });
var format_PTN_SURABAYA_3 = new ol.format.GeoJSON();
var features_PTN_SURABAYA_3 = format_PTN_SURABAYA_3.readFeatures(json_PTN_SURABAYA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PTN_SURABAYA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTN_SURABAYA_3.addFeatures(features_PTN_SURABAYA_3);
var lyr_PTN_SURABAYA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTN_SURABAYA_3, 
                style: style_PTN_SURABAYA_3,
                popuplayertitle: 'PTN_SURABAYA',
                interactive: true,
    title: 'PTN_SURABAYA<br />\
    <img src="styles/legend/PTN_SURABAYA_3_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTN_SURABAYA_3_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTN_SURABAYA_3_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTN_SURABAYA_3_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTN_SURABAYA_3_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTN_SURABAYA_3_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTN_SURABAYA_3_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTN_SURABAYA_3_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTN_SURABAYA_3_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/PTN_SURABAYA_3_9.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1.setVisible(true);lyr_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2.setVisible(true);lyr_PTN_SURABAYA_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1,lyr_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2,lyr_PTN_SURABAYA_3];
lyr_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Deskripsi Univ_QS WUR': 'Deskripsi Univ_QS WUR', 'Deskripsi Univ_Didirikan': 'Deskripsi Univ_Didirikan', 'Deskripsi Univ_Fakultas': 'Deskripsi Univ_Fakultas', });
lyr_PTN_SURABAYA_3.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Deskripsi Univ_QS WUR': 'Deskripsi Univ_QS WUR', 'Deskripsi Univ_Didirikan': 'Deskripsi Univ_Didirikan', 'Deskripsi Univ_Fakultas': 'Deskripsi Univ_Fakultas', 'FOTO': 'FOTO', });
lyr_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Deskripsi Univ_QS WUR': 'TextEdit', 'Deskripsi Univ_Didirikan': 'Range', 'Deskripsi Univ_Fakultas': 'TextEdit', });
lyr_PTN_SURABAYA_3.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Deskripsi Univ_QS WUR': 'TextEdit', 'Deskripsi Univ_Didirikan': 'Range', 'Deskripsi Univ_Fakultas': 'TextEdit', 'FOTO': 'ExternalResource', });
lyr_aksesibilitas_univPraktikum12WebGISaksesibilitas_univgpkg_1.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - always visible', });
lyr_univ_surabayaPraktikum12WebGISuniv_surabayagpkg_2.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', 'Deskripsi Univ_QS WUR': 'no label', 'Deskripsi Univ_Didirikan': 'no label', 'Deskripsi Univ_Fakultas': 'no label', });
lyr_PTN_SURABAYA_3.set('fieldLabels', {'fid': 'no label', 'Nama': 'no label', 'Kampus': 'no label', 'Deskripsi Univ_QS WUR': 'no label', 'Deskripsi Univ_Didirikan': 'no label', 'Deskripsi Univ_Fakultas': 'no label', 'FOTO': 'no label', });
lyr_PTN_SURABAYA_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});