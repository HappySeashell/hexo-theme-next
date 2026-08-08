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
    "elements":["3功能","男装","运动","晚礼服","泳装","宗教","婚服","舞台","制服","医务","女仆","冬装","居家","战斗","3特色","洛丽塔","洋装","精灵风","旗袍","蒸汽朋克","原宿","节日","圣诞","魔法","哥特","宫廷","复古","学院","骑士","机能风","拜占庭","非人类","人鱼","鬼怪","3物品","动物","植物","扇子","乐器","灯","武器","翅膀","食物","玩偶","伞","篮","包","手杖","镜子","文具","化妆","面具","眼镜","纹身","家具","自然","3特姿","躺姿","坐姿"],
    "colors":["粉","红","橙","黄","绿","青","蓝","紫","棕","白","灰","黑","彩","透明"],
    "gestures":["是","否"]
};
var realCategories = ["发型","连衣裙","外套","上装","下装","鞋子","皮肤","妆容","萤光之灵","袜套","袜子","头饰","耳饰","颈饰","手饰","手持","腰饰","面饰","胸饰","纹身","翅膀","尾巴","特殊"];
var pureTypes = $.unique((data.headTypes.concat(data.hairTypes,data.dressTypes,data.coatTypes,data.upperTypes,data.pantsTypes,data.socksTypes,data.legTypes,data.shoesTypes,data.makeupTypes,data.headTypes,data.earTypes,data.neckTypes,data.handTypes,data.takeTypes,data.waistTypes,data.skinTypes,data.maskTypes,data.chestTypes,data.tattooTypes,data.wingsTypes,data.tailTypes,data.specialTypes,data.spiritTypes)).sort());
// 信息输入模块
const submitInfo = {
    init: function(){
        let self = this;
        $(".showInfo").html("");
        query=new AV.Query('wardrobe1');
        query.sizeEqualTo('color', 0);
        // query.equalTo('category','发型');
        query.descending('item');
        query.limit(12);
        query.count().then((count) => {
            $('.showCount').text(`共${count}个待录入部件。`);
            });
        query.find().then(function (items) {
            let li ='';
            items.forEach(function (item){
                let element = self.constructHtml(item.attributes.name,item.id);
                li += element;
            });
            $(".showInfo").append(li);
        });
        let categoriesOption='';
        let pureCategories2 = ['默认'].concat(realCategories);
        pureCategories2.forEach((item)=>{
            let element = `<option class="category input">${item}</option>`;
            categoriesOption += element;
        })
        $("#categoriesInput").append(categoriesOption);

        let typesOption='';
        let pureTypes2 =pureTypes;
        pureTypes2.forEach((item)=>{
            let element = `<input type="checkbox" class="type input" value=${item}> ${item} </input>`;
            typesOption += element;
        })
        $("#typesInput").append(typesOption);
        let stylesOption='';
        data.styles.forEach((item)=>{
            let element = `<input type="checkbox" class="style input" value=${item}> ${item} </input>`;
            stylesOption += element;
        })
        stylesOption +=`<br>`;
        let pureSubstyles=data.substyles.filter((item)=>{return isNaN(item.charAt(0))});
        pureSubstyles.forEach((item)=>{
            let element = `<input type="checkbox" class="style input" value=${item}> ${item} </input>`;
            stylesOption += element;
        })
        $("#stylesInput").append(stylesOption);
        
        let elementsOption='';
        let pureElements=data.elements.filter((item)=>{return isNaN(item.charAt(0))});
        pureElements.forEach((item)=>{
            let element = `<input type="checkbox" class="element input" value=${item}> ${item} </input>`;
            elementsOption += element;
        })
        $("#elementsInput").append(elementsOption);

        let colorsOption='';
        data.colors.forEach((item)=>{
            let element = `<input type="checkbox" class="color input" value=${item}> ${item} </input>`;
            colorsOption += element;
        })
        $("#colorsInput").append(colorsOption);
    },
    check: function(){
        let self = this;
        var typeInput=[],styleInput=[],elementInput=[],colorInput=[];
        var idInput = $("#idInput").val();
        var remarkInput = $("#remarkInput").val();
        $(".type.input").each(function(index,item){
            if(item.checked==true){
                typeInput.push(item.value);
            }
        })
        $(".style.input").each(function(index,item){
            if(item.checked==true){
                styleInput.push(item.value);
            }
        })
        $(".element.input").each(function(index,item){
            if(item.checked==true){
                elementInput.push(item.value);
            }
        })
        $(".color.input").each(function(index,item){
            if(item.checked==true){
                colorInput.push(item.value);
            }
        })
        var options = [idInput,typeInput,styleInput,elementInput,colorInput,remarkInput]
        console.log(options)
        self.submit(...options);
    },
    submit: function(idInput,typeInput,styleInput,elementInput,colorInput,remarkInput){
        if(idInput){
           const item = AV.Object.createWithoutData('wardrobe1',idInput);
           if(typeInput.length!=0){
            item.set('type',typeInput);
           }
           if(styleInput.length!=0){
            item.set('style',styleInput);  
           }  
           if(elementInput.length!=0){
            item.set('element',elementInput);
           }
           if(colorInput.length!=0){
            item.set('color',colorInput);
           }
           if(remarkInput!=''){
            item.set('remark',remarkInput);
           }
           item.save().then((item1)=>{
            $(".submitResult").html(`已更新风格为${item1.get('style')}，版型为${item1.get('type')}，元素为${item1.get('element')}，颜色为${item1.get('color')}，备注为${item1.get('remark')}`)
           },(error)=>{
            $(".submitResult").html('您没有写入权限。');
           });

        }
        else{
            $(".submitResult").html('未指定ID。')
        }
        
    },
    changeItems: function(){
        let self = this;
        $(".showInfo").html("");
        query=new AV.Query('wardrobe1');
        query.sizeEqualTo('color', 0);
        query.limit(12);
        query.count().then((count) => {
            $('.showCount').text(`共${count}个待录入部件。`);
            });
        query.find().then(function (items) {
            let li ='';
            items.forEach(function (item){
                let element = self.constructHtml(item.attributes.name,item.id);
                li += element;
            });
            $(".showInfo").append(li);
        });
    },
    changeTypes: function(){
        let typesOption ='<legend>版型</legend>';
        let pureTypes2 =[];
        switch($("#categoriesInput").val()){
            case '默认':
                pureTypes2 = pureTypes;
                break;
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
            case '皮肤':
                pureTypes2 = data.skinTypes;
                break;
            case '妆容':
                pureTypes2 = data.makeupTypes;
                break;
            case '萤光之灵':
                pureTypes2 = data.spiritTypes;
                break;
            case '袜套':
                pureTypes2 = data.legTypes;
                break;
            case '袜子':
                pureTypes2 = data.socksTypes;
                break;    
            case '头饰':
                pureTypes2 = data.headTypes;
                break;
            case '耳饰':
                pureTypes2 = data.earTypes;
                break;
            case '颈饰':
                pureTypes2 = data.neckTypes;
                break;
            case '手饰':
                pureTypes2 = data.handTypes;
                break;
            case '手持':
                pureTypes2 = data.takeTypes;
                break;
            case '腰饰':
                pureTypes2 = data.waistTypes;
                break;
            case '面饰':
                pureTypes2 = data.maskTypes;
                break;
            case '胸饰':
                pureTypes2 = data.chestTypes;
                break;
            case '纹身':
                pureTypes2 = data.tattooTypes;
                break;
            case '翅膀':
                pureTypes2 = data.wingsTypes;
                break;
            case '尾巴':
                pureTypes2 = data.tailTypes;
                break;   
            case '特殊':
                pureTypes2 = data.specialTypes;
                break;   
        }
        pureTypes2.forEach((item)=>{
            let element = `<input type="checkbox" class="type input" value=${item}> ${item} </input>`;
            typesOption += element;
        })
        $("#typesInput").html(typesOption);
    },
    constructHtml(name,id){
        const htmlEle = `<div class="card lozad" style="width:120px">
            <div class="ImageInCard" style="height:100px">
            <a data-fancybox="gallery" href="https://wiki.biligame.com/qjnn/Special:Redirect/file/大·${name}.png" title="${name}">
                <img class="lazyload" style="height:80px;width:80px" src="https://wiki.biligame.com/qjnn/Special:Redirect/file/${name}.png">
            </a>
            </div>
            <a class="widgetpage" href="https://wiki.biligame.com/qjnn/${name}">${name}</a>
            <button class="copy btn" id="${id}" data-clipboard-text="${id}">复制</button>
        </div>`;
        return htmlEle;
    },
};

// 登录
function AVLogIn(){
    let userName=$('#userIDInput').val();
    let password=$('#userPasswordInput').val();
    //测试用户登录 
    AV.User.logIn(userName, password).then((user) => {
        // 登录成功
        $('.logIn').toggle(200);
    }, (error) => {
        // 登录失败（可能是密码错误）
        $('#showLogIn').html('用户名或密码错误。')
    });
}

AV.init({
    appId: APP_ID,
    appKey: APP_KEY
});

// 生成表单
submitInfo.init();

// 实时切换按钮状态
$(function() {
    $('#categoriesInput').change(function(){
        submitInfo.changeTypes();
    })
});

// 点击复制
var clipboard = new ClipboardJS('.copy.btn');
clipboard.on('success', function(e) {
    document.getElementById(e.text).innerHTML=" √ ";
    e.clearSelection();
});