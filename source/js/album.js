var imgDataPaths = [
  'https://raw.githubusercontent.com/HappySeashell/photos/main/photos.json',
  'https://cdn.jsdelivr.net/gh/HappySeashell/photos@main/photos.json'
]; //图片名称高宽信息json文件路径（GitHub Raw 优先，jsDelivr 回退）
var imgPath = 'https://cdn.jsdelivr.net/gh/HappySeashell/photos@main/'; //图片访问路径
var imgMaxNum = 10; //图片显示数量

var windowWidth
  = window.innerWidth
  || document.documentElement.clientWidth
  || document.body.clientWidth;
var imageWidth = windowWidth < 768 ? 130 : 230; //图片显示宽度

const photo = {
  page  : 1,
  offset: imgMaxNum,
  init() {
    var that = this;
    this.loadManifest(0, function(data) {
      that.render(that.page, data);
      that.eventListen(data);
    });
  },
  loadManifest(index, callback) {
    $.getJSON(imgDataPaths[index])
      .done(callback)
      .fail(() => {
        const nextIndex = index + 1;
        if (nextIndex < imgDataPaths.length) {
          this.loadManifest(nextIndex, callback);
          return;
        }
        $('#imageTab').html('<p class="album-load-error">相册清单加载失败，请稍后重试。</p>');
        console.warn('Failed to load album manifest from all configured sources.');
      });
  },
  parseItem(item) {
    const separator = item.indexOf(' ');
    if (separator < 1) throw new Error(`Invalid album item: ${item}`);
    const imageSize = item.slice(0, separator).split('.');
    const imgNameWithPattern = item.slice(separator + 1);
    return {
      imageX : imageSize[0],
      imageY : imageSize[1],
      imgNameWithPattern,
      imgName: imgNameWithPattern.replace(/\.[^.]+$/, '')
    };
  },
  constructHtml(options) {
    const {
      imageWidth,
      imageX,
      imageY,
      name,
      imgPath,
      imgName,
      imgNameWithPattern
    } = options;
    const imageUrl = `${imgPath}${encodeURIComponent(name)}/${encodeURIComponent(imgNameWithPattern)}`;
    const htmlEle = `<div class="card lozad" style="width:${imageWidth}px">
                  <div class="ImageInCard" style="height:${
  (imageWidth * imageY) / imageX
}px">
                    <a data-fancybox="gallery" href="${imageUrl}"
                          data-caption="${imgName}" title="${imgName}">
                            <img  class="lazyload" data-src="${imageUrl}"
                            src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
                            onload="lzld(this)"
                            lazyload="auto">
                        </a>
                  </div>
                </div>`;
    return htmlEle;
  },
  render(page, data = []) {
    this.data = data;
    var begin = (page - 1) * this.offset;
    var end = page * this.offset;
    if (!data.length) return;
    var imgNameWithPattern,
        imgName,
        imageX,
        imageY;
    var li = '';

    let liHtml = '';
    let contentHtml = '';
    data.forEach((item, index) => {
      const activeClass = index === 0 ? 'active' : '';
      liHtml += `<li class="nav-item" role="presentation">
          <a class="nav-link photo-tab ${activeClass}" id="home-tab" photo-uuid="${item.name}" data-toggle="tab" href="#${item.name}"  role="tab" aria-controls="${item.name}" aria-selected="true">${item.name}</a>
        </li>`;
    });
    const [initData = {}] = data;
    const { children = [], name } = initData;
    children.slice(begin, end).forEach(item => {
      ({ imgNameWithPattern, imgName, imageX, imageY } = this.parseItem(item));
      const imgOptions = {
        imageWidth,
        imageX,
        imageY,
        name,
        imgName,
        imgPath,
        imgNameWithPattern
      };
      li += this.constructHtml(imgOptions);
    });
    contentHtml += ` <div class="tab-pane fade show active"  role="tabpanel" aria-labelledby="home-tab">${li}</div>`;

    const ulHtml = `<ul class="nav nav-tabs" id="myTab" role="tablist">${liHtml}</ul>`;
    const tabContent = `<div class="tab-content" id="myTabContent">${contentHtml}</div>`;

    $('#imageTab').append(ulHtml);
    $('.ImageGrid').append(tabContent);
    this.minigrid();
  },
  eventListen(data) {
    const self = this;
    var imgNameWithPattern,
        imgName,
        imageX,
        imageY,
        srollH;
    var page = self.page;
    var pagenew = page;
    var begin = (page - 1) * self.offset;
    var end = page * self.offset;
    var beginnew = begin;
    var endnew = end;
    var domH = 0; //滚动高度
    var sheight = $(window).height(); //浏览器可视高度
    $('a[data-toggle="tab"]').on('shown.bs.tab', function(e) {
      $('.ImageGrid').empty();
      const selectId = $(e.target).attr('photo-uuid');
      const selectedData = data.find(data => data.name === selectId) || {};
      const { children, name } = selectedData;
      let li = '';
      children.slice(begin, end).forEach(item => {
        ({ imgNameWithPattern, imgName, imageX, imageY } = self.parseItem(item));
        const imgOptions = {
          imageWidth,
          imageX,
          imageY,
          name,
          imgName,
          imgPath,
          imgNameWithPattern
        };
        li += self.constructHtml(imgOptions);
      });
      $('.ImageGrid').append(li);
      self.minigrid();
    });
    $(window).scroll(function() {
      srollH = $(window).scrollTop(); //滚动条高度
      domH = $(document).height(); //获取文档高度
      if (sheight + srollH + 50 > domH) {
        pagenew++;
        beginnew = (pagenew - 1) * self.offset;
        endnew = pagenew * self.offset;
        const shownId = $('a[class="nav-link photo-tab active"]').attr('photo-uuid');
        const shownData = data.find(data => data.name === shownId) || {};
        const { children, name } = shownData;
        let li = '';
        children.slice(beginnew, endnew).forEach(item => {
          ({ imgNameWithPattern, imgName, imageX, imageY } = self.parseItem(item));
          const imgOptions = {
            imageWidth,
            imageX,
            imageY,
            name,
            imgName,
            imgPath,
            imgNameWithPattern
          };
          li += self.constructHtml(imgOptions);
        });
        $('.ImageGrid').append(li);
        self.minigrid();
        $('a[data-toggle="tab"]').on('shown.bs.tab', function() {
          pagenew = page;
          beginnew = begin;
          endnew = end;
        });
      }
    });
  },
  minigrid() {
    var grid = new window.Minigrid({
      container: '.ImageGrid',
      item     : '.card',
      gutter   : 12
    });
    grid.mount();
    $(window).resize(function() {
      grid.mount();
    });
  }
};
photo.init();
