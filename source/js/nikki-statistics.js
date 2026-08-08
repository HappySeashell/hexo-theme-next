// APP信息
var APP_ID = 'REMOVED_LEGACY_CLIENT_VALUE';
var APP_KEY ='REMOVED_LEGACY_CLIENT_VALUE';
const data={
    "numberOfAll":19381,
    "categories":["发型","连衣裙","外套","上装","下装","袜子-袜套","袜子-袜子","鞋子","妆容","萤光之灵","3饰品","饰品-头饰·发饰","饰品-头饰·头纱","饰品-头饰·发卡","饰品-头饰·耳朵","饰品-耳饰","饰品-颈饰·围巾","饰品-颈饰·项链","饰品-腰饰","饰品-皮肤","4","4手饰","饰品-手饰·右","饰品-手饰·左","饰品-手饰·双","4手持","饰品-手持·右","饰品-手持·左","饰品-手持·双","4特殊","饰品-特殊·面饰","饰品-特殊·胸饰","饰品-特殊·纹身","饰品-特殊·翅膀","饰品-特殊·尾巴","饰品-特殊·前景","饰品-特殊·后景","饰品-特殊·顶饰","饰品-特殊·地面"],
    "pureCategories":["发型","连衣裙","外套","上装","下装","鞋子","饰品-皮肤","妆容","萤光之灵","袜子-袜套","袜子-袜子","饰品-头饰·发饰","饰品-头饰·头纱","饰品-头饰·发卡","饰品-头饰·耳朵","饰品-耳饰","饰品-颈饰·围巾","饰品-颈饰·项链","饰品-手饰·右","饰品-手饰·左","饰品-手饰·双","饰品-手持·右","饰品-手持·左","饰品-手持·双","饰品-腰饰","饰品-特殊·面饰","饰品-特殊·胸饰","饰品-特殊·纹身","饰品-特殊·翅膀","饰品-特殊·尾巴","饰品-特殊·前景","饰品-特殊·后景","饰品-特殊·顶饰","饰品-特殊·地面"],
    "styles":["中式","和式","欧式","民族风","高定","日常","未来"],
    "substyles":["古典","奇幻","现代","简约","甜美","性感","优雅","时尚","3民族风","少民","西域","原始","欧洲","希腊","波西米亚"],
    "hairTypes":["短","中短","中长","长","超长","单辫","双辫","披发","盘发","丸子头","马尾","麻花辫","卷发","直发","无刘海","齐刘海","飘逸","异型"],
    "dressTypes":["短","中短","中长","长","前短后长","鱼尾裙","上下装","连体裤","无袖","宽下摆","异型"],
    "coatTypes":["短","长","宽袖","斗篷","披肩","披帛","罩衫","罩裙","马甲","大衣","背心","手袖","异型"],
    "upperTypes":["前短后长","高腰","正腰","低腰","宽下摆","宽袖","无袖","短袖","长袖","背心","抹胸","异型"],
    "pantsTypes":["裤子","裙子","短","中短","中长","长","前短后长","高腰","正腰","低腰","宽下摆","鱼尾裙","背带","外穿","异型"],
    "socksTypes":["短","中长","长","连体袜","堆堆袜","装饰","异型"],
    "legTypes":["腿环","脚环","绕腿纱","袜套","异型"],
    "shoesTypes":["皮鞋","高跟鞋","短靴","长靴","松糕鞋","连袜鞋","足饰","凉鞋","运动鞋","板鞋","软鞋","拖鞋","绣鞋","履","木屐","异型"],
    "makeupTypes":["闭眼","wink","无表情","哭","黑皮","异瞳"],
    "headTypes":["头纱","头巾","头冠","发钗","单发卡","双发卡","发箍","帽子","斗笠","耳朵","围巾","斗篷","异型"],
    "earTypes":["大","小","流苏","单耳","异型"],
    "neckTypes":["围巾","披肩","斗篷","披帛","领结","颈圈","颈纱","项链","多层","异型"],
    "handTypes":["右","左","双","长手套","短手套","露指手套","手袖","戒指","手镯","手链","手表","臂环","披帛","腕带","绕纱","多层","异型"],
    "takeTypes":["物品"],
    "waistTypes":["腰带","腰链","腰裙","束腰","拖纱","挂件"],
    "skinTypes":["黑皮"],
    "maskTypes":["眼部","鼻部","嘴部","面部"],
    "chestTypes":["物品","披帛","马甲","斗篷","披肩","束腰","胸针","绶带","臂环","大衣","异型"],
    "tattooTypes":["面部","臂部","肩部","颈部","腿部","腰部","异型"],
    "wingsTypes":["翅膀","背饰","拖纱"],
    "tailTypes":["背饰","拖纱","尾巴"],
    "specialTypes":["大","小","氛围","物品","场景","人物","生物","服饰"],
    "spiritTypes":["大","小","氛围","物品","场景","生物","服饰"],
    "elements":["3功能","男装","运动","晚礼服","泳装","宗教","婚服","舞台","制服","医务","女仆","冬装","居家","战斗","3特色","洛丽塔","洋装","精灵风","旗袍","蒸汽朋克","原宿","节日","圣诞","魔法","哥特","宫廷","复古","学院","骑士","机能风","拜占庭","非人类","人鱼","鬼怪","3特姿","躺姿","坐姿","3物品","动物","植物","扇子","乐器","灯","武器","翅膀","食物","玩偶","伞","篮","包","手杖","镜子","文具","化妆","面具","眼镜","纹身","家具","自然"],
    "colors":["粉","红","橙","黄","绿","青","蓝","紫","棕","白","灰","黑","彩","透明"],
    "gestures":["是","否"]
};

