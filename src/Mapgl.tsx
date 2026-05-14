import { useState, useEffect } from 'react';
import { load } from '@2gis/mapgl';
import { useMapglContext } from './MapglContext';
import { Clusterer } from '@2gis/mapgl-clusterer';
import { RulerControl } from '@2gis/mapgl-ruler';
import { Directions } from '@2gis/mapgl-directions';
import { useControlRotateClockwise } from './useControlRotateClockwise';
import { ControlRotateCounterclockwise } from './ControlRotateConterclockwise';
import { MapWrapper } from './MapWrapper';
import { FeatureCollection, Geometry, GeoJsonProperties } from 'geojson';
import geoData from './data/data.json';

export const MAP_CENTER = [40.406635, 56.129057];

export default function Mapgl() {
    const [geojsonData, setGeojsonData] = useState<FeatureCollection<Geometry, GeoJsonProperties>>({
        type: 'FeatureCollection',
        features: [],
    });
    // const [loading, setLoading] = useState(true);
    // const [error, setError] = useState<string | null>(null);

    // useEffect(() => {
    //     const loadGeoJson = async () => {
    //         try {
    //             const response = await fetch('data/data.json'); // путь к файлу

    //             if (!response.ok) {
    //                 console.log(response.status);
    //                 throw new Error(`Ошибка загрузки: ${response.status}`);
    //             }

    //             const data: FeatureCollection<Geometry, GeoJsonProperties> = await response.json();
    //             setGeojsonData(data);
    //         } catch (err) {
    //             setError(err instanceof Error ? err.message : 'Неизвестная ошибка');
    //             console.log(err);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     loadGeoJson();

    //     console.log('log ' + geojsonData.features.at(0));
    // }, []);

    const { setMapglContext } = useMapglContext();

    useEffect(() => {
        let map: mapgl.Map | undefined = undefined;
        let directions: Directions | undefined = undefined;
        let clusterer: Clusterer | undefined = undefined;

        load().then((mapgl) => {
            map = new mapgl.Map('map-container', {
                center: MAP_CENTER,
                zoom: 13,
                key: '05a0be33-8e0f-4642-9a26-dc8a3b459710',
                style: 'dd2edd09-20b2-4a2e-ae9d-04e4b55f2cd2',
            });

            map.on('click', (e) => console.log(e));

            /**
             * Ruler  plugin
             */

            const rulerControl = new RulerControl(map, { position: 'centerRight' });

            /**
             * Clusterer plugin
             */

            // clusterer = new Clusterer(map, {
            //     radius: 60,
            // });

            const data: FeatureCollection<Geometry, GeoJsonProperties> =
                geoData as FeatureCollection<Geometry, GeoJsonProperties>;
            // {
            //     type: 'FeatureCollection',
            //     features: [
            //         {
            //             type: 'Feature',
            //             geometry: { type: 'Point', coordinates: [40.386389, 56.124167] },
            //             properties: {
            //                 id: 96,
            //                 tags: ['Дорожно-транспортные происшествия'],
            //                 light: 'В темное время суток, освещение включено',
            //                 point: { lat: 56.124167, long: 40.386389 },
            //                 nearby: [
            //                     'Отсутствие в непосредственной близости объектов УДС и объектов притяжения',
            //                     'Перегон (нет объектов на месте ДТП)',
            //                 ],
            //                 region: 'Владимирская область',
            //                 scheme: '820',
            //                 address: 'г Владимир, ул Студеная Гора, 1',
            //                 weather: ['Пасмурно'],
            //                 category: 'Наезд на пешехода',
            //                 datetime: '2015-01-01 03:45:00',
            //                 severity: 'Легкий',
            //                 vehicles: [
            //                     {
            //                         year: 2007,
            //                         brand: 'CHEVROLET',
            //                         color: 'Серый',
            //                         model: 'Sorento',
            //                         category: 'С-класс (малый средний, компактный) до 4,3 м',
            //                         participants: [
            //                             {
            //                                 id: 2504809,
            //                                 role: 'Водитель',
            //                                 gender: 'Мужской',
            //                                 violations: ['Нет нарушений'],
            //                                 health_status: 'Не пострадал',
            //                                 years_of_driving_experience: 3,
            //                             },
            //                         ],
            //                     },
            //                 ],
            //                 dead_count: 0,
            //                 gibdd_number: '157039820',
            //                 participants: [
            //                     {
            //                         id: 2504810,
            //                         role: 'Пешеход',
            //                         gender: 'Мужской',
            //                         violations: [
            //                             'Переход через проезжую часть в неустановленном месте (при наличии в зоне видимости перекрёстка)',
            //                         ],
            //                         health_status:
            //                             'Раненый, находящийся (находившийся)  на амбулаторном лечении, либо которому по характеру полученных травм обозначена необходимость амбулаторного лечения (вне зависимости от его фактического прохождения)',
            //                         years_of_driving_experience: null,
            //                     },
            //                 ],
            //                 injured_count: 1,
            //                 parent_region: null,
            //                 road_conditions: ['Не установлены'],
            //                 participants_count: 2,
            //                 participant_categories: ['Все участники', 'Пешеходы'],
            //             },
            //         },
            //     ],
            // };

            // const markers = [
            //     { coordinates: [55.27887, 25.21001] },
            //     { coordinates: [55.30771, 25.20314] },
            //     { coordinates: [55.35266, 25.24382] },
            // ];

            // data.features.forEach((item, index) => {
            //     const coords: Array<number> = [
            //         item?.properties?.point.lat,
            //         item?.properties?.point.long,
            //     ];
            //     markers.push({
            //         coordinates: coords,
            //     });
            //     console.log('log ' + coords);
            // });

            // clusterer.load(markers);

            // const source = new mapgl.GeoJsonSource(map, {
            //     data,
            // });

            // const layer = {
            //     id: 'dtp-data',

            //     // filter: [
            //     //     'match',
            //     //     ['sourceAttr', 'bar'],
            //     //     ['asd'],
            //     //     true,
            //     //     false,
            //     // ],

            //     type: 'point',

            //     style: {
            //         iconImage: 'assets/shield.svg',
            //         radius: 50,
            //         color: '#ff0000',
            //         // iconImage: ['match', ['get', 'color'], ['blue'], 'ent_i', 'ent'],
            //         // iconWidth: 25,
            //         // textField: ['get', 'label'],
            //         // textFont: ['Noto_Sans'],
            //         // textColor: '#0098ea',
            //         // textHaloColor: '#fff',
            //         // textHaloWidth: 1,
            //         // iconPriority: 100,
            //         // textPriority: 100,
            //     },
            // };

            // map.on('styleload', () => {
            //     map?.addLayer(layer);
            // });
            //
            // const data: FeatureCollection<Geometry, GeoJsonProperties> = {
            //     type: 'FeatureCollection',
            //     features: [
            //         {
            //             type: 'Feature',
            //             properties: {
            //                 foo: 'qwe', // Уникальное свойство
            //             },
            //             geometry: {
            //                 type: 'Polygon',
            //                 coordinates: [
            //                     [
            //                         [37.615655, 55.762005],
            //                         [37.625655, 55.762005],
            //                         [37.621655, 55.772005],
            //                         [37.615655, 55.762005],
            //                     ],
            //                 ],
            //             },
            //         },
            //     ],
            // };

            const source = new mapgl.GeoJsonSource(map, {
                data,
                attributes: {
                    visible: true, // Уникальное свойство
                },
            });

            // const layer = {
            //     id: 'my-polygons-layer', // ID каждого слоя должен быть уникальным

            //     // Фильтрация или выбор данных для этого слоя
            //     filter: [
            //         'all',
            //         [
            //             'match',
            //             // ['match', ['get', 'type'], ['Feature'], true, false],
            //             ['sourceAttr', 'visible'],
            //             [true],
            //             true, // Значение при совпадении атрибута 'bar' источника со значением 'asd'
            //             false, // Значение при несовпадении
            //         ],
            //         [
            //             'match',
            //             // ['match', ['get', 'type'], ['Feature'], true, false],
            //             ['get', 'datetime'],
            //             ['/^2015/'],
            //             true, // Значение при совпадении атрибута 'bar' источника со значением 'asd'
            //             false, // Значение при несовпадении
            //         ],
            //     ],

            //     // Тип объекта отрисовки
            //     type: 'point',

            //     // Стиль объекта отрисовки
            //     style: {
            //         iconImage: ['match', ['get', 'color'], ['blue'], 'ent_i', 'ent'],
            //         iconWidth: 15,
            //         textField: ['get', 'category'],
            //         textFont: ['Noto_Sans'],
            //         textColor: '#0098ea',
            //         textHaloColor: '#fff',
            //         textHaloWidth: 1,
            //         iconPriority: 100,
            //         textPriority: 100,
            //     },
            // };

            const layer = {
                id: 'dtp-heatmap-layer', // ID каждого слоя должен быть уникальным

                // Фильтрация или выбор данных для этого слоя
                filter: [
                    'match',
                    ['sourceAttr', 'visible'],
                    [true],
                    true, // Значение при совпадении атрибута 'purpose' источника со значением 'heatmap'
                    false, // Значение при несовпадении
                ],

                // Тип объекта отрисовки
                type: 'heatmap',

                // Стиль объекта отрисовки
                style: {
                    color: [
                        'interpolate',
                        ['linear'],
                        ['heatmap-density'],
                        0,
                        'rgba(0, 0, 0, 0)',
                        0.2,
                        'rgba(172, 32, 135, 1)',
                        0.4,
                        'rgba(255, 154, 0, 1)',
                        0.6,
                        'rgba(255, 252, 0, 1)',
                        0.8,
                        'rgba(255, 255, 63, 1)',
                        1,
                        'rgba(255, 255, 255, 1)',
                    ],
                    radius: 20,
                    intensity: 0.8,
                    opacity: 0.8,
                    downscale: 1,
                },
            };

            map.on('styleload', () => {
                map?.addLayer(layer);
            });

            setMapglContext({
                mapglInstance: map,
                rulerControl,
                mapgl,
            });
        });

        // Destroy the map, if Map component is going to be unmounted
        return () => {
            directions && directions.clear();
            clusterer && clusterer.destroy();
            map && map.destroy();
            setMapglContext({ mapglInstance: undefined, mapgl: undefined });
        };
    }, [setMapglContext]);

    useControlRotateClockwise();

    return (
        <>
            <MapWrapper />
            <ControlRotateCounterclockwise />
        </>
    );
}
