// APP信息
var APP_ID = 'REMOVED_LEGACY_CLIENT_VALUE';
var APP_KEY ='REMOVED_LEGACY_CLIENT_VALUE';
const data={
    "numberOfAll":19381,
    "categories":["发型","连衣裙","外套","上装","下装","袜子-袜套","袜子-袜子","鞋子","妆容","萤光之灵","4饰品","饰品-头饰·发饰","饰品-头饰·头纱","饰品-头饰·发卡","饰品-头饰·耳朵","饰品-耳饰","饰品-颈饰·围巾","饰品-颈饰·项链","饰品-腰饰","饰品-皮肤","4","5手饰","饰品-手饰·右","饰品-手饰·左","饰品-手饰·双","4","5手持","饰品-手持·右","饰品-手持·左","饰品-手持·双","4","5特殊","饰品-特殊·面饰","饰品-特殊·胸饰","饰品-特殊·纹身","饰品-特殊·翅膀","饰品-特殊·尾巴","饰品-特殊·前景","饰品-特殊·后景","饰品-特殊·顶饰","饰品-特殊·地面"],
    "pureCategories":["发型","连衣裙","外套","上装","下装","鞋子","饰品-皮肤","妆容","萤光之灵","袜子-袜套","袜子-袜子","饰品-头饰·发饰","饰品-头饰·头纱","饰品-头饰·发卡","饰品-头饰·耳朵","饰品-耳饰","饰品-颈饰·围巾","饰品-颈饰·项链","饰品-手饰·右","饰品-手饰·左","饰品-手饰·双","饰品-手持·右","饰品-手持·左","饰品-手持·双","饰品-腰饰","饰品-特殊·面饰","饰品-特殊·胸饰","饰品-特殊·纹身","饰品-特殊·翅膀","饰品-特殊·尾巴","饰品-特殊·前景","饰品-特殊·后景","饰品-特殊·顶饰","饰品-特殊·地面"],
    "styles":["中式","和式","欧式","民族风","高定","日常","未来"],
    "substyles":["古典","奇幻","现代","简约","甜美","性感","优雅","时尚","4民族风","少民","西域","原始","欧洲","希腊","波西米亚"],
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
    "elements":["4功能","男装","运动","晚礼服","泳装","宗教","婚服","舞台","制服","医务","女仆","冬装","居家","战斗","4特色","洛丽塔","洋装","精灵风","旗袍","蒸汽朋克","原宿","节日","圣诞","魔法","哥特","宫廷","复古","学院","骑士","机能风","拜占庭","非人类","人鱼","鬼怪","4物品","动物","植物","扇子","乐器","灯","武器","翅膀","食物","玩偶","伞","篮","包","手杖","镜子","文具","化妆","面具","眼镜","纹身","家具","自然","4特姿","躺姿","坐姿"],
    "colors":["粉","红","橙","黄","绿","青","蓝","紫","棕","白","灰","黑","彩","透明"],
    "gestures":["是","否"]
};
// 查询模块
const search = {
    // 初始化标签
    init: function(){
        //风格
        let styleButton = '';
        data.styles.forEach((style)=>{
            styleButton+=`<button type="button" class="btn style" id="${style}">${style}</button>`;
        });
        $("#styles").append(styleButton);
        //二级风格
        let substyleButton = '';
        data.substyles.forEach((substyle)=>{
            let char0 = substyle.charAt(0);
            if (isNaN(char0)){
                substyleButton+=`<button substyle="button" class="btn substyle" id="${substyle}">${substyle=='少民'?'少数民族':(substyle=='欧洲'?'欧洲田园':substyle)}</button>`;
            }
            else{
                substyleButton+=`<h${char0} class="post-title tag-title">${substyle.slice(1)}</h${char0}>`;
            }
        });
        $("#substyles").append(substyleButton);
        //部位
        let categoryButton = '';
        data.categories.forEach((category)=>{
            let char0 = category.charAt(0);
            if (isNaN(char0)){
                categoryButton+=`<button type="button" class="btn category ${category.split('-')[0]} " id="${category}">${category.split('·')[1]?category.split('·')[1]:(category.split('-')[1]?category.split('-')[1]:category)}</button>`;
            }
            else{
                categoryButton+=`<h${char0} class="post-title tag-title" id="${category.slice(1)}">${category.slice(1)}</h${char0}>`;
            }
        });
        $("#categories").append(categoryButton);

        //元素
        let elementButton = '';
        data.elements.forEach((element)=>{
            let char0 = element.charAt(0);
            if (isNaN(char0)){
                elementButton+=`<button element="button" class="btn element" id="${element}">${element}</button>`;
            }
            else{
                elementButton+=`<h${char0} class="post-title tag-title">${element.slice(1)}</h${char0}>`;
            }
        })
        $("#elements").append(elementButton);
        //颜色
        let colorButton = '';
        data.colors.forEach((color)=>{
            colorButton+=`<button type="button" class="btn color" id="${color}">${color}</button>`;
        });
        $("#colors").append(colorButton);
        //特殊姿势
        let gestureButton = '';
        data.gestures.forEach((gesture)=>{
            gestureButton+=`<button type="button" class="btn gesture" id="${gesture}">${gesture}</button>`;
        });
        $("#gestures").append(gestureButton);
    },
    // 清空选择的按钮
    cleanTags: function(){
        $('.tag .btn').removeClass('active');
    },
    // 点击部位按钮显示对应版型
    changeTypes: function(category,state){
        if (state){
            let pureTypes2 =[];
            let typesOption = '';
            switch(category){
                case '发型':
                    pureTypes2 = data.hairTypes;
                    break;
                case '连衣裙':
                    pureTypes2 = data.dressTypes;
                    break;
                case '外套':
                    pureTypes2 = data.coatTypes;
                    break;
                case '上装':
                    pureTypes2 = data.upperTypes;
                    break;
                case '下装':
                    pureTypes2 = data.pantsTypes;
                    break;
                case '鞋子':
                    pureTypes2 = data.shoesTypes;
                    break;
                case '饰品-皮肤':
                    pureTypes2 = data.skinTypes;
                    break;
                case '妆容':
                    pureTypes2 = data.makeupTypes;
                    break;
                case '萤光之灵':
                    pureTypes2 = data.spiritTypes;
                    break;
                case '袜子-袜套':
                    pureTypes2 = data.legTypes;
                    break;
                case '袜子-袜子':
                    pureTypes2 = data.socksTypes;
                    break;    
                case '饰品-头饰·发饰':
                case '饰品-头饰·头纱':
                case '饰品-头饰·发卡':
                case '饰品-头饰·耳朵':
                    pureTypes2 = data.headTypes;
                    break;
                case '饰品-耳饰':
                    pureTypes2 = data.earTypes;
                    break;
                case '饰品-颈饰·围巾':
                case '饰品-颈饰·项链':
                    pureTypes2 = data.neckTypes;
                    break;
                case '饰品-手饰·右':
                case '饰品-手饰·左':
                case '饰品-手饰·双':
                    pureTypes2 = data.handTypes;
                    break;
                case '饰品-手持·右':
                case '饰品-手持·左':
                case '饰品-手持·双':
                    pureTypes2 = data.takeTypes;
                    break;
                case '饰品-腰饰':
                    pureTypes2 = data.waistTypes;
                    break;
                case '饰品-特殊·面饰':
                    pureTypes2 = data.maskTypes;
                    break;
                case '饰品-特殊·胸饰':
                    pureTypes2 = data.chestTypes;
                    break;
                case '饰品-特殊·纹身':
                    pureTypes2 = data.tattooTypes;
                    break;
                case '饰品-特殊·翅膀':
                    pureTypes2 = data.wingsTypes;
                    break;
                case '饰品-特殊·尾巴':
                    pureTypes2 = data.tailTypes;
                    break;   
                case "饰品-特殊·前景":
                case "饰品-特殊·后景":
                case "饰品-特殊·顶饰":
                case "饰品-特殊·地面":
                    pureTypes2 = data.specialTypes;
                    break;   
            }
            typesOption = `<h4 class="post-title tag-title">版型·${category}</h3>`
            pureTypes2.forEach((type)=>{
                let element = `<button element="button" class="btn type" id="${type}">${type}</button>`;
                typesOption += element;
            })
            typesOption = `<div class="btn-group tag ${category}">${typesOption}</div>`
            $("#types").append(typesOption);
        }
        else{
            $(`.btn-group.${category}`).remove();
        }
    },
    // 搜索主函数
    getTagSearch: function(){
        let self = this;
        var styleInput=[],substyleInput=[],categoryInput=[],typeInput=[],elementInput=[],colorInput=[],gestureInput=[],selectList=[];
        var input = document.getElementById("nameSearch");
        var inputText = input.value;
        $(".ImageGrid").html("");

        // 获取选择按钮的id
        $("#styles .active").each(function(index,element){
            styleInput.push(element.id);
        })
        $("#substyles .active").each(function(index,element){
            substyleInput.push(element.id);
        })
        $("#categories .active").each(function(index,element){
            categoryInput.push(element.id);
        })
        $("#types .active").each(function(index,element){
            typeInput.push(element.id);
        })
        $("#elements .active").each(function(index,element){
            elementInput.push(element.id);
        })
        $("#colors .active").each(function(index,element){
            colorInput.push(element.id);
        })
        $("#gestures .active").each(function(index,element){
            gestureInput.push(element.id);
        })
        // 构建文本查询对象
        if (inputText){
            const inputs=inputText.split(' ');
            const queries = new Array(inputs.length);
            inputs.forEach((input,index)=>{
                queries[index]= new AV.Query('wardrobe1');
                queries[index].contains('name',input);
            })
            const query = AV.Query.and(...queries);
            selectList.push(query);
        };
        // 构建筛选查询对象
        if ((styleInput.length!=0)&&(styleInput.length!=data.styles.length)){
            const query = new AV.Query('wardrobe1');
            query.containedIn('style',styleInput);
            selectList.push(query);
        };
        let pureSubstyles=data.substyles.filter((item)=>{return isNaN(item.charAt(0))});
        if ((substyleInput.length!=0)&&(substyleInput.length!=pureSubstyles.length)){
            const query = new AV.Query('wardrobe1');
            query.containedIn('style',substyleInput);
            selectList.push(query);
        };
        let pureCategories=data.categories.filter((item)=>{return isNaN(item.charAt(0))});
        if ((categoryInput.length!=0)&&(categoryInput.length!=pureCategories.length)){
            let queries = [];
            categoryInput.forEach((item,index)=>{
            queries[index]=new AV.Query('wardrobe1');
            queries[index].equalTo('category',item);
            })
            const query = AV.Query.or(...queries)
            selectList.push(query);
        };
        let typeLength = data.headTypes.length+data.hairTypes.length+data.dressTypes.length+data.coatTypes.length+data.upperTypes.length+data.pantsTypes.length+data.socksTypes.length+data.legTypes.length+data.shoesTypes.length+data.makeupTypes.length+data.headTypes.length+data.earTypes.length+data.neckTypes.length+data.handTypes.length+data.takeTypes.length+data.waistTypes.length+data.skinTypes.length+data.maskTypes.length+data.chestTypes.length+data.tattooTypes.length+data.wingsTypes.length+data.tailTypes.length+data.specialTypes.length+data.spiritTypes.length;
        if ((typeInput.length!=0)&&(typeInput.length!=typeLength)){
            typeInput=$.unique(typeInput.sort())
            const query = new AV.Query('wardrobe1');
            query.containsAll('type',typeInput);
            selectList.push(query);
        };
        let pureElements=data.elements.filter((item)=>{return isNaN(item.charAt(0))});
        if ((elementInput.length!=0)&&(elementInput.length!=pureElements.length)){
            const query = new AV.Query('wardrobe1');
            query.containsAll('element',elementInput);
            selectList.push(query);
        };
        
        if ((colorInput.length!=0)&&(colorInput.length!=data.colors.length)){
            const query = new AV.Query('wardrobe1');
            query.containsAll('color',colorInput);
            selectList.push(query);
        };
        
        if ((gestureInput.length!=0)&&(gestureInput.length!=data.gestures.length)){
            let realGestures = [];
            for (i=0;i<gestureInput.length;i++){
                realGestures.push(gestureInput[i]=='是'?true:false)
            }
            let queries = [];
            realGestures.forEach((item,index)=>{
                queries[index]=new AV.Query('wardrobe1');
                queries[index].equalTo('gesture',item);
            })
            const query = AV.Query.or(...queries)
            selectList.push(query);
        };
        if (selectList.length != 0){
            const query = AV.Query.and(...selectList);
            query.descending('item');
            query.limit(50);
            query.count().then((count) => {
                $('.resultCount').text(`共${count}条搜索结果。`);
                });
            query.find().then(function (items) {
            let li ='';
            items.forEach(function (item){
                let element = self.constructHtml(item.attributes.name);
                li += element;
            });
            $(".ImageGrid").append(li);
            });
        }
        else{
            $('.resultCount').text(`请选择至少一个标签。`);
        }
    },
    // 套装查询
    getSuitSearch: function(){
        let self = this;
        let input = document.getElementById("suitSearch");
        let inputText = input.value;
        let type = 'suit';
        if (inputText){
            $(".ImageGrid").html("");
            let inputs=inputText.split(' ');
            let queries = new Array(inputs.length);
            inputs.forEach((input,index)=>{
                queries[index]= new AV.Query('wardrobe1');
                queries[index].contains(type,input);
            })
            const query = AV.Query.and(...queries);
            query.limit(50);
            query.count().then((count) => {
                $('.resultCount').text(`共${count}条搜索结果。`);
                });
            query.find().then(function (items) {
                let li ='';
                let content = '';
                items.forEach(function (item){
                let element = self.constructHtml(item.attributes.name);
                li += element;
                });
                $(".ImageGrid").append(li);
                });
        }
    },
    // 同时查询名称和备注
    getFullSearch: function(){
        let self = this;
        let input = document.getElementById("fullSearch");
        let inputText = input.value;
        if (inputText){
            $(".ImageGrid").html("");
            let inputs=inputText.split(' ');
            let nameQueries = new Array(inputs.length);
            let remarkQueries = new Array(inputs.length);
            inputs.forEach((input,index)=>{
                nameQueries[index]= new AV.Query('wardrobe1');
                nameQueries[index].contains('name',input);
                remarkQueries[index]= new AV.Query('wardrobe1');
                remarkQueries[index].contains('remark',input);
            })
            const nameQuery = AV.Query.and(...nameQueries);
            const remarkQuery = AV.Query.and(...remarkQueries);
            const query = AV.Query.or(nameQuery,remarkQuery);
            query.limit(50);
            query.count().then((count) => {
                $('.resultCount').text(`共${count}条搜索结果。`);
                });
            query.find().then(function (items) {
                let li ='';
                let content = '';
                items.forEach(function (item){
                let element = self.constructHtml(item.attributes.name);
                li += element;
                });
                $(".ImageGrid").append(li);
                });
            
        }
    },
    // 获取随机单品
    getRandom: function(){
        let self = this;
        $(".ImageGrid").html("");
        $('.resultCount').text('');
        var r = Math.round(Math.random()*(data.numberOfAll-1));
        var query = new AV.Query('wardrobe1');
        query.equalTo('item',r);
        query.find().then((item)=>{
            let li = self.constructHtml(item[0].attributes.name);
            $(".ImageGrid").append(li);
        })      
    },
    // 构建图片元素
    constructHtml(name){
        const htmlEle = `<div class="card lozad" style="width:120px">
            <div class="ImageInCard" style="height:100px">
            <a data-fancybox="gallery" href="https://wiki.biligame.com/qjnn/Special:Redirect/file/大·${name}.png" title="${name}">
                <img class="lazyload" style="height:80px;width:80px" src="https://wiki.biligame.com/qjnn/Special:Redirect/file/${name}.png">
            </a>
            </div>
            <a class="widgetpage" href="https://wiki.biligame.com/qjnn/${name}">${name}</a>
        </div>`;
        return htmlEle;
    },
};

AV.init({
    appId: APP_ID,
    appKey: APP_KEY
});

// 生成标签
search.init();

// 实时切换按钮状态
$(function() {
    $('.tag').on('click','.btn',function() {
        $(this).toggleClass('active');
        if($(this).hasClass('category')){
            let category = $(this).attr('id');
            let state = ($(this).hasClass("active"))?true:false;
            search.changeTypes(category,state);
        }      
    });
    $('#饰品').click(function() {
        $('.饰品,h5.tag-title').toggle(200);
    });
    // 图片懒加载
    // lazyload();
    
});
