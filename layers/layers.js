ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:28992").setExtent([131979.975469, 369250.477403, 162274.857524, 385027.886493]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 0.389000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

    var projection_LuchtfotoActueelOrtho8cmRGB_1 = ol.proj.get('EPSG:3857');
    var projectionExtent_LuchtfotoActueelOrtho8cmRGB_1 = projection_LuchtfotoActueelOrtho8cmRGB_1.getExtent();
    var size_LuchtfotoActueelOrtho8cmRGB_1 = ol.extent.getWidth(projectionExtent_LuchtfotoActueelOrtho8cmRGB_1) / 256;
    var resolutions_LuchtfotoActueelOrtho8cmRGB_1 = new Array(14);
    var matrixIds_LuchtfotoActueelOrtho8cmRGB_1 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_LuchtfotoActueelOrtho8cmRGB_1[z] = size_LuchtfotoActueelOrtho8cmRGB_1 / Math.pow(2, z);
        matrixIds_LuchtfotoActueelOrtho8cmRGB_1[z] = z;
    }
    var lyr_LuchtfotoActueelOrtho8cmRGB_1 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0?request=GetCapabilities&service=WMTS",
                                attributions: ' ',
                                "layer": "Actueel_orthoHR",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/jpeg',
              projection: projection_LuchtfotoActueelOrtho8cmRGB_1,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_LuchtfotoActueelOrtho8cmRGB_1),
                resolutions: resolutions_LuchtfotoActueelOrtho8cmRGB_1,
                matrixIds: matrixIds_LuchtfotoActueelOrtho8cmRGB_1
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: 'Luchtfoto Actueel Ortho 8cm RGB',
                            opacity: 1.0,
                            
                            
                          });
var format_GemeentegrensEersel_2 = new ol.format.GeoJSON();
var features_GemeentegrensEersel_2 = format_GemeentegrensEersel_2.readFeatures(json_GemeentegrensEersel_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:28992'});
var jsonSource_GemeentegrensEersel_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GemeentegrensEersel_2.addFeatures(features_GemeentegrensEersel_2);
var lyr_GemeentegrensEersel_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GemeentegrensEersel_2, 
                style: style_GemeentegrensEersel_2,
                popuplayertitle: 'Gemeentegrens Eersel',
                interactive: true,
                title: '<img src="styles/legend/GemeentegrensEersel_2.png" /> Gemeentegrens Eersel'
            });
var format_Wadi_3 = new ol.format.GeoJSON();
var features_Wadi_3 = format_Wadi_3.readFeatures(json_Wadi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:28992'});
var jsonSource_Wadi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wadi_3.addFeatures(features_Wadi_3);
var lyr_Wadi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wadi_3, 
                style: style_Wadi_3,
                popuplayertitle: 'Wadi',
                interactive: true,
                title: '<img src="styles/legend/Wadi_3.png" /> Wadi'
            });
var format_Nummeringennaam_4 = new ol.format.GeoJSON();
var features_Nummeringennaam_4 = format_Nummeringennaam_4.readFeatures(json_Nummeringennaam_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:28992'});
var jsonSource_Nummeringennaam_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nummeringennaam_4.addFeatures(features_Nummeringennaam_4);
var lyr_Nummeringennaam_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nummeringennaam_4, 
                style: style_Nummeringennaam_4,
                popuplayertitle: 'Nummering en naam',
                interactive: true,
                title: '<img src="styles/legend/Nummeringennaam_4.png" /> Nummering en naam'
            });
var format_Bijzonderevoorzieningen_5 = new ol.format.GeoJSON();
var features_Bijzonderevoorzieningen_5 = format_Bijzonderevoorzieningen_5.readFeatures(json_Bijzonderevoorzieningen_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:28992'});
var jsonSource_Bijzonderevoorzieningen_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bijzonderevoorzieningen_5.addFeatures(features_Bijzonderevoorzieningen_5);
var lyr_Bijzonderevoorzieningen_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bijzonderevoorzieningen_5, 
                style: style_Bijzonderevoorzieningen_5,
                popuplayertitle: 'Bijzondere voorzieningen',
                interactive: true,
                title: '<img src="styles/legend/Bijzonderevoorzieningen_5.png" /> Bijzondere voorzieningen'
            });