// 统计模块
const statistics = {
    // 更新统计数据
    updateCounts: async function(input){
        let self = this;
        if (input=='categories'){
            var counts =new Array(data.pureCategories.length);
            var itemCounts = data.pureCategories.length;
            }
        else if (input='colors'){
            var counts =new Array(data.colors.length);
            var itemCounts = data.colors.length;
        }
        for(i=0;i<itemCounts+1;i+=5){
            self.updateSubCounts(i,counts,input);
            await (new Promise(resolve => setTimeout(resolve, 500)));
        };
        console.log('更新完成！');
        self.getChartInfo(counts,input);
    },
    // 每批次的更新
    updateSubCounts: function(i,counts,input){
        if (input=='categories'){
            data.pureCategories.slice(i,Math.min(i+5,data.pureCategories.length)).forEach((category,index)=>{
                const query = new AV.Query('wardrobe1');
                query.equalTo('category',category);
                query.select(['name','index'])
                query.count().then((count)=>{
                counts[i+index]=count;
                const cat = new AV.Query('categoriesAmount');
                cat.equalTo('name',category);
                cat.find().then((cats)=>{
                    const cat1 = AV.Object.createWithoutData('categoriesAmount', cats[0].id);
                    cat1.set('amount',count)
                    cat1.save().then((item) => {
                        console.log(`保存成功。objectId：${item.id}`);
                    }, (error) => {
                        console.log(`保存失败`);
                    });
                })
            
            });
        });
        }
        else if (input=='colors'){
            data.colors.slice(i,Math.min(i+5,data.colors.length)).forEach((color,index)=>{
                const query = new AV.Query('wardrobe1');
                query.equalTo('color',color);
                query.select(['name','index'])
                query.count().then((count)=>{
                    counts[i+index]=count;
                    const cat = new AV.Query('colorsAmount');
                    cat.equalTo('name',color);
                    cat.find().then((cats)=>{
                        const cat1 = AV.Object.createWithoutData('colorsAmount', cats[0].id);
                        cat1.set('amount',count)
                        cat1.save().then((item) => {
                            console.log(`保存成功。objectId：${item.id}`);
                        }, (error) => {
                            console.log(`保存失败`);
                        });
                    })
                
                });
            });
        }
    },
    // 从云端获取统计数据
    getCounts: function(input){
        let self = this;
        const query = new AV.Query(`${input}Amount`);
        query.ascending('item');
        query.exists('amount');
        query.find().then((items) => {
            if (input =='categories'){
                var counts =new Array(data.pureCategories.length);
            }
            else if (input =='colors'){
                var counts =new Array(data.colors.length);
            }
            for (item=0;item<items.length;item++){
                counts[item]=items[item].attributes.amount;
            };
            console.log('获取完成！');
            self.getChartInfo(counts,input);
        });
    },
    // 构建待绘图数据
    getChartInfo:function(counts,input){
        let self = this;
        var decorateCount = 0;
        for (k=8;k<32;k++){
            decorateCount+=counts[k];
        }
        if (input=='categories'){
            let simcategories = ['发型','连衣裙','外套','上装','下装','袜子','鞋子','饰品','妆容','萤光之灵'];
            let categoryCounts=new Array(simcategories.length);
            let chartData =new Array(simcategories.length);
            categoryCounts=counts.slice(0,5).concat([counts[5]+counts[6],counts[7]]).concat([decorateCount,counts[32],counts[33]]);
            for(i=0;i<=simcategories.length;i++){
                chartData[i]={value:categoryCounts[i],name:simcategories[i]};
            };
            self.getChart(simcategories,chartData);
        }
        else if(input == 'colors'){
            var colorCounts= counts;
            let chartData =new Array(data.colors.length);
            for(i=0;i<=data.colors.length;i++){
                chartData[i]={value:colorCounts[i],name:data.colors[i]};
            };
            self.getChart(data.colors,chartData);
        }
    },
    // 绘图
    getChart: function(items,chartData){
        var chartDom = document.getElementById('echart');
        var myChart = echarts.init(chartDom, 'dark');
        var option;
        option = {
            backgroundColor: '#2c343c',
            title: {
                text: '奇迹暖暖分类统计',
                left: 'center',
                top: 20,
                textStyle: {
                    color: '#ccc'
                }
            },
            tooltip: {
                trigger: 'item'
            },
            legend: {
                type: 'scroll',
                orient: 'horizontal',
                left: 20,
                right: 20,
                bottom: 20,
                data: items,
            },
            // visualMap: {
            //    show: false,
            //    min: Math.min(...numberOfSimcategories),
            //    max: Math.max(...numberOfSimcategories),
            //    inRange: {
            //        colorLightness: [0.2, 1]
            //    }
            // },
            textStyle : {
                    fontWeight : 'normal',
                    fontSize : 12
            },
            series: [
                {
                    name: '分类',
                    type: 'pie',
                    radius: '55%',
                    center: ['50%', '50%'],
                    data: chartData.sort(function (a, b) { return a.value - b.value; }),
                    // roseType: 'radius',
                    label: {
                        color: 'rgba(255, 255, 255, 0.3)'
                    },
                    labelLine: {
                        lineStyle: {
                            color: 'rgba(255, 255, 255, 0.3)'
                        },
                        smooth: 0.2,
                        length: 5,
                        length2: 20
                    },
                    itemStyle: {
                        // color: '#c23531',
                        shadowBlur: 200,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    },

                    animationType: 'scale',
                    animationEasing: 'elasticOut',
                    animationDelay: function (idx) {
                        return Math.random() * 200;
                    }
                }
            ]
        };

        option && myChart.setOption(option);
    }

};

AV.init({
    appId: APP_ID,
    appKey: APP_KEY
});