var format_Riool_6 = new ol.format.GeoJSON();
var features_Riool_6 = format_Riool_6.readFeatures(json_Riool_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:28992'});
var jsonSource_Riool_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Riool_6.addFeatures(features_Riool_6);
var lyr_Riool_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Riool_6, 
                style: style_Riool_6,
                popuplayertitle: 'Riool',
                interactive: true,
    title: 'Riool<br />\
    <img src="styles/legend/Riool_6_0.png" /> Bergbezinkleiding<br />\
    <img src="styles/legend/Riool_6_1.png" /> Bergingsleiding<br />\
    <img src="styles/legend/Riool_6_2.png" /> Gemengd riool<br />\
    <img src="styles/legend/Riool_6_3.png" /> Hemelwaterriool<br />\
    <img src="styles/legend/Riool_6_4.png" /> Infiltratieriool<br />\
    <img src="styles/legend/Riool_6_5.png" /> Overstortleiding<br />\
    <img src="styles/legend/Riool_6_6.png" /> Vuilwaterriool<br />\
    <img src="styles/legend/Riool_6_7.png" /> Zinker<br />\
    <img src="styles/legend/Riool_6_8.png" /> <br />' });
var format_Put_7 = new ol.format.GeoJSON();
var features_Put_7 = format_Put_7.readFeatures(json_Put_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:28992'});
var jsonSource_Put_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Put_7.addFeatures(features_Put_7);
var lyr_Put_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Put_7, 
                style: style_Put_7,
                popuplayertitle: 'Put',
                interactive: true,
                title: '<img src="styles/legend/Put_7.png" /> Put'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_LuchtfotoActueelOrtho8cmRGB_1.setVisible(true);lyr_GemeentegrensEersel_2.setVisible(true);lyr_Wadi_3.setVisible(true);lyr_Nummeringennaam_4.setVisible(true);lyr_Bijzonderevoorzieningen_5.setVisible(true);lyr_Riool_6.setVisible(true);lyr_Put_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_LuchtfotoActueelOrtho8cmRGB_1,lyr_GemeentegrensEersel_2,lyr_Wadi_3,lyr_Nummeringennaam_4,lyr_Bijzonderevoorzieningen_5,lyr_Riool_6,lyr_Put_7];
lyr_GemeentegrensEersel_2.set('fieldAliases', {'identifica': 'identifica', 'naam': 'naam', 'code': 'code', 'ligtInProv': 'ligtInProv', 'ligtInPr_1': 'ligtInPr_1', 'fuuid': 'fuuid', });
lyr_Wadi_3.set('fieldAliases', {'ID': 'ID', 'GEOVISIA_I': 'GEOVISIA_I', 'AANGEMAAKT': 'AANGEMAAKT', 'AANMAAKDAT': 'AANMAAKDAT', 'AANTALOBST': 'AANTALOBST', 'AANTALZIJD': 'AANTALZIJD', 'AANWEZIGHE': 'AANWEZIGHE', 'BEHEERAFSP': 'BEHEERAFSP', 'BEHEERDER_': 'BEHEERDER_', 'BEHEERGEBI': 'BEHEERGEBI', 'BEHEERLAAG': 'BEHEERLAAG', 'BESCHERMDE': 'BESCHERMDE', 'BESTEK': 'BESTEK', 'BGT_FUNCTI': 'BGT_FUNCTI', 'BGT_FYSIEK': 'BGT_FYSIEK', 'BGT_PLUS_F': 'BGT_PLUS_F', 'BGT_TYPE': 'BGT_TYPE', 'BOR_FYSIEK': 'BOR_FYSIEK', 'BOR_TYPE': 'BOR_TYPE', 'BRAAKLIGGE': 'BRAAKLIGGE', 'BREEDTEHAA': 'BREEDTEHAA', 'BREEDTEMET': 'BREEDTEMET', 'BRONHOUDER': 'BRONHOUDER', 'BUURT': 'BUURT', 'DOCUMENTLO': 'DOCUMENTLO', 'EIGENAAR': 'EIGENAAR', 'EIGENAAR_D': 'EIGENAAR_D', 'EINDEGARAN': 'EINDEGARAN', 'GEBIEDSTYP': 'GEBIEDSTYP', 'GEBRUIKSFU': 'GEBRUIKSFU', 'GEMEENTE': 'GEMEENTE', 'GEWIJZIGDD': 'GEWIJZIGDD', 'GRONDSOORT': 'GRONDSOORT', 'HAAGVOETOP': 'HAAGVOETOP', 'HOOGTE': 'HOOGTE', 'IMGEO_ID': 'IMGEO_ID', 'IMGEOFYSIE': 'IMGEOFYSIE', 'INONDERZOE': 'INONDERZOE', 'INTEGRAALP': 'INTEGRAALP', 'JAARGEPLAN': 'JAARGEPLAN', 'JAARUITGEP': 'JAARUITGEP', 'JAARUITGEV': 'JAARUITGEV', 'JAARVANAAN': 'JAARVANAAN', 'KL_BOOMSPI': 'KL_BOOMSPI', 'KL_GROENTY': 'KL_GROENTY', 'KL_RESTSTR': 'KL_RESTSTR', 'KNIPFREQUE': 'KNIPFREQUE', 'KNIPOPPERV': 'KNIPOPPERV', 'KWALITEITS': 'KWALITEITS', 'LENGTEMETE': 'LENGTEMETE', 'LIGGING': 'LIGGING', 'MAAIFREQUE': 'MAAIFREQUE', 'MAAIMETHOD': 'MAAIMETHOD', 'MEMO': 'MEMO', 'METERSTROO': 'METERSTROO', 'MUTATIEDAT': 'MUTATIEDAT', 'OBJECTTYPE': 'OBJECTTYPE', 'OBSTAKELS': 'OBSTAKELS', 'ONDERHOUDS': 'ONDERHOUDS', 'OPENBARERU': 'OPENBARERU', 'OPLEVERDAT': 'OPLEVERDAT', 'OPPERVLAKT': 'OPPERVLAKT', 'OPTALUD': 'OPTALUD', 'PROJECT': 'PROJECT', 'RANDLANGSG': 'RANDLANGSG', 'RANDLANGSV': 'RANDLANGSV', 'SOORTNAAM': 'SOORTNAAM', 'SPEELTERRE': 'SPEELTERRE', 'STATUS': 'STATUS', 'TALUDSTEIL': 'TALUDSTEIL', 'TYPE': 'TYPE', 'TYPE_DETAI': 'TYPE_DETAI', 'VERWIJDERD': 'VERWIJDERD', 'VOLGENDEIN': 'VOLGENDEIN', 'WIJK': 'WIJK', 'WOONPLAATS': 'WOONPLAATS', 'GV_OMTREK': 'GV_OMTREK', 'GV_OPPERVL': 'GV_OPPERVL', });
lyr_Nummeringennaam_4.set('fieldAliases', {'id': 'id', 'Nummer': 'Nummer', 'Naam': 'Naam', 'Volgcode': 'Volgcode', });
lyr_Bijzonderevoorzieningen_5.set('fieldAliases', {'id': 'id', });
lyr_Riool_6.set('fieldAliases', {'ID': 'ID', 'GEOVISIA_I': 'GEOVISIA_I', 'AANGEMAAKT': 'AANGEMAAKT', 'AANMAAKDAT': 'AANMAAKDAT', 'AFWATERING': 'AFWATERING', 'BEGINPUTNU': 'BEGINPUTNU', 'BEHEERAFSP': 'BEHEERAFSP', 'BEHEERDER_': 'BEHEERDER_', 'BEHEERLAAG': 'BEHEERLAAG', 'BESTEK': 'BESTEK', 'BOBBEGIN': 'BOBBEGIN', 'BOBEIND': 'BOBEIND', 'BREEDTE': 'BREEDTE', 'BRONHOUDER': 'BRONHOUDER', 'BUURT': 'BUURT', 'DOCUMENTLO': 'DOCUMENTLO', 'EIGENAAR': 'EIGENAAR', 'EIGENAAR_D': 'EIGENAAR_D', 'EINDPUTNUM': 'EINDPUTNUM', 'GEWIJZIGDD': 'GEWIJZIGDD', 'HOOGTE': 'HOOGTE', 'IMKLTHEMA': 'IMKLTHEMA', 'INTEGRAALP': 'INTEGRAALP', 'JAARGEPLAN': 'JAARGEPLAN', 'JAARLAATST': 'JAARLAATST', 'JAARUITGEV': 'JAARUITGEV', 'JAARVANAAN': 'JAARVANAAN', 'KL_BUISLEN': 'KL_BUISLEN', 'LENGTE': 'LENGTE', 'LIGGING': 'LIGGING', 'LININGMATE': 'LININGMATE', 'MATERIAAL': 'MATERIAAL', 'MEMO': 'MEMO', 'MUTATIEDAT': 'MUTATIEDAT', 'OBJECTNUMM': 'OBJECTNUMM', 'OBJECTTYPE': 'OBJECTTYPE', 'ONDERHOUDS': 'ONDERHOUDS', 'OPENBARERU': 'OPENBARERU', 'REVISIETEK': 'REVISIETEK', 'RIOLERINGS': 'RIOLERINGS', 'SOORT_LINI': 'SOORT_LINI', 'STATUS': 'STATUS', 'TOEGANKELI': 'TOEGANKELI', 'TYPE': 'TYPE', 'TYPE_DETAI': 'TYPE_DETAI', 'TYPEONDERD': 'TYPEONDERD', 'TYPESTELSE': 'TYPESTELSE', 'VERBINDING': 'VERBINDING', 'VERHOOGDRI': 'VERHOOGDRI', 'VERWIJDERD': 'VERWIJDERD', 'VOEGMATERI': 'VOEGMATERI', 'VOLGENDEIN': 'VOLGENDEIN', 'VORM': 'VORM', 'WIJK': 'WIJK', 'WOONPLAATS': 'WOONPLAATS', 'GV_OMTREK': 'GV_OMTREK', });
lyr_Put_7.set('fieldAliases', {'ID': 'ID', 'GEOVISIA_I': 'GEOVISIA_I', 'AANGEMAAKT': 'AANGEMAAKT', 'AANMAAKDAT': 'AANMAAKDAT', 'BEHEERAFSP': 'BEHEERAFSP', 'BEHEERDER_': 'BEHEERDER_', 'BEHEERGEBI': 'BEHEERGEBI', 'BEHEERLAAG': 'BEHEERLAAG', 'BIJZONDERE': 'BIJZONDERE', 'BLINDEPUT': 'BLINDEPUT', 'BOVENGROND': 'BOVENGROND', 'BREEDTE': 'BREEDTE', 'BRONHOUDER': 'BRONHOUDER', 'BUURT': 'BUURT', 'DIAMETER': 'DIAMETER', 'DOCUMENTLO': 'DOCUMENTLO', 'EIGENAAR': 'EIGENAAR', 'EIGENAAR_D': 'EIGENAAR_D', 'FICTIEVEPU': 'FICTIEVEPU', 'FREQUENTIE': 'FREQUENTIE', 'GEBIEDSTYP': 'GEBIEDSTYP', 'GEWIJZIGDD': 'GEWIJZIGDD', 'HOOGTE': 'HOOGTE', 'IMKLTHEMA': 'IMKLTHEMA', 'INTEGRAALP': 'INTEGRAALP', 'JAARRENOVA': 'JAARRENOVA', 'JAARVANAAN': 'JAARVANAAN', 'KL_NAP_PUT': 'KL_NAP_PUT', 'LENGTE': 'LENGTE', 'LIGGING': 'LIGGING', 'LOCATIEAAN': 'LOCATIEAAN', 'MAAIVELDHO': 'MAAIVELDHO', 'MATERIAAL': 'MATERIAAL', 'MEMO': 'MEMO', 'MUTATIEDAT': 'MUTATIEDAT', 'OBJECTNUMM': 'OBJECTNUMM', 'OBJECTTYPE': 'OBJECTTYPE', 'ONDERHOUDS': 'ONDERHOUDS', 'OPENBARERU': 'OPENBARERU', 'STATUS': 'STATUS', 'TOEGANKELI': 'TOEGANKELI', 'TYPE': 'TYPE', 'TYPE_DETAI': 'TYPE_DETAI', 'TYPE_EXTRA': 'TYPE_EXTRA', 'TYPEAANSLU': 'TYPEAANSLU', 'TYPEONDERD': 'TYPEONDERD', 'TYPESTELSE': 'TYPESTELSE', 'VERWIJDERD': 'VERWIJDERD', 'VORM': 'VORM', 'WATERSCHAP': 'WATERSCHAP', 'WIJK': 'WIJK', 'WOONPLAATS': 'WOONPLAATS', 'GV_X': 'GV_X', 'GV_Y': 'GV_Y', });
lyr_GemeentegrensEersel_2.set('fieldImages', {'identifica': 'TextEdit', 'naam': 'TextEdit', 'code': 'TextEdit', 'ligtInProv': 'TextEdit', 'ligtInPr_1': 'TextEdit', 'fuuid': 'TextEdit', });
lyr_Wadi_3.set('fieldImages', {'ID': 'TextEdit', 'GEOVISIA_I': 'TextEdit', 'AANGEMAAKT': 'TextEdit', 'AANMAAKDAT': 'DateTime', 'AANTALOBST': 'Range', 'AANTALZIJD': 'Range', 'AANWEZIGHE': 'TextEdit', 'BEHEERAFSP': 'TextEdit', 'BEHEERDER_': 'TextEdit', 'BEHEERGEBI': 'TextEdit', 'BEHEERLAAG': 'TextEdit', 'BESCHERMDE': 'TextEdit', 'BESTEK': 'TextEdit', 'BGT_FUNCTI': 'TextEdit', 'BGT_FYSIEK': 'TextEdit', 'BGT_PLUS_F': 'TextEdit', 'BGT_TYPE': 'TextEdit', 'BOR_FYSIEK': 'TextEdit', 'BOR_TYPE': 'TextEdit', 'BRAAKLIGGE': 'TextEdit', 'BREEDTEHAA': 'TextEdit', 'BREEDTEMET': 'TextEdit', 'BRONHOUDER': 'TextEdit', 'BUURT': 'TextEdit', 'DOCUMENTLO': 'TextEdit', 'EIGENAAR': 'TextEdit', 'EIGENAAR_D': 'TextEdit', 'EINDEGARAN': 'DateTime', 'GEBIEDSTYP': 'TextEdit', 'GEBRUIKSFU': 'TextEdit', 'GEMEENTE': 'TextEdit', 'GEWIJZIGDD': 'TextEdit', 'GRONDSOORT': 'TextEdit', 'HAAGVOETOP': 'TextEdit', 'HOOGTE': 'TextEdit', 'IMGEO_ID': 'TextEdit', 'IMGEOFYSIE': 'TextEdit', 'INONDERZOE': 'TextEdit', 'INTEGRAALP': 'TextEdit', 'JAARGEPLAN': 'Range', 'JAARUITGEP': 'Range', 'JAARUITGEV': 'Range', 'JAARVANAAN': 'Range', 'KL_BOOMSPI': 'TextEdit', 'KL_GROENTY': 'TextEdit', 'KL_RESTSTR': 'TextEdit', 'KNIPFREQUE': 'TextEdit', 'KNIPOPPERV': 'TextEdit', 'KWALITEITS': 'TextEdit', 'LENGTEMETE': 'TextEdit', 'LIGGING': 'TextEdit', 'MAAIFREQUE': 'TextEdit', 'MAAIMETHOD': 'TextEdit', 'MEMO': 'TextEdit', 'METERSTROO': 'TextEdit', 'MUTATIEDAT': 'DateTime', 'OBJECTTYPE': 'TextEdit', 'OBSTAKELS': 'TextEdit', 'ONDERHOUDS': 'TextEdit', 'OPENBARERU': 'TextEdit', 'OPLEVERDAT': 'DateTime', 'OPPERVLAKT': 'TextEdit', 'OPTALUD': 'TextEdit', 'PROJECT': 'TextEdit', 'RANDLANGSG': 'TextEdit', 'RANDLANGSV': 'TextEdit', 'SOORTNAAM': 'TextEdit', 'SPEELTERRE': 'TextEdit', 'STATUS': 'TextEdit', 'TALUDSTEIL': 'TextEdit', 'TYPE': 'TextEdit', 'TYPE_DETAI': 'TextEdit', 'VERWIJDERD': 'DateTime', 'VOLGENDEIN': 'TextEdit', 'WIJK': 'TextEdit', 'WOONPLAATS': 'TextEdit', 'GV_OMTREK': 'TextEdit', 'GV_OPPERVL': 'TextEdit', });
lyr_Nummeringennaam_4.set('fieldImages', {'id': 'TextEdit', 'Nummer': 'TextEdit', 'Naam': 'TextEdit', 'Volgcode': 'TextEdit', });
lyr_Bijzonderevoorzieningen_5.set('fieldImages', {'id': '', });
lyr_Riool_6.set('fieldImages', {'ID': 'TextEdit', 'GEOVISIA_I': 'TextEdit', 'AANGEMAAKT': 'TextEdit', 'AANMAAKDAT': 'DateTime', 'AFWATERING': 'TextEdit', 'BEGINPUTNU': 'TextEdit', 'BEHEERAFSP': 'TextEdit', 'BEHEERDER_': 'TextEdit', 'BEHEERLAAG': 'TextEdit', 'BESTEK': 'TextEdit', 'BOBBEGIN': 'TextEdit', 'BOBEIND': 'TextEdit', 'BREEDTE': 'TextEdit', 'BRONHOUDER': 'TextEdit', 'BUURT': 'TextEdit', 'DOCUMENTLO': 'TextEdit', 'EIGENAAR': 'TextEdit', 'EIGENAAR_D': 'TextEdit', 'EINDPUTNUM': 'TextEdit', 'GEWIJZIGDD': 'TextEdit', 'HOOGTE': 'TextEdit', 'IMKLTHEMA': 'TextEdit', 'INTEGRAALP': 'TextEdit', 'JAARGEPLAN': 'Range', 'JAARLAATST': 'Range', 'JAARUITGEV': 'Range', 'JAARVANAAN': 'Range', 'KL_BUISLEN': 'TextEdit', 'LENGTE': 'TextEdit', 'LIGGING': 'TextEdit', 'LININGMATE': 'TextEdit', 'MATERIAAL': 'TextEdit', 'MEMO': 'TextEdit', 'MUTATIEDAT': 'DateTime', 'OBJECTNUMM': 'TextEdit', 'OBJECTTYPE': 'TextEdit', 'ONDERHOUDS': 'TextEdit', 'OPENBARERU': 'TextEdit', 'REVISIETEK': 'TextEdit', 'RIOLERINGS': 'TextEdit', 'SOORT_LINI': 'TextEdit', 'STATUS': 'TextEdit', 'TOEGANKELI': 'TextEdit', 'TYPE': 'TextEdit', 'TYPE_DETAI': 'TextEdit', 'TYPEONDERD': 'TextEdit', 'TYPESTELSE': 'TextEdit', 'VERBINDING': 'TextEdit', 'VERHOOGDRI': 'TextEdit', 'VERWIJDERD': 'DateTime', 'VOEGMATERI': 'TextEdit', 'VOLGENDEIN': 'TextEdit', 'VORM': 'TextEdit', 'WIJK': 'TextEdit', 'WOONPLAATS': 'TextEdit', 'GV_OMTREK': 'TextEdit', });
lyr_Put_7.set('fieldImages', {'ID': 'TextEdit', 'GEOVISIA_I': 'TextEdit', 'AANGEMAAKT': 'TextEdit', 'AANMAAKDAT': 'DateTime', 'BEHEERAFSP': 'TextEdit', 'BEHEERDER_': 'TextEdit', 'BEHEERGEBI': 'TextEdit', 'BEHEERLAAG': 'TextEdit', 'BIJZONDERE': 'TextEdit', 'BLINDEPUT': 'TextEdit', 'BOVENGROND': 'TextEdit', 'BREEDTE': 'TextEdit', 'BRONHOUDER': 'TextEdit', 'BUURT': 'TextEdit', 'DIAMETER': 'TextEdit', 'DOCUMENTLO': 'TextEdit', 'EIGENAAR': 'TextEdit', 'EIGENAAR_D': 'TextEdit', 'FICTIEVEPU': 'TextEdit', 'FREQUENTIE': 'TextEdit', 'GEBIEDSTYP': 'TextEdit', 'GEWIJZIGDD': 'TextEdit', 'HOOGTE': 'TextEdit', 'IMKLTHEMA': 'TextEdit', 'INTEGRAALP': 'TextEdit', 'JAARRENOVA': 'Range', 'JAARVANAAN': 'Range', 'KL_NAP_PUT': 'TextEdit', 'LENGTE': 'TextEdit', 'LIGGING': 'TextEdit', 'LOCATIEAAN': 'TextEdit', 'MAAIVELDHO': 'TextEdit', 'MATERIAAL': 'TextEdit', 'MEMO': 'TextEdit', 'MUTATIEDAT': 'DateTime', 'OBJECTNUMM': 'TextEdit', 'OBJECTTYPE': 'TextEdit', 'ONDERHOUDS': 'TextEdit', 'OPENBARERU': 'TextEdit', 'STATUS': 'TextEdit', 'TOEGANKELI': 'TextEdit', 'TYPE': 'TextEdit', 'TYPE_DETAI': 'TextEdit', 'TYPE_EXTRA': 'TextEdit', 'TYPEAANSLU': 'TextEdit', 'TYPEONDERD': 'TextEdit', 'TYPESTELSE': 'TextEdit', 'VERWIJDERD': 'DateTime', 'VORM': 'TextEdit', 'WATERSCHAP': 'TextEdit', 'WIJK': 'TextEdit', 'WOONPLAATS': 'TextEdit', 'GV_X': 'TextEdit', 'GV_Y': 'TextEdit', });
lyr_GemeentegrensEersel_2.set('fieldLabels', {'identifica': 'hidden field', 'naam': 'hidden field', 'code': 'hidden field', 'ligtInProv': 'hidden field', 'ligtInPr_1': 'hidden field', 'fuuid': 'hidden field', });
lyr_Wadi_3.set('fieldLabels', {'ID': 'hidden field', 'GEOVISIA_I': 'hidden field', 'AANGEMAAKT': 'hidden field', 'AANMAAKDAT': 'hidden field', 'AANTALOBST': 'hidden field', 'AANTALZIJD': 'hidden field', 'AANWEZIGHE': 'hidden field', 'BEHEERAFSP': 'hidden field', 'BEHEERDER_': 'hidden field', 'BEHEERGEBI': 'hidden field', 'BEHEERLAAG': 'hidden field', 'BESCHERMDE': 'hidden field', 'BESTEK': 'hidden field', 'BGT_FUNCTI': 'hidden field', 'BGT_FYSIEK': 'hidden field', 'BGT_PLUS_F': 'hidden field', 'BGT_TYPE': 'hidden field', 'BOR_FYSIEK': 'hidden field', 'BOR_TYPE': 'hidden field', 'BRAAKLIGGE': 'hidden field', 'BREEDTEHAA': 'hidden field', 'BREEDTEMET': 'hidden field', 'BRONHOUDER': 'hidden field', 'BUURT': 'hidden field', 'DOCUMENTLO': 'hidden field', 'EIGENAAR': 'hidden field', 'EIGENAAR_D': 'hidden field', 'EINDEGARAN': 'hidden field', 'GEBIEDSTYP': 'hidden field', 'GEBRUIKSFU': 'hidden field', 'GEMEENTE': 'hidden field', 'GEWIJZIGDD': 'hidden field', 'GRONDSOORT': 'hidden field', 'HAAGVOETOP': 'hidden field', 'HOOGTE': 'hidden field', 'IMGEO_ID': 'hidden field', 'IMGEOFYSIE': 'hidden field', 'INONDERZOE': 'hidden field', 'INTEGRAALP': 'hidden field', 'JAARGEPLAN': 'hidden field', 'JAARUITGEP': 'hidden field', 'JAARUITGEV': 'hidden field', 'JAARVANAAN': 'hidden field', 'KL_BOOMSPI': 'hidden field', 'KL_GROENTY': 'hidden field', 'KL_RESTSTR': 'hidden field', 'KNIPFREQUE': 'hidden field', 'KNIPOPPERV': 'hidden field', 'KWALITEITS': 'hidden field', 'LENGTEMETE': 'hidden field', 'LIGGING': 'hidden field', 'MAAIFREQUE': 'hidden field', 'MAAIMETHOD': 'hidden field', 'MEMO': 'hidden field', 'METERSTROO': 'hidden field', 'MUTATIEDAT': 'hidden field', 'OBJECTTYPE': 'hidden field', 'OBSTAKELS': 'hidden field', 'ONDERHOUDS': 'hidden field', 'OPENBARERU': 'hidden field', 'OPLEVERDAT': 'hidden field', 'OPPERVLAKT': 'hidden field', 'OPTALUD': 'hidden field', 'PROJECT': 'hidden field', 'RANDLANGSG': 'hidden field', 'RANDLANGSV': 'hidden field', 'SOORTNAAM': 'hidden field', 'SPEELTERRE': 'hidden field', 'STATUS': 'hidden field', 'TALUDSTEIL': 'hidden field', 'TYPE': 'hidden field', 'TYPE_DETAI': 'hidden field', 'VERWIJDERD': 'hidden field', 'VOLGENDEIN': 'hidden field', 'WIJK': 'hidden field', 'WOONPLAATS': 'hidden field', 'GV_OMTREK': 'hidden field', 'GV_OPPERVL': 'hidden field', });
lyr_Nummeringennaam_4.set('fieldLabels', {'id': 'hidden field', 'Nummer': 'hidden field', 'Naam': 'hidden field', 'Volgcode': 'hidden field', });
lyr_Bijzonderevoorzieningen_5.set('fieldLabels', {'id': 'hidden field', });
lyr_Riool_6.set('fieldLabels', {'ID': 'hidden field', 'GEOVISIA_I': 'hidden field', 'AANGEMAAKT': 'hidden field', 'AANMAAKDAT': 'hidden field', 'AFWATERING': 'hidden field', 'BEGINPUTNU': 'hidden field', 'BEHEERAFSP': 'hidden field', 'BEHEERDER_': 'hidden field', 'BEHEERLAAG': 'hidden field', 'BESTEK': 'hidden field', 'BOBBEGIN': 'hidden field', 'BOBEIND': 'hidden field', 'BREEDTE': 'hidden field', 'BRONHOUDER': 'hidden field', 'BUURT': 'hidden field', 'DOCUMENTLO': 'hidden field', 'EIGENAAR': 'hidden field', 'EIGENAAR_D': 'hidden field', 'EINDPUTNUM': 'hidden field', 'GEWIJZIGDD': 'hidden field', 'HOOGTE': 'hidden field', 'IMKLTHEMA': 'hidden field', 'INTEGRAALP': 'hidden field', 'JAARGEPLAN': 'hidden field', 'JAARLAATST': 'hidden field', 'JAARUITGEV': 'hidden field', 'JAARVANAAN': 'hidden field', 'KL_BUISLEN': 'hidden field', 'LENGTE': 'hidden field', 'LIGGING': 'hidden field', 'LININGMATE': 'hidden field', 'MATERIAAL': 'hidden field', 'MEMO': 'hidden field', 'MUTATIEDAT': 'hidden field', 'OBJECTNUMM': 'hidden field', 'OBJECTTYPE': 'hidden field', 'ONDERHOUDS': 'hidden field', 'OPENBARERU': 'hidden field', 'REVISIETEK': 'hidden field', 'RIOLERINGS': 'hidden field', 'SOORT_LINI': 'hidden field', 'STATUS': 'hidden field', 'TOEGANKELI': 'hidden field', 'TYPE': 'hidden field', 'TYPE_DETAI': 'hidden field', 'TYPEONDERD': 'hidden field', 'TYPESTELSE': 'hidden field', 'VERBINDING': 'hidden field', 'VERHOOGDRI': 'hidden field', 'VERWIJDERD': 'hidden field', 'VOEGMATERI': 'hidden field', 'VOLGENDEIN': 'hidden field', 'VORM': 'hidden field', 'WIJK': 'hidden field', 'WOONPLAATS': 'hidden field', 'GV_OMTREK': 'hidden field', });
lyr_Put_7.set('fieldLabels', {'ID': 'no label', 'GEOVISIA_I': 'hidden field', 'AANGEMAAKT': 'hidden field', 'AANMAAKDAT': 'hidden field', 'BEHEERAFSP': 'hidden field', 'BEHEERDER_': 'hidden field', 'BEHEERGEBI': 'hidden field', 'BEHEERLAAG': 'hidden field', 'BIJZONDERE': 'hidden field', 'BLINDEPUT': 'hidden field', 'BOVENGROND': 'hidden field', 'BREEDTE': 'hidden field', 'BRONHOUDER': 'hidden field', 'BUURT': 'hidden field', 'DIAMETER': 'hidden field', 'DOCUMENTLO': 'hidden field', 'EIGENAAR': 'hidden field', 'EIGENAAR_D': 'hidden field', 'FICTIEVEPU': 'hidden field', 'FREQUENTIE': 'hidden field', 'GEBIEDSTYP': 'hidden field', 'GEWIJZIGDD': 'hidden field', 'HOOGTE': 'hidden field', 'IMKLTHEMA': 'hidden field', 'INTEGRAALP': 'hidden field', 'JAARRENOVA': 'hidden field', 'JAARVANAAN': 'hidden field', 'KL_NAP_PUT': 'hidden field', 'LENGTE': 'hidden field', 'LIGGING': 'hidden field', 'LOCATIEAAN': 'hidden field', 'MAAIVELDHO': 'hidden field', 'MATERIAAL': 'hidden field', 'MEMO': 'hidden field', 'MUTATIEDAT': 'hidden field', 'OBJECTNUMM': 'hidden field', 'OBJECTTYPE': 'hidden field', 'ONDERHOUDS': 'hidden field', 'OPENBARERU': 'hidden field', 'STATUS': 'hidden field', 'TOEGANKELI': 'hidden field', 'TYPE': 'hidden field', 'TYPE_DETAI': 'hidden field', 'TYPE_EXTRA': 'hidden field', 'TYPEAANSLU': 'hidden field', 'TYPEONDERD': 'hidden field', 'TYPESTELSE': 'hidden field', 'VERWIJDERD': 'hidden field', 'VORM': 'hidden field', 'WATERSCHAP': 'hidden field', 'WIJK': 'hidden field', 'WOONPLAATS': 'hidden field', 'GV_X': 'hidden field', 'GV_Y': 'hidden field', });
lyr_Put_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});