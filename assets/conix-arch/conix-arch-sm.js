(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [];



lib.updateListCache = function (cacheList) {		
	for(var i = 0; i < cacheList.length; i++) {		
		if(cacheList[i].cacheCanvas)		
			cacheList[i].updateCache();		
	}		
};		

lib.addElementsToCache = function (textInst, cacheList) {		
	var cur = textInst;		
	while(cur != null && cur != exportRoot) {		
		if(cacheList.indexOf(cur) != -1)		
			break;		
		cur = cur.parent;		
	}		
	if(cur != exportRoot) {		
		var cur2 = textInst;		
		var index = cacheList.indexOf(cur);		
		while(cur2 != null && cur2 != cur) {		
			cacheList.splice(index, 0, cur2);		
			cur2 = cur2.parent;		
			index++;		
		}		
	}		
	else {		
		cur = textInst;		
		while(cur != null && cur != exportRoot) {		
			cacheList.push(cur);		
			cur = cur.parent;		
		}		
	}		
};		

lib.gfontAvailable = function(family, totalGoogleCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], gFontsUpdateCacheList);		

	loadedGoogleCount++;		
	if(loadedGoogleCount == totalGoogleCount) {		
		lib.updateListCache(gFontsUpdateCacheList);		
	}		
};		

lib.tfontAvailable = function(family, totalTypekitCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], tFontsUpdateCacheList);		

	loadedTypekitCount++;		
	if(loadedTypekitCount == totalTypekitCount) {		
		lib.updateListCache(tFontsUpdateCacheList);		
	}		
};
// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.virtuallongbus = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3B861").s().p("AhoggIAAg/IDRCAIAAA/g");
	this.shape.setTransform(10.5,12.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EA913D").s().p("AgWgRIAtgbIAAA+IgtAcg");
	this.shape_1.setTransform(23.4,17.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F8CD8B").s().p("Ah/gyIAtgbIDSCAIguAbg");
	this.shape_2.setTransform(12.8,7.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,25.7,22);


(lib.vball = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#F8CD8B").p("AgKAPQAIgSAQgI");
	this.shape.setTransform(2.6,2.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3B861").s().p("AgkAlQgPgPAAgWQAAgVAPgPQAQgQAUAAQAWAAAPAQQAQAPAAAVQAAAWgQAPQgPAQgWgBQgUABgQgQg");
	this.shape_1.setTransform(5.7,5.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EA913D").s().p("AgsAtQgTgSAAgbQAAgZATgTQATgSAZgBQAaABATASQATATAAAZQAAAagTATQgTASgaAAQgZAAgTgSg");
	this.shape_2.setTransform(6.4,6.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,12.8,12.7);


(lib.Symbol33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("Egl0BDrMAAAiHVMBLpAAAMAAACHVg");
	this.shape.setTransform(242.1,433.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol33, new cjs.Rectangle(0,0,484.1,866.2), null);


(lib.Symbol31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FEFDF4").s().p("AxDGEQgigjAAgxQAAgyAigjQAlgkAxAAQAyAAAiAkQAlAjgBAyQABAxglAjQgiAkgyAAQgxAAglgkgAIXhkQgagaAAgkQAAglAagaQAagaAkAAQAlAAAaAaQAaAaAAAlQAAAkgaAaQgaAaglAAQgkAAgagagAPPi4QgagaAAgkQAAglAagaQAagaAlAAQAkAAAaAaQAQAQAGAUQAEANAAAOQAAANgEANQgGAUgQAQQgaAagkAAQglAAgagagAsskCQgjgcAAgoQAAgoAjgdQAlgcAyAAQAyAAAkAcQAkAdgBAoQABAogkAcQgkAcgyAAQgyAAglgcg");
	this.shape.setTransform(112.6,42.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol31, new cjs.Rectangle(0,0,225.2,84.8), null);


(lib.Symbol30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("Ai4JTQgGgCgCgFQgDgGACgGIAGgVQACgGAGgDQAFgDAGACQAGACADAFQADAGgCAGIgHAVQgCAGgFADQgEACgDAAIgFgBgAigIEQgFgCgEgFQgCgFABgGIARg5QACgGAGgDQAFgDAGACQAGACADAFQADAFgCAGIgRA5QgCAGgFADQgEACgDAAIgFgBgAh9GSQgFgCgEgFQgCgFABgGIASg5QABgGAGgDQAFgDAGACQAGACADAFQADAFgCAGIgRA5QgCAGgFADQgEACgDAAIgFgBgAhbEgQgGgCgCgFQgDgGACgGIASg4QABgGAGgDQAFgDAGACQAGACADAFQADAGgCAGIgSA4QgCAGgFADQgEACgDAAIgFgBgAg4CuQgGgCgCgFQgDgGACgGIASg5QABgFAGgDQAFgDAGACQAGACADAFQADAGgCAFIgSA5QgCAGgFADQgEACgDAAIgFgBgAgVA8QgGgCgCgFQgDgGACgFIARg5QACgFAFgDQAGgDAFACQAGACADAFQACAGgBAFIgRA5QgCAFgFADQgEACgDAAIgFgBgAAOg1QgGgCgDgFQgDgGACgGIASg4QACgGAFgDQAGgDAGACQAGACADAFQACAGgBAGIgSA5QgCAFgGADQgDACgEAAIgEgBgAAyinQgGgCgDgFQgDgGACgGIASg4QACgGAFgDQAGgDAGACQAGACADAFQACAGgBAFIgSA5QgCAGgGADQgDACgEAAIgEgBgABWkZQgGgCgDgFQgDgGACgFIASg6QACgFAFgDQAGgDAGACQAGACADAFQACAGgBAFIgSA6QgCAFgGADQgDACgEAAIgEgBgAB6mLQgGgCgDgFQgDgGACgGIASg4QACgGAFgDQAGgDAGACQAGACADAFQACAGgBAGIgSA4QgCAGgGADQgDACgEAAIgEgBgACen9QgGgCgDgFQgDgGACgGIASg5QACgFAFgDQAGgDAGACQAGACADAFQACAGgBAFIgSA5QgCAGgGADQgDACgEAAIgEgBg");
	this.shape.setTransform(18,58.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol30, new cjs.Rectangle(-1.5,-1.5,39.1,119.2), null);


(lib.Symbol29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#2F9ACD").ss(3,1,1).p("AD9AoIn5hP");
	this.shape.setTransform(25.3,4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol29, new cjs.Rectangle(-1.5,-1.5,53.6,11), null);


(lib.Symbol28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#2F9ACD").ss(3,1,1).p("AEZhtIoxDb");
	this.shape.setTransform(28.1,11);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol28, new cjs.Rectangle(-1.5,-1.5,59.1,25.1), null);


(lib.Symbol27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AknCpQgGgBgDgGQgDgFACgGQACgGAFgDIA1gcQAGgDAGACQAGACADAFQADAGgCAGQgCAGgFACIg1AcQgEACgDAAIgFgBgAi9BxQgGgCgDgGQgDgFACgGQACgGAFgDIA1gdQAGgDAGACQAGACADAFQADAGgCAGQgCAFgFAEIg1AdQgEABgDAAIgFAAgAhTA4QgGgCgDgGQgDgFACgGQACgGAGgDIA1gcQAFgCAGABQAGABADAGQADAFgCAGQgCAGgGADIg1AdQgDABgDAAIgFAAgAAWAAQgGgCgDgFQgDgGACgGQACgGAGgDIA0gcQAGgCAGABQAGACADAGQADAFgCAGQgCAGgGADIg1AcQgDABgDAAIgFAAgACAg4QgGgCgDgFQgDgGACgGQACgGAFgDIA1gbQAGgDAGACQAGABADAGQADAFgCAGQgCAGgFADIg1AcQgEACgDAAIgFgBgADqhwQgGgCgDgFQgDgGACgGQACgGAFgCIA1gcQAGgDAGACQAGABADAGQADAFgCAGQgCAGgFADIg1AcQgEACgDAAIgFgBg");
	this.shape.setTransform(31,15.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol27, new cjs.Rectangle(0.3,-1.5,61.3,34.1), null);


(lib.Symbol26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#2F9ACD").ss(3,1,1).p("AjWiQIGtEh");
	this.shape.setTransform(21.5,14.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol26, new cjs.Rectangle(-1.5,-1.5,46.1,32.1), null);


(lib.Symbol25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("Ai2JVQgGgCgDgFQgDgGACgGIAHgYQABgGAGgDQAFgDAGACQAGACADAFQADAGgBAGIgHAYQgCAGgGADQgDACgEAAIgEgBgAidIEQgGgCgDgFQgDgGACgGIARg6QABgGAGgDQAFgDAGACQAGACADAFQADAGgBAGIgRA6QgCAGgGADQgDACgEAAIgEgBgAh6GRQgGgCgDgFQgDgGACgGIARg5QACgGAFgDQAFgCAGABQAGACADAGQADAFgBAGIgRA5QgCAGgGADQgDACgEAAIgEgBgAhXEfQgGgCgDgFQgDgGACgGIARg5QACgGAFgDQAFgDAGACQAGACADAFQADAGgBAFIgRA6QgCAGgGADQgDACgEAAIgEgBgAg1CsQgGgBgDgGQgDgFACgGIASg5QACgGAFgDQAGgDAGACQAFACADAFQADAGgCAGIgSA5QgBAGgGACQgDACgEAAIgEgBgAgSA6QgGgBgDgGQgDgFACgGIARg4QACgGAFgDQAEgDAGACQAGACADAFQADAGgBAFIgRA4QgBAGgGADQgDACgEAAIgEgBgAAQg3QgGgBgDgGQgDgFACgGIARg5QACgGAFgDQAFgDAGACQAGACADAFQADAGgBAFIgRA5QgCAGgGADQgDACgEAAIgEgBgAAzipQgGgBgDgGQgDgFACgGIARg5QACgGAFgDQAFgDAGACQAGACADAFQADAGgBAFIgRA5QgCAGgGADQgDACgEAAIgEgBgABVkbQgGgBgDgGQgDgFACgGIASg5QACgGAFgDQAGgDAGACQAFACADAFQADAGgCAGIgSA5QgBAGgGACQgDACgEAAIgEgBgAB5mNQgGgBgDgGQgDgFACgGIASg5QACgGAFgDQAGgDAGACQAFACADAFQADAGgCAGIgSA5QgBAGgGACQgDACgEAAIgEgBgACdn/QgGgBgDgGQgDgFACgGIASg5QACgGAFgDQAGgDAGACQAFACADAFQADAGgCAGIgSA5QgBAGgGACQgDACgEAAIgEgBg");
	this.shape.setTransform(17.9,58.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol25, new cjs.Rectangle(-1.5,-1.5,38.8,119.6), null);


(lib.Symbol24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AlCFGQgGgBgEgEQgFgFABgGQAAgGAEgEIArgpQAFgFAGABQAGAAAEAEQAFAFAAAGQgBAGgEAEIgrApQgFAFgGAAIAAAAgAjsD0QgGgBgEgEQgFgFAAgGQABgGAEgEIArgpQAFgFAGABQAGAAAEAEQAFAFgBAGQAAAGgEAEIgrApQgFAFgGAAIAAAAgAiWChQgGAAgEgEQgFgFABgGQAAgGAEgEIArgpQAFgFAGABQAGAAAEAEQAFAFAAAGQgBAGgEAEIgrApQgFAEgFAAIgBAAgAhABOQgGAAgEgEQgFgFAAgGQABgGAEgEIArgpQAFgFAGAAQAGABAEAEQAFAFgBAGQAAAGgEAEIgrApQgFAEgFAAIgBAAgAAVgDQgGAAgEgEQgFgFABgGQAAgGAEgEIArgpQAFgFAGAAQAGABAEAEQAFAFAAAGQgBAGgEAEIgrApQgFAEgFABIgBgBgABrhVQgGgBgEgEQgFgFAAgGQABgGAEgEIArgpQAFgFAGAAQAGABAEAEQAFAFAAAGQgBAGgEAEIgrApQgFAEgFABIgBAAgADBioQgGgBgEgEQgFgFABgGQAAgGAEgEIArgqQAFgFAGABQAGAAAEAEQAFAFgBAGQAAAGgEAEIgrAqQgEAFgHAAIAAAAgAEXj9QgGAAgEgEQgFgFABgGQAAgGAEgEIArgqQAFgFAGAAQAGABAEAEQAFAFAAAGQgBAGgEAEIgrAqQgEAEgHAAIAAAAg");
	this.shape.setTransform(34.3,31.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol24, new cjs.Rectangle(0.6,-1.5,67.5,65.1), null);


(lib.Symbol23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AlxBzQgGgDgBgGQgCgGADgFQADgFAGgCIA6gQQAGgCAGADQAFAEACAFQABAGgDAGQgDAFgGACIg6AQIgEABQgEAAgDgDgAj9BTQgGgDgBgGQgCgGADgFQADgFAGgCIA6gQQAGgCAGADQAFAEACAFQABAHgDAFQgDAFgGACIg6AQIgEABQgEAAgDgDgAiJAzQgGgDgBgGQgCgGADgFQADgFAGgCIA6gQQAGgCAGADQAFAEACAFQABAGgDAGQgDAFgGACIg6AQIgEABQgEAAgDgDgAgVASQgGgDgBgGQgCgGADgEQADgFAGgCIA5gQQAGgCAGADQAFAEACAFQABAGgDAGQgDAEgGACIg5AQIgEABQgEAAgDgDgABegNQgGgDgBgGQgCgGADgGQADgFAGgCIA6gRQAGgCAFADQAGADACAGQABAGgDAGQgDAFgGACIg6ARIgEABQgEAAgDgCgADSguQgGgDgBgGQgCgGADgGQADgFAGgCIA6gRQAGgCAFADQAGADACAGQABAGgDAGQgDAFgGACIg6ARIgEABQgEAAgDgCgAFGhPQgFgDgCgGQgCgGADgGQADgFAGgCIAegJQAGgCAFADQAGADABAGQACAGgDAFQgDAGgGACIgeAJIgEAAQgEAAgDgBg");
	this.shape.setTransform(36.3,10.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol23, new cjs.Rectangle(-1.5,-1.5,75.6,23.5), null);


(lib.Symbol22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AjRC6QgGgBgEgFQgEgFAAgGQABgGAFgEIAugmQAFgEAGABQAGAAAEAFQAEAFgBAGQAAAGgFAEIguAmQgEAEgGAAIgBAAgAh1BuQgGgBgEgFQgEgFAAgGQABgGAFgEIAugmQAFgEAGABQAGAAAEAFQAEAFgBAGQAAAGgFAEIguAmQgEAEgGAAIgBAAgAgZAiQgGgBgEgFQgEgFAAgGQABgGAFgEIAuglQAFgEAGABQAGAAAEAFQAEAFgBAGQAAAHgFAEIguAlQgEADgFAAIgCAAgABDgpQgGgBgEgFQgEgFAAgGQABgGAFgEIAvgmQAFgEAGABQAGAAAEAFQAEAFgBAGQAAAHgFAEIgvAmQgEADgFAAIgCAAgACgh1QgGgBgEgFQgEgFAAgGQABgGAFgEIAvglQAFgEAGAAQAGABAEAFQAEAFgBAGQAAAGgFAEIgvAmQgEADgFAAIgCAAg");
	this.shape.setTransform(20.9,19.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol22, new cjs.Rectangle(-1.5,0.9,44.7,37.2), null);


(lib.Symbol21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AjBBpQgGgCgDgGQgDgFADgGQACgGAFgDIA2gaQAGgCAGACQAGACACAGQADAFgCAGQgCAGgGACIg2AaQgDACgDAAIgFgBgAhVA1QgGgCgDgFQgDgGADgGQACgGAFgDIA2gZQAGgCAGACQAGABACAFQADAGgCAGQgCAGgGACIg2AaQgDACgDAAIgFgBgAAWABQgGgBgDgFQgDgGADgGQACgGAFgCIA2gaQAGgDAGACQAGACACAFQADAGgCAGQgCAGgGADIg2AZQgDABgDAAIgFgBgACCgyQgGgCgDgGQgDgFADgGQACgGAFgCIA3gaQAFgDAGACQAGACADAGQADAFgCAGQgDAGgFADIg3AaQgDABgDAAIgFgBg");
	this.shape.setTransform(18.9,9.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol21, new cjs.Rectangle(-1.5,-1.1,40.9,21.2), null);


(lib.Symbol20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AjtCSQgGgCgDgFQgDgFABgGQACgGAFgDIA0gdQAGgDAGABQAGACADAFQADAGgCAGQgCAGgFADIg0AdQgEACgDAAIgEgBgAiFBYQgGgCgDgFQgDgFABgGQACgGAGgDIA0gdQAFgDAGABQAGACADAGQADAFgCAGQgCAGgFADIg0AdQgEACgDAAIgEgBgAgdAeQgGgCgDgGQgDgFABgGQACgGAGgDIAygcQAGgDAGACQAGACADAFQADAFgCAGQgCAGgFADIgzAcQgEACgDAAIgEAAgABKgbQgGgCgDgFQgDgGABgGQACgGAFgDIA0geQAGgDAGACQAGABADAGQADAFgCAGQgBAGgGADIg0AeQgDACgEAAIgEAAgACyhWQgGgCgDgFQgDgGACgGQABgGAGgDIA0geQAFgDAGACQAGABADAGQADAFgBAGQgCAGgFADIg0AeQgEACgEAAIgEAAg");
	this.shape.setTransform(23.4,14.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol20, new cjs.Rectangle(-1.5,-0.3,49.9,29.4), null);


(lib.Symbol19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AF4AYIg8gBQgGAAgEgEQgFgFABgGQAAgGAEgEQAFgEAGAAIA8ABQAGAAAEAFQAFADAAAGQgBAGgEAFQgEAEgHAAIAAAAgAEAAWIg8gCQgGAAgEgFQgFgEABgGQAAgGAEgEQAFgEAGAAIA8ACQAGAAAFAFQAEADAAAHQgBAGgEAEQgFAEgFAAIgBAAgACIATIg8gCQgGAAgEgFQgFgEABgGQAAgGAEgEQAFgEAGAAIA8ACQAGAAAFAFQAEAEAAAGQgBAGgEAEQgFAEgFAAIgBAAgAAQAQIg7gCQgGAAgEgFQgFgEABgFQAAgHAEgEQAFgEAGAAIA7ACQAGAAAFAFQAEAEAAAGQgBAGgEAEQgFAEgFAAIgBAAgAhnANIg8gCQgGAAgEgFQgFgEABgFQAAgHAEgEQAFgEAGAAIA8ACQAGAAAFAFQAEAEAAAHQgBAFgEAEQgFAEgFAAIgBAAgAjfAKIg8gCQgGAAgEgFQgFgDABgGQAAgHAEgEQAFgEAGAAIA8ACQAGAAAFAFQAEAEAAAHQgBAFgEAEQgFAEgFAAIgBAAgAlXAHIghgBQgGAAgEgFQgFgDABgGQAAgHAEgEQAFgEAGAAIAhABQAGAAAFAFQAEAEAAAHQgBAGgEADQgFAEgFAAIgBAAg");
	this.shape.setTransform(37.6,0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol19, new cjs.Rectangle(-1.5,-1.5,78.3,4.8), null);


(lib.Symbol18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AFKAPQgGAAgFgEQgEgFAAgGQAAgFAEgFQAFgEAGAAIA8AAQAGAAAEAEQAFAFAAAFQAAAGgFAFQgEAEgGAAgADSAPQgGAAgEgEQgFgFAAgGQAAgFAFgFQAEgEAGAAIA8AAQAGAAAEAEQAFAFAAAFQAAAGgFAFQgEAEgGAAgABaAPQgGAAgEgEQgFgFAAgGQAAgFAFgFQAEgEAGAAIA8AAQAGAAAFAEQAEAFAAAFQAAAGgEAFQgFAEgGAAgAgdAPQgGAAgFgEQgEgFAAgGQAAgFAEgFQAFgEAGAAIA7AAQAGAAAEAEQAFAFAAAFQAAAGgFAFQgEAEgGAAgAiVAPQgGAAgFgEQgEgFAAgGQAAgFAEgFQAFgEAGAAIA8AAQAGAAAEAEQAFAFAAAFQAAAGgFAFQgEAEgGAAgAkNAPQgGAAgEgEQgFgFAAgGQAAgFAFgFQAEgEAGAAIA8AAQAGAAAFAEQAEAFAAAFQAAAGgEAFQgFAEgGAAgAmFAPQgGAAgFgEQgEgFAAgGQAAgFAEgFQAFgEAGAAIA8AAQAGAAAEAEQAFAFAAAFQAAAGgFAFQgEAEgGAAg");
	this.shape.setTransform(39,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol18, new cjs.Rectangle(-1.5,-1.5,81,3), null);


(lib.Symbol17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AlvBdQgGgEgBgGQgBgGADgFQADgFAGgCIA7gNQAGgBAGAEQAFADABAGQACAGgEAFQgDAGgGABIg7ANIgDAAQgFAAgDgCgAj5BDQgGgEgBgGQgBgGADgFQADgFAGgCIA7gNQAGgBAGAEQAFADABAGQACAGgEAFQgDAGgGABIg7ANIgDAAQgFAAgDgCgAiDApQgGgEgBgGQgBgGADgFQADgFAGgCIA7gNQAGAAAGADQAFADABAGQACAGgEAFQgDAGgGABIg7ANIgDAAQgFAAgDgCgAgNAPQgGgEgBgGQgBgFADgFQADgFAGgCIA6gNQAGgBAGAEQAFADABAGQACAGgEAFQgDAFgGABIg6ANIgDAAQgFAAgDgCgABogKQgGgDgBgHQgCgGAEgFQADgFAGgCIA6gNQAGgBAGADQAFAEABAGQACAGgEAFQgDAGgGABIg6ANIgEAAQgEAAgDgCgADcgkQgFgDgCgGQgBgGADgGQADgFAGgBIA6gOQAGgBAFADQAGADABAGQACAGgEAFQgDAGgGABIg6AOIgEAAQgEAAgDgCgAFQg/QgGgDgBgGQgBgGADgFQADgFAGgCIARgEQAGgBAGADQAFADABAGQACAGgEAGQgDAFgGABIgRAEIgEABQgEAAgDgDg");
	this.shape.setTransform(36,8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol17, new cjs.Rectangle(-1.5,-1.5,75.1,19.1), null);


(lib.Symbol16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#777BB2").ss(3,1,1).p("AmpnqINTPV");
	this.shape.setTransform(42.6,49.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol16, new cjs.Rectangle(-1.5,-1.5,88.1,101.1), null);


(lib.Symbol15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B9C8CA").s().p("AOvDhIgNgDQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIANADQAGABADAGQAEAFgCAGQgBAGgFADQgEADgEAAIgEgBgANoDRIg6gOQgGgBgDgGQgDgFABgGQACgGAFgDQAFgDAGABIA6AOQAGACADAFQAEAFgCAGQgBAGgGADQgDADgEAAIgEgBgAL0C2Ig6gNQgGgBgDgFQgEgGACgGQABgGAGgDQAFgEAGACIA6ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgEAAIgEgBgAKACbIg6gNQgGgBgDgFQgEgGACgGQABgGAGgDQAFgEAGACIA6ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgEAAIgEgBgAIMCBIg6gNQgGgBgDgFQgEgGACgGQABgGAGgDQAFgEAGACIA6ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgEAAIgEgBgAGXBnIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAEhBNIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgACrAzIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAA1AZIg6gNQgGgBgDgFQgDgGABgFQABgGAGgDQAFgDAFABIA7ANQAGABADAFQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAhAAAIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEACgFAAIgDAAgAi2gaIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAksg0Ig7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAmihOIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAoYhoIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAqOiCIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAsEicIg7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBgAt6i2Ig7gNQgGgBgDgFQgDgGABgGQABgGAGgDQAFgDAGABIA7ANQAGABADAGQAEAFgCAGQgBAGgFADQgEADgFAAIgDgBg");
	this.shape.setTransform(94.6,21);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol15, new cjs.Rectangle(-1.5,-1.5,192.3,45.1), null);


(lib.Symbol10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F05350").s().p("AgUBVQgKgDgIgEQgHgFgGgIQgEgHgCgLIAiAAQADAKAHAEQAHADAIAAQAHAAAFgCQAGgCADgEQADgFACgFQABgGAAgGIAAgRIAAAAQgDAFgEAEQgEAEgFACQgKAFgKAAQgOAAgLgFQgKgFgGgJQgHgIgDgLQgCgLAAgNQAAgMADgLQAEgLAGgJQAHgIAKgFQAKgFANAAQALAAAJAEQAKAFAGALIAAAAIAAgRIAhAAIAABzQgBAIgCAJQgCAKgGAIQgHAJgNAFQgMAGgVAAQgIAAgKgCgAgLg6QgFADgEAFQgDAFgBAGQgCAHAAAHIABANQABAHADAFQAEAEAFAEQAFADAIAAQAGAAAGgDQAFgDAEgFQAEgDACgGQABgHAAgGQAAgIgBgHQgCgHgDgFQgDgFgGgDQgGgDgHAAQgHAAgFACg");
	this.shape.setTransform(150.1,-13.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F05350").s().p("AAYBAIAAhFIgBgOQgBgFgDgEQgCgEgEgCQgFgCgGAAQgNAAgGAJQgDAEgCAGQgBAHAAAKIAABAIgiAAIAAh7IAgAAIAAARIABAAQAGgLALgFQAJgFALAAQANAAAJAEQAJAEAFAGQAFAHACAJQACAKAAALIAABMg");
	this.shape_1.setTransform(135.9,-16.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F05350").s().p("AgQBWIAAh7IAhAAIAAB7gAgQg5IAAgcIAhAAIAAAcg");
	this.shape_2.setTransform(125.8,-18.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F05350").s().p("AA9BAIAAhGIgBgLQAAgGgCgEQgDgEgEgCQgEgDgHAAQgHAAgFADQgEADgDAEQgCAFgBAFIgBAMIAABEIghAAIAAhFIAAgLIgCgKQgCgEgEgDQgFgDgIAAIgGABQgEABgEADQgDADgDAGQgDAGAAAJIAABHIgiAAIAAh7IAgAAIAAARIABAAQAHgKAJgFQAJgGANAAQALAAAKAFQAJAEAFAMQAFgIAKgGQAJgHANAAQAKAAAJADQAIACAGAFQAGAGADAIQAEAJAAAMIAABSg");
	this.shape_3.setTransform(111.8,-16.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F05350").s().p("AA9BAIAAhGIgBgLQAAgGgCgEQgDgEgEgCQgEgDgHAAQgHAAgFADQgEADgDAEQgCAFgBAFIgBAMIAABEIghAAIAAhFIAAgLIgCgKQgCgEgEgDQgFgDgIAAIgGABQgEABgEADQgDADgDAGQgDAGAAAJIAABHIgiAAIAAh7IAgAAIAAARIABAAQAHgKAJgFQAJgGANAAQALAAAKAFQAJAEAFAMQAFgIAKgGQAJgHANAAQAKAAAJADQAIACAGAFQAGAGADAIQAEAJAAAMIAABSg");
	this.shape_4.setTransform(90.1,-16.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F05350").s().p("AgiA/QgIgCgFgEQgGgFgDgHQgDgHgBgKQAAgKAFgHQADgHAGgEQAGgDAHgCIAQgDIAPgCIAMgCQAGgCADgDQAEgCgBgGQAAgFgCgDQgBgEgDgBQgEgCgDgBIgJAAQgJAAgGAEQgFAEgCAKIghAAQAAgMAFgIQAGgIAIgEQAIgFALgCQAKgCAJAAIATABQAKABAHAEQAJAEAFAHQAEAHAAALIAABAIABAQQABAHADAEIgjAAIgBgGIgCgGQgHAJgMADQgJADgMAAQgJAAgIgCgAARAEIgHACIgIACIgHABIgIACIgGADQgDACgCADQgBADAAAFQAAAFABADQACADADACIAGACIAIABQAKAAAFgEQAGgDADgFQACgEAAgFIABgIIAAgMg");
	this.shape_5.setTransform(72.3,-16.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F05350").s().p("AgnBAIAAh7IAgAAIAAAXIABAAQACgGAEgFQADgFAGgDQAFgEAGgCQAGgCAGAAIAIACIAAAfIgGgBIgGAAQgKAAgGADQgHADgEAGQgCAFgCAHQgCAHAAAIIAAA4g");
	this.shape_6.setTransform(61.5,-16.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F05350").s().p("AgUBVQgJgDgJgEQgHgFgFgIQgGgHgBgLIAjAAQACAKAHAEQAHADAIAAQAHAAAFgCQAFgCAEgEQAEgFABgFQABgGABgGIAAgRIgBAAQgDAFgEAEQgEAEgFACQgKAFgKAAQgOAAgKgFQgLgFgGgJQgHgIgDgLQgCgLAAgNQgBgMAEgLQAEgLAGgJQAHgIAKgFQAKgFANAAQALAAAKAEQAJAFAGALIABAAIAAgRIAfAAIAABzQAAAIgCAJQgCAKgGAIQgHAJgNAFQgMAGgVAAQgIAAgKgCgAgLg6QgFADgEAFQgDAFgBAGQgCAHgBAHIACANQABAHADAFQAEAEAFAEQAFADAIAAQAGAAAGgDQAGgDADgFQADgDADgGQACgHAAgGQgBgIgBgHQgBgHgEgFQgEgFgFgDQgGgDgHAAQgHAAgFACg");
	this.shape_7.setTransform(48.6,-13.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F05350").s().p("AgZA9QgMgFgJgIQgIgJgFgMQgEgMAAgPQAAgOAEgMQAFgMAIgIQAJgJAMgFQALgEAOAAQAKAAAQAEQAMAFAJAJQAIAIAFAMQAEARAAAJQgBATgDAIQgFAMgIAJQgJAIgMAFQgLAEgPAAQgOAAgLgEgAgNgjQgGADgEAGQgDAFgCAIQgBAHAAAGQAAAIABAHQACAHADAGQAEAFAGAEQAFADAIAAQAJAAAGgDQAFgEAEgFQADgGACgHQABgHAAgIQAAgGgBgHQgCgIgDgFQgEgGgFgDQgGgDgJAAQgIAAgFADg");
	this.shape_8.setTransform(34.2,-16.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F05350").s().p("AgnBAIAAh7IAhAAIAAAXIAAAAQACgGAEgFQAEgFAEgDQAGgEAGgCQAGgCAGAAIAIACIAAAfIgGgBIgHAAQgIAAgHADQgGADgEAGQgDAFgCAHQgCAHAAAIIAAA4g");
	this.shape_9.setTransform(23.3,-16.3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F05350").s().p("AhDBWIAAirIBMAAQAQAAALAFQAMAFAHAHQAHAIADAKQADAKAAAKQAAALgDAKQgDAJgHAHQgHAIgMAFQgLAEgQAAIgmAAIAAA+gAgdgEIAdAAIALgBQAGgBAFgDQAEgCADgFQADgGAAgIQAAgIgDgFQgDgFgEgDQgFgCgGgBIgLgBIgdAAg");
	this.shape_10.setTransform(10.5,-18.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F05350").s().p("AgfBSQgKgFgHgKQgHgJgEgMQgDgMAAgNQAAgMADgLQAEgMAHgJQAHgIAKgGIALgEQAGgBAHAAQAKAAAKAEQAKAFAGAJIAAAAIAAg+IAiAAIAACqIggAAIAAgQIgBAAQgGALgJAEQgKAEgLAAQgOAAgLgFgAgMgNQgGADgDAGQgEAEgBAHQgCAHAAAIQAAAHACAHQABAIAEAFQAEAGAFADQAGAEAHAAQAIAAAGgDQAGgEADgFQADgGACgHQABgHAAgIQAAgIgBgHQgCgHgDgEQgEgGgFgDQgGgDgIAAQgHAAgGADg");
	this.shape_11.setTransform(112.8,-46.4);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F05350").s().p("AAYBAIAAhFIgBgOQgBgFgDgEQgCgEgEgCQgFgCgGAAQgNAAgGAJQgDAEgCAGQgBAHAAAKIAABAIgiAAIAAh7IAgAAIAAARIABAAQAGgLALgFQAJgFALAAQANAAAJAEQAJAEAFAGQAFAHACAJQACAKAAALIAABMg");
	this.shape_12.setTransform(98.7,-44.4);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F05350").s().p("AghA/QgJgCgFgEQgGgFgDgHQgEgHABgKQAAgKADgHQAEgHAGgEQAGgDAIgCIAOgDIAQgCIAMgCQAGgCADgDQADgCAAgGQAAgFgBgDQgDgEgDgBQgCgCgFgBIgIAAQgJAAgFAEQgHAEgBAKIgiAAQABgMAGgIQAEgIAJgEQAIgFAKgCQAKgCAKAAIATABQAJABAJAEQAHAEAFAHQAGAHAAALIAABAIABAQQAAAHACAEIgiAAIgCgGIgBgGQgHAJgMADQgKADgLAAQgJAAgHgCgAARAEIgHACIgIACIgHABIgHACIgHADQgDACgBADQgCADAAAFQAAAFACADQABADADACIAHACIAIABQAJAAAGgEQAFgDADgFQACgEABgFIAAgIIAAgMg");
	this.shape_13.setTransform(84.6,-44.2);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F05350").s().p("AgoBTIgLgBIAAgcIAKABIAKABQAHgBADgFQADgEAAgGQAAgEgBgDIgsh0IAkAAIAbBUIABAAIAbhUIAjAAIg0CLQgFAPgIAGQgKAHgSAAg");
	this.shape_14.setTransform(65,-42);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F05350").s().p("AgXA9QgMgFgIgIQgIgJgFgLQgEgMAAgOQAAgNAEgNQAEgMAIgJQAJgJALgFQAGgDAHgBIANgBQALAAALADQAKADAIAFQAIAGAFAJQAFAJABAMIgiAAQgDgVgWAAQgHAAgGADQgFAEgEAGQgDAGgCAHIgBANQAAAHABAGQACAHADAGQADAGAGADQAFAEAHAAQAGAAAFgCIAIgFQAHgHABgLIAhAAQgBAMgFAJQgFAKgIAGQgIAHgKADQgKADgNAAQgMAAgMgEg");
	this.shape_15.setTransform(52,-44.2);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F05350").s().p("AgQBWIAAh7IAhAAIAAB7gAgQg5IAAgcIAhAAIAAAcg");
	this.shape_16.setTransform(41.9,-46.6);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#F05350").s().p("AgQBWIAAirIAhAAIAACrg");
	this.shape_17.setTransform(35.8,-46.6);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F05350").s().p("AgZA9QgMgFgJgIQgIgJgFgMQgEgMAAgPQAAgOAEgMQAFgMAIgIQAJgJAMgFQALgEAOAAQAKAAAQAEQAMAFAJAJQAIAIAFAMQAEARAAAJQgBATgDAIQgFAMgIAJQgJAIgMAFQgLAEgPAAQgOAAgLgEgAgNgjQgGADgEAGQgDAFgCAIQgBAHAAAGQAAAIABAHQACAHADAGQAEAFAGAEQAFADAIAAQAJAAAGgDQAFgEAEgFQADgGACgHQABgHAAgIQAAgGgBgHQgCgIgDgFQgEgGgFgDQgGgDgJAAQgIAAgFADg");
	this.shape_18.setTransform(25.3,-44.2);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#F05350").s().p("AhDBWIAAirIBMAAQAQAAALAFQAMAFAHAHQAHAIADAKQADAKAAAKQAAALgDAKQgDAJgHAHQgHAIgMAFQgLAEgQAAIgmAAIAAA+gAgdgEIAdAAIALgBQAGgBAFgDQAEgCADgFQADgGAAgIQAAgIgDgFQgDgFgEgDQgFgCgGgBIgLgBIgdAAg");
	this.shape_19.setTransform(10.5,-46.6);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#34A4DD").s().p("AgoBTIgLgBIAAgcIAKABIAKABQAHgBADgFQADgEAAgGQAAgEgCgDIgrh0IAkAAIAbBUIABAAIAbhUIAjAAIgzCLQgGAPgIAGQgKAHgSAAg");
	this.shape_20.setTransform(140.7,335.4);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#34A4DD").s().p("AAUBRIgPgBQgGgBgFgDQgGgDgDgGQgDgGAAgJIAAhIIgVAAIAAgXIAVAAIAAglIAhAAIAAAlIAZAAIAAAXIgZAAIAAA8QAAAJADADQADACAIAAIAGAAIAFgBIAAAbIgKABg");
	this.shape_21.setTransform(130.1,331.5);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#34A4DD").s().p("AgQBWIAAh7IAhAAIAAB7gAgQg5IAAgcIAhAAIAAAcg");
	this.shape_22.setTransform(123,330.9);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#34A4DD").s().p("AgSA+Igqh7IAkAAIAZBUIAAAAIAbhUIAhAAIgqB7g");
	this.shape_23.setTransform(113.6,333.3);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#34A4DD").s().p("AgQBWIAAh7IAhAAIAAB7gAgQg5IAAgcIAhAAIAAAcg");
	this.shape_24.setTransform(104.4,330.9);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#34A4DD").s().p("AAUBRIgPgBQgGgBgFgDQgGgDgDgGQgDgGAAgJIAAhIIgVAAIAAgXIAVAAIAAglIAhAAIAAAlIAZAAIAAAXIgZAAIAAA8QAAAJADADQADACAIAAIAGAAIAFgBIAAAbIgKABg");
	this.shape_25.setTransform(97,331.5);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#34A4DD").s().p("AgXA9QgMgFgIgIQgIgJgFgLQgEgMAAgOQAAgNAEgNQAEgMAIgJQAJgJALgFQAGgDAHgBIANgBQALAAALADQAKADAIAFQAIAGAFAJQAFAJABAMIgiAAQgDgVgWAAQgHAAgGADQgFAEgEAGQgDAGgCAHIgBANQAAAHABAGQACAHADAGQADAGAGADQAFAEAHAAQAGAAAFgCIAIgFQAHgHABgLIAhAAQgBAMgFAJQgFAKgIAGQgIAHgKADQgKADgNAAQgMAAgMgEg");
	this.shape_26.setTransform(86.1,333.2);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#34A4DD").s().p("AgYA9QgMgFgIgJQgIgIgEgMQgFgMAAgPQAAgNAFgMQAEgMAJgIQAIgJAMgFQALgFAOAAQAPAAAMAGIALAHQAFAEADAFQAIALADANQAEANgBANIhZAAQABAJACAGQACAGAEADQAHAIAOAAQAKAAAIgFQAHgFACgGIAeAAQgEALgFAIQgGAIgHAFQgPAJgVAAQgOAAgMgEgAgMgkQgFADgEAEQgDAEgBAFIgCAIIA3AAQgDgNgGgHQgDgDgEgCQgFgBgGAAQgIAAgFACg");
	this.shape_27.setTransform(72.2,333.2);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#34A4DD").s().p("AAYBAIAAhFIgBgOQgBgFgDgEQgCgEgEgCQgFgCgGAAQgNAAgGAJQgDAEgCAGQgBAHAAAKIAABAIgiAAIAAh7IAgAAIAAARIABAAQAGgLALgFQAJgFALAAQANAAAJAEQAJAEAFAGQAFAHACAJQACAKAAALIAABMg");
	this.shape_28.setTransform(58.3,333.1);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#34A4DD").s().p("AAYBAIAAhFIgBgOQgBgFgDgEQgCgEgEgCQgFgCgGAAQgNAAgGAJQgDAEgCAGQgBAHAAAKIAABAIgiAAIAAh7IAgAAIAAARIABAAQAGgLALgFQAJgFALAAQANAAAJAEQAJAEAFAGQAFAHACAJQACAKAAALIAABMg");
	this.shape_29.setTransform(44.1,333.1);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#34A4DD").s().p("AgZA9QgMgFgJgIQgIgJgFgMQgEgMAAgPQAAgOAEgMQAFgMAIgIQAJgJAMgFQALgEAOAAQAKAAAQAEQAMAFAJAJQAIAIAFAMQAEARAAAJQgBATgDAIQgFAMgIAJQgJAIgMAFQgLAEgPAAQgOAAgLgEgAgNgjQgGADgEAGQgDAFgCAIQgBAHAAAGQAAAIABAHQACAHADAGQAEAFAGAEQAFADAIAAQAJAAAGgDQAFgEAEgFQADgGACgHQABgHAAgIQAAgGgBgHQgCgIgDgFQgEgGgFgDQgGgDgJAAQgIAAgFADg");
	this.shape_30.setTransform(29.6,333.2);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#34A4DD").s().p("AgeBTQgIgEgGgEIgMgLQgLgMgGgQQgGgQAAgTQAAgSAGgRQADgIAEgHQAEgHAGgHQAFgGAHgEQAGgFAIgEQAQgHASAAQAOAAANAEQANAFAKAHQAKAIAGAMQAHALABAPIgkAAQgBgGgEgGQgDgFgFgEQgFgEgGgDQgHgCgHAAQgMAAgJAFQgIAFgGAIQgFAIgCALQgDALAAAKQAAALADAKQACAKAFAIQAGAIAIAFQAJAFAMAAQAJAAAHgCQAGgDAFgFQAKgLACgRIAlAAQgEAUgEAJQgFANgLAJQgKAJgMAFQgOAFgQAAQgSAAgQgHg");
	this.shape_31.setTransform(13.5,330.9);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#F78F23").s().p("AgUA/QgKgCgIgFQgHgFgGgIQgFgJgBgMIAhAAQAAAFACAEQADAEADADQADACAFACIAJABIAHgBIAIgDQADgBACgEQACgCABgFQgBgIgKgEQgKgDgRgEIgPgEQgHgCgFgDQgGgEgDgGQgEgFAAgIQAAgMAFgIQAFgIAHgEQAIgFAJgBQALgCAJAAQAJAAAKACQAJACAIAEQAHAFAFAHQAFAIABALIggAAQgBgJgGgEQgIgDgIAAIgGAAIgGABIgFAEQgCACAAAEQAAAFADADIAJAEIAMADIAOAEIAOAEQAHACAGAEQAGADADAGQADAGABAIQAAANgGAIQgFAIgHAFQgIAFgKACQgKACgLAAQgKAAgLgCg");
	this.shape_32.setTransform(120.1,674.6);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#F78F23").s().p("AgYA9QgMgFgIgJQgIgIgEgMQgFgMAAgPQAAgNAFgMQAEgMAJgIQAIgJAMgFQALgFAOAAQAPAAAMAGIALAHQAFAEADAFQAIALADANQAEANgBANIhZAAQABAJACAGQACAGAEADQAHAIAOAAQAKAAAIgFQAHgFACgGIAeAAQgEALgFAIQgGAIgHAFQgPAJgVAAQgOAAgMgEgAgMgkQgFADgEAEQgDAEgBAFIgCAIIA3AAQgDgNgGgHQgDgDgEgCQgFgBgGAAQgIAAgFACg");
	this.shape_33.setTransform(106.7,674.6);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#F78F23").s().p("AgXA9QgMgFgIgIQgIgJgFgLQgEgMAAgOQAAgNAEgNQAEgMAIgJQAJgJALgFQAGgDAHgBIANgBQALAAALADQAKADAIAFQAIAGAFAJQAFAJABAMIgiAAQgDgVgWAAQgHAAgGADQgFAEgEAGQgDAGgCAHIgBANQAAAHABAGQACAHADAGQADAGAGADQAFAEAHAAQAGAAAFgCIAIgFQAHgHABgLIAhAAQgBAMgFAJQgFAKgIAGQgIAHgKADQgKADgNAAQgMAAgMgEg");
	this.shape_34.setTransform(93.1,674.6);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#F78F23").s().p("AgnBAIAAh7IAgAAIAAAXIABAAQADgGADgFQADgFAFgDQAGgEAGgCQAGgCAHAAIAHACIAAAfIgGgBIgHAAQgIAAgHADQgGADgFAGQgDAFgBAHQgCAHAAAIIAAA4g");
	this.shape_35.setTransform(82.5,674.4);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#F78F23").s().p("AgiA8QgJgEgFgGQgFgHgCgJQgCgKAAgMIAAhKIAiAAIAABEIABAOQABAGADAEQAEAHANAAQANAAAGgIQAGgJAAgSIAAhAIAiAAIAAB6IggAAIAAgQIgBAAIgHAJQgFAEgFACQgJAEgLABQgOgBgIgDg");
	this.shape_36.setTransform(70.1,674.8);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#F78F23").s().p("AgZA9QgMgFgJgIQgIgJgFgMQgEgMAAgPQAAgOAEgMQAFgMAIgIQAJgJAMgFQALgEAOAAQAKAAAQAEQAMAFAJAJQAIAIAFAMQAEARAAAJQgBATgDAIQgFAMgIAJQgJAIgMAFQgLAEgPAAQgOAAgLgEgAgNgjQgGADgEAGQgDAFgCAIQgBAHAAAGQAAAIABAHQACAHADAGQAEAFAGAEQAFADAIAAQAJAAAGgDQAFgEAEgFQADgGACgHQABgHAAgIQAAgGgBgHQgCgIgDgFQgEgGgFgDQgGgDgJAAQgIAAgFADg");
	this.shape_37.setTransform(55.7,674.6);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#F78F23").s().p("AgUA/QgJgCgJgFQgHgFgGgIQgFgJgBgMIAhAAQAAAFACAEQADAEADADQADACAGACIAIABIAIgBIAHgDQADgBACgEQADgCgBgFQAAgIgKgEQgKgDgRgEIgPgEQgHgCgFgDQgGgEgDgGQgDgFAAgIQgBgMAFgIQAFgIAHgEQAIgFAJgBQALgCAJAAQAKAAAJACQAKACAHAEQAIAFAEAHQAFAIABALIghAAQAAgJgHgEQgGgDgJAAIgGAAIgGABIgEAEQgDACAAAEQAAAFAEADIAJAEIALADIAOAEIAOAEQAIACAFAEQAGADADAGQADAGABAIQAAANgGAIQgEAIgJAFQgIAFgKACQgKACgKAAQgKAAgLgCg");
	this.shape_38.setTransform(42,674.6);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#F78F23").s().p("AgYA9QgMgFgIgJQgIgIgEgMQgFgMAAgPQAAgNAFgMQAEgMAJgIQAIgJAMgFQALgFAOAAQAPAAAMAGIALAHQAFAEADAFQAIALADANQAEANgBANIhZAAQABAJACAGQACAGAEADQAHAIAOAAQAKAAAIgFQAHgFACgGIAeAAQgEALgFAIQgGAIgHAFQgPAJgVAAQgOAAgMgEgAgMgkQgFADgEAEQgDAEgBAFIgCAIIA3AAQgDgNgGgHQgDgDgEgCQgFgBgGAAQgIAAgFACg");
	this.shape_39.setTransform(28.6,674.6);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#F78F23").s().p("AAkBWQgDgIgBgMIgCgVQgCgOgGgGQgGgGgOAAIglAAIAABDIgmAAIAAirIBcAAQALAAAJAEQAKAEAGAGQAHAHADAIQAEAJAAAKQAAAHgCAHQgBAGgDAGQgHALgOAFIAAAAQAHACAEAEQAFAEADAFQADAGABAGIACANIAAAKIABALIACALQABAFADAEgAgjgHIAoAAQANAAAHgGQAGgGAAgNQAAgMgGgGIgIgEQgFgBgHAAIgoAAg");
	this.shape_40.setTransform(13.5,672.2);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#F78F23").s().p("AgfBSQgKgFgHgKQgHgJgEgMQgDgMAAgNQAAgMADgLQAEgMAHgJQAHgIAKgGIALgEQAGgBAHAAQAKAAAKAEQAKAFAGAJIAAAAIAAg+IAiAAIAACqIggAAIAAgQIgBAAQgGALgJAEQgKAEgLAAQgOAAgLgFgAgMgNQgGADgDAGQgEAEgBAHQgCAHAAAIQAAAHACAHQABAIAEAFQAEAGAFADQAGAEAHAAQAIAAAGgDQAGgEADgFQADgGACgHQABgHAAgIQAAgIgBgHQgCgHgDgEQgEgGgFgDQgGgDgIAAQgHAAgGADg");
	this.shape_41.setTransform(116.5,644.3);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#F78F23").s().p("AgYA9QgMgFgIgJQgIgIgEgMQgFgMAAgPQAAgNAFgMQAEgMAJgIQAIgJAMgFQALgFAOAAQAPAAAMAGIALAHQAFAEADAFQAIALADANQAEANgBANIhZAAQABAJACAGQACAGAEADQAHAIAOAAQAKAAAIgFQAHgFACgGIAeAAQgEALgFAIQgGAIgHAFQgPAJgVAAQgOAAgMgEgAgMgkQgFADgEAEQgDAEgBAFIgCAIIA3AAQgDgNgGgHQgDgDgEgCQgFgBgGAAQgIAAgFACg");
	this.shape_42.setTransform(102.5,646.5);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#F78F23").s().p("Ag4A+IAAgZIA/hIIg6AAIAAgaIBnAAIAAAaIhABIIBFAAIAAAZg");
	this.shape_43.setTransform(89.5,646.5);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#F78F23").s().p("AgQBWIAAh7IAhAAIAAB7gAgQg5IAAgcIAhAAIAAAcg");
	this.shape_44.setTransform(80.2,644.1);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#F78F23").s().p("AgQBWIAAirIAhAAIAACrg");
	this.shape_45.setTransform(74,644.1);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#F78F23").s().p("AgiA/QgHgCgGgEQgGgFgDgHQgEgHAAgKQAAgKAFgHQADgHAGgEQAGgDAHgCIAPgDIAQgCIAMgCQAGgCADgDQADgCAAgGQAAgFgCgDQgCgEgCgBQgDgCgFgBIgIAAQgJAAgGAEQgFAEgBAKIgiAAQAAgMAFgIQAGgIAIgEQAIgFAKgCQALgCAJAAIATABQAKABAHAEQAIAEAGAHQAEAHAAALIAABAIABAQQABAHADAEIgjAAIgBgGIgBgGQgJAJgKADQgLADgLAAQgJAAgIgCgAARAEIgHACIgIACIgHABIgHACIgHADQgDACgCADQgCADAAAFQAAAFACADQACADADACIAHACIAHABQAKAAAFgEQAGgDACgFQADgEAAgFIABgIIAAgMg");
	this.shape_46.setTransform(64,646.5);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#F78F23").s().p("AgiA8QgJgEgFgGQgFgHgCgJQgCgJAAgMIAAhMIAiAAIAABFIABAOQABAFADAFQAEAHANAAQANAAAGgIQAGgJAAgSIAAhBIAiAAIAAB7IggAAIAAgRIgBAAIgHAJQgFAEgFADQgJAFgLAAQgOAAgIgEg");
	this.shape_47.setTransform(50.1,646.7);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#F78F23").s().p("AAUBRIgPgBQgGgBgFgDQgGgDgDgGQgDgGAAgJIAAhIIgVAAIAAgXIAVAAIAAglIAhAAIAAAlIAZAAIAAAXIgZAAIAAA8QAAAJADADQADADAIAAIAGAAIAFgBIAAAaIgKABg");
	this.shape_48.setTransform(38.7,644.7);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#F78F23").s().p("AgnBAIAAh7IAgAAIAAAXIABAAQADgGADgFQAEgFAFgDQAFgEAGgCQAGgCAHAAIAHACIAAAfIgGgBIgHAAQgJAAgGADQgHADgEAGQgCAFgCAHQgCAHAAAIIAAA4g");
	this.shape_49.setTransform(30.6,646.3);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#F78F23").s().p("AgQBWIAAh7IAhAAIAAB7gAgQg5IAAgcIAhAAIAAAcg");
	this.shape_50.setTransform(22.2,644.1);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#F78F23").s().p("AgVBWIg3irIAmAAIAmB4IAAAAIAnh4IAmAAIg5Crg");
	this.shape_51.setTransform(12,644.1);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#49B04F").s().p("AgUA/QgKgCgIgFQgHgFgGgIQgFgJgBgMIAhAAQAAAFACAEQADAEADADQADACAFACIAJABIAHgBIAIgDQADgBACgEQACgCABgFQgBgIgKgEQgKgDgRgEIgPgEQgHgCgFgDQgGgEgDgGQgEgFAAgIQAAgMAFgIQAFgIAHgEQAIgFAJgBQALgCAJAAQAJAAAKACQAJACAIAEQAHAFAFAHQAFAIABALIggAAQgBgJgGgEQgIgDgIAAIgGAAIgGABIgFAEQgCACAAAEQAAAFADADIAJAEIAMADIAOAEIAOAEQAHACAGAEQAFADAEAGQADAGABAIQAAANgGAIQgFAIgHAFQgIAFgKACQgKACgLAAQgKAAgLgCg");
	this.shape_52.setTransform(108.8,1039.1);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#49B04F").s().p("AA9BAIAAhGIgBgLQAAgGgCgEQgDgEgEgCQgEgDgHAAQgHAAgFADQgEADgDAEQgCAFgBAFIgBAMIAABEIghAAIAAhFIAAgLIgCgKQgCgEgEgDQgFgDgIAAIgGABQgEABgEADQgDADgDAGQgDAGAAAJIAABHIgiAAIAAh7IAgAAIAAARIABAAQAHgKAJgFQAJgGANAAQALAAAKAFQAJAEAFAMQAFgIAKgGQAJgHANAAQAKAAAJADQAIACAGAFQAGAGADAIQAEAJAAAMIAABSg");
	this.shape_53.setTransform(91.5,1038.9);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#49B04F").s().p("AgnBAIAAh7IAgAAIAAAXIABAAQADgGADgFQADgFAFgDQAGgEAGgCQAGgCAHAAIAHACIAAAfIgGgBIgHAAQgIAAgHADQgGADgFAGQgDAFgBAHQgCAHAAAIIAAA4g");
	this.shape_54.setTransform(76.7,1038.9);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#49B04F").s().p("AgZA9QgMgFgJgIQgIgJgFgMQgEgMAAgPQAAgOAEgMQAFgMAIgIQAJgJAMgFQALgEAOAAQAKAAAQAEQAMAFAJAJQAIAIAFAMQAEARAAAJQgBATgDAIQgFAMgIAJQgJAIgMAFQgLAEgPAAQgOAAgLgEgAgNgjQgGADgEAGQgDAFgCAIQgBAHAAAGQAAAIABAHQACAHADAGQAEAFAGAEQAFADAIAAQAJAAAGgDQAFgEAEgFQADgGACgHQABgHAAgIQAAgGgBgHQgCgIgDgFQgEgGgFgDQgGgDgJAAQgIAAgFADg");
	this.shape_55.setTransform(64,1039.1);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#49B04F").s().p("AgTBWIAAhkIgUAAIAAgXIAUAAIAAgKQAAgIADgHQACgHAGgFQAFgFAGgDQAJgDAKAAIAJABIAJAAIAAAaIgMgBQgIAAgCADQgEAEAAAHIAAAIIAYAAIAAAXIgYAAIAABkg");
	this.shape_56.setTransform(52.8,1036.7);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#49B04F").s().p("AAUBRIgPgBQgGgBgFgDQgGgDgDgGQgDgFAAgKIAAhIIgVAAIAAgXIAVAAIAAglIAhAAIAAAlIAZAAIAAAXIgZAAIAAA8QAAAJADADQADACAIAAIAGAAIAFAAIAAAaIgKABg");
	this.shape_57.setTransform(44.5,1037.3);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#49B04F").s().p("AghA/QgJgCgFgEQgGgFgDgHQgDgHAAgKQAAgKADgHQAEgHAGgEQAGgDAIgCIAPgDIAPgCIAMgCQAGgCADgDQADgCAAgGQAAgFgBgDQgCgEgEgBQgCgCgEgBIgJAAQgJAAgFAEQgHAEgBAKIgiAAQABgMAGgIQAEgIAJgEQAIgFALgCQAKgCAJAAIATABQAJABAJAEQAHAEAFAHQAGAHAAALIAABAIAAAQQABAHACAEIgiAAIgCgGIgBgGQgHAJgMADQgKADgLAAQgJAAgHgCgAARAEIgHACIgIACIgHABIgIACIgGADQgDACgBADQgCADAAAFQAAAFACADQABADADACIAGACIAIABQAKAAAGgEQAFgDADgFQACgEAAgFIABgIIAAgMg");
	this.shape_58.setTransform(33.4,1039.1);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#49B04F").s().p("AgQBWIAAirIAhAAIAACrg");
	this.shape_59.setTransform(23.6,1036.7);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#49B04F").s().p("AhDBWIAAirIBMAAQAQAAALAFQAMAFAHAHQAHAIADAKQADAKAAAKQAAALgDAKQgDAJgHAHQgHAIgMAFQgLAEgQAAIgmAAIAAA+gAgdgEIAdAAIALgBQAGgBAFgDQAEgCADgFQADgGAAgIQAAgIgDgFQgDgFgEgDQgFgCgGgBIgLgBIgdAAg");
	this.shape_60.setTransform(12.9,1036.7);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#49B04F").s().p("AguBaIBCizIAbAAIhCCzg");
	this.shape_61.setTransform(104.2,1008.6);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#49B04F").s().p("AgQBWIAAirIAhAAIAACrg");
	this.shape_62.setTransform(96.7,1008.6);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#49B04F").s().p("AgiA/QgHgCgGgEQgGgFgDgHQgDgHAAgKQAAgKADgHQAEgHAGgEQAGgDAIgCIAOgDIAQgCIAMgCQAGgCADgDQADgCAAgGQAAgFgBgDQgDgEgDgBQgCgCgFgBIgIAAQgJAAgFAEQgHAEAAAKIgjAAQABgMAGgIQAEgIAJgEQAIgFAKgCQAKgCAKAAIATABQAKABAIAEQAIAEAEAHQAFAHABALIAABAIABAQQAAAHACAEIgiAAIgCgGIAAgGQgIAJgLADQgKADgMAAQgJAAgIgCgAARAEIgHACIgIACIgHABIgHACIgHADQgDACgBADQgDADAAAFQAAAFADADQABADADACIAHACIAIABQAJAAAFgEQAGgDACgFQADgEABgFIAAgIIAAgMg");
	this.shape_63.setTransform(86.7,1011);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#49B04F").s().p("AgXA9QgMgFgIgIQgIgJgFgLQgEgMAAgOQAAgNAEgNQAEgMAIgJQAJgJALgFQAGgDAHgBIANgBQALAAALADQAKADAIAFQAIAGAFAJQAFAJABAMIgiAAQgDgVgWAAQgHAAgGADQgFAEgEAGQgDAGgCAHIgBANQAAAHABAGQACAHADAGQADAGAGADQAFAEAHAAQAGAAAFgCIAIgFQAHgHABgLIAhAAQgBAMgFAJQgFAKgIAGQgIAHgKADQgKADgNAAQgMAAgMgEg");
	this.shape_64.setTransform(73.1,1011);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#49B04F").s().p("AgQBWIAAh7IAhAAIAAB7gAgQg5IAAgcIAhAAIAAAcg");
	this.shape_65.setTransform(63.1,1008.6);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#49B04F").s().p("AgUA/QgKgCgIgFQgHgFgGgIQgFgJgBgMIAhAAQAAAFACAEQADAEADADQADACAGACIAIABIAHgBIAIgDQADgBACgEQADgCgBgFQAAgIgKgEQgKgDgRgEIgPgEQgHgCgFgDQgGgEgDgGQgDgFgBgIQAAgMAFgIQAFgIAHgEQAIgFAJgBQALgCAJAAQAJAAAKACQAJACAIAEQAIAFAEAHQAFAIABALIggAAQgBgJgHgEQgGgDgJAAIgGAAIgGABIgFAEQgCACAAAEQAAAFAEADIAJAEIALADIAOAEIAOAEQAIACAFAEQAFADAEAGQADAGABAIQAAANgGAIQgFAIgHAFQgIAFgKACQgLACgKAAQgKAAgLgCg");
	this.shape_66.setTransform(53.6,1011);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#49B04F").s().p("AgpBTIgKgBIAAgcIAKABIAKABQAGgBAEgFQADgEAAgGQAAgEgBgDIgrh0IAkAAIAbBUIAAAAIAbhUIAkAAIg1CLQgFAPgIAGQgLAHgRAAg");
	this.shape_67.setTransform(40.9,1013.2);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#49B04F").s().p("AAYBWIAAhGIgBgOQgBgEgDgEQgCgEgEgCQgFgCgGAAQgNAAgGAJQgDAEgCAFQgBAHAAAKIAABBIgiAAIAAirIAiAAIAABBIABAAQAGgLAKgFQAJgFAKAAQANAAAJAEQAJAEAFAGQAFAHACAJQACAKAAAKIAABNg");
	this.shape_68.setTransform(27.6,1008.6);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#49B04F").s().p("AhDBWIAAirIBMAAQAQAAALAFQAMAFAHAHQAHAIADAKQADAKAAAKQAAALgDAKQgDAJgHAHQgHAIgMAFQgLAEgQAAIgmAAIAAA+gAgdgEIAdAAIALgBQAGgBAFgDQAEgCADgFQADgGAAgIQAAgIgDgFQgDgFgEgDQgFgCgGgBIgLgBIgdAAg");
	this.shape_69.setTransform(12.9,1008.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol10, new cjs.Rectangle(0,-63.4,159.9,1115.9), null);


(lib.Symbol9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#8E9DA7").s().p("AAVb3IAAgUIB4AAIAAh4IAUAAIAACMgAB6beIgqgqQgDgDAAgEQAAgEADgDQADgDAEAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAAmaKIgpgqQgDgDAAgEQAAgEADgDQADgDADAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAgtY2IgqgqQgDgDAAgEQAAgEADgDQADgDAEAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAiBXiIglglQgDgDAAgEIAAgIQAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAAEIAiAiQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAimV5QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimUBQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimSJQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimQRQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimOZQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimMhQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimKpQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimIxQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimG5QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimFBQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimDJQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimBRQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimgmQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimieQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimkWQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimmOQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimoGQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimp+QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimr2QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimtuQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimvmQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimxeQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimzWQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAim1OQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAiM2+QgDgDAAgEQAAgEADgDIApgrQAEgDAEAAQAEAAADADQADADAAAEQAAAEgDADIgqArQgDADgEAAIgBAAQgDAAgDgDgAg44TQgDgDAAgEQAAgEADgDIAqgqQADgDAEAAQAEAAADADQACADAAAEQAAAEgCADIgqAqQgDADgEAAQgEAAgDgDgAAi5kQgEAAgEgDQgCgDAAgEQAAgEADgDIAqgrQADgCAEAAQAEAAAEADQACADAAAEQAAAEgDADIgqArQgDACgEAAIAAAAgACW5lIAAhvIgZAZQgDADgEAAQgEAAgDgDQgDgDAAgEQAAgEADgDIAZgZIhqAAIAAgUICMAAIAACRg");
	this.shape.setTransform(61.7,927.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#8E9DA7").s().p("AAVb3IAAgUIB4AAIAAh4IAUAAIAACMgAB6beIgqgqQgDgDAAgEQAAgEADgDQADgDAEAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAAmaKIgpgqQgDgDAAgEQAAgEADgDQADgDADAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAgtY2IgqgqQgDgDAAgEQAAgEADgDQADgDAEAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAiBXiIglglQgDgDAAgEIAAgIQAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAAEIAiAiQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAimV5QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimUBQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimSJQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimQRQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimOZQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimMhQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimKpQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimIxQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimG5QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimFBQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimDJQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimBRQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimgmQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimieQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimkWQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimmOQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimoGQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimp+QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimr2QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimtuQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimvmQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimxeQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimzWQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAim1OQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAiM2+QgDgDAAgEQAAgEACgDIArgrQADgDAEAAQAEAAADADQADADAAAEQAAAEgDADIgqArQgDADgEAAIgBAAQgDAAgDgDgAg44TQgDgDAAgEQAAgEADgDIAqgqQADgDAEAAQAEAAADADQACADAAAEQAAAEgCADIgqAqQgDADgEAAQgEAAgDgDgAAi5kQgEAAgDgDQgDgDAAgEQAAgEADgDIAqgrQADgCAEAAQAEAAADADQADADAAAEQAAAEgDADIgqArQgDACgEAAIAAAAgACW5lIAAhvIgZAZQgDADgEAAQgEAAgDgDQgDgDAAgEQAAgEADgDIAZgZIhqAAIAAgUICMAAIAACRg");
	this.shape_1.setTransform(63.2,178.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#8E9DA7").s().p("AAVb3IAAgUIB4AAIAAh4IAUAAIAACMgAB6beIgqgqQgDgDAAgEQAAgEADgDQADgDAEAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAAmaKIgpgqQgDgDAAgEQAAgEADgDQADgDADAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAgtY2IgqgqQgDgDAAgEQAAgEADgDQADgDAEAAQAEAAADADIAqAqQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAiBXiIglglQgDgDAAgEIAAgIQAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAAEIAiAiQADADAAAEQAAAEgDADQgDADgEAAQgEAAgDgDgAimV5QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimUBQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimSJQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimQRQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimOZQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimMhQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimKpQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimIxQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimG5QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimFBQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimDJQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimBRQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimgmQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimieQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimkWQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimmOQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimoGQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimp+QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimr2QgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimtuQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimvmQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimxeQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAimzWQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAim1OQgDgDAAgEIAAg8QAAgEADgDQADgDAEAAQAEAAADADQADADAAAEIAAA8QAAAEgDADQgDADgEAAQgEAAgDgDgAiM2+QgDgDAAgEQAAgEACgDIArgrQADgDAEAAQAEAAADADQADADAAAEQAAAEgDADIgqArQgDADgEAAIgBAAQgDAAgDgDgAg44TQgDgDAAgEQAAgEADgDIAqgqQADgDAEAAQAEAAADADQACADAAAEQAAAEgCADIgqAqQgDADgEAAQgEAAgDgDgAAi5kQgEAAgDgDQgDgDAAgEQAAgEADgDIAqgqQADgDAEAAQAEAAADADQADADAAAEQAAAEgDADIgqAqQgDADgEAAIAAAAgACW5lIAAhvIgZAZQgDADgEAAQgEAAgDgDQgDgDAAgEQAAgEADgDIAZgZIhqAAIAAgUICMAAIAACRg");
	this.shape_2.setTransform(62.7,555);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#8D9CA6").s().p("AAWAZQAGABAEgDQAEgDACgDQADgDABgFIABgJIgBgIIgCgHIgFgGQgDgBgFAAQgIgBgDALQgEAKgEARIgEAPQgCAHgDAGQgEAFgGADQgFAEgJAAQgMAAgHgFQgIgEgFgIQgEgIgCgJQgCgKAAgLQAAgJACgJQACgKAFgHQAEgIAIgFQAIgEALgCIAAAhQgKABgDAHQgEAGAAAJIABAGIABAGIAEAFQACACAEAAQAEAAADgEQADgDACgGIADgLIAEgPIAEgOQACgHAEgGQADgFAGgEQAGgDAJAAQAMAAAIAFQAJAFAFAIQAFAIACAKQACALAAAKQAAAKgCALQgCAKgGAIQgFAIgIAFQgIAFgNABg");
	this.shape_3.setTransform(22.1,813.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#8D9CA6").s().p("AgmARIAAghIB8AAIAAAhgAhVARIAAghIAcAAIAAAhg");
	this.shape_4.setTransform(19.8,823.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#8D9CA6").s().p("AAWAaQAGgBAEgCQAEgCACgEQADgEABgEIABgJIgBgIIgCgHIgFgFQgDgCgFAAQgIAAgDAKQgEAKgEASIgEAOQgCAHgDAGQgEAGgGADQgFADgJAAQgMAAgHgEQgIgGgFgHQgEgIgCgKQgCgJAAgLQAAgJACgJQACgKAFgHQAEgIAIgEQAIgGALgBIAAAhQgKABgDAHQgEAHAAAHIABAHIABAGIAEAFQACABAEAAQAEAAADgDQADgDACgGIADgLIAEgPIAEgOQACgHAEgGQADgFAGgEQAGgDAJAAQAMAAAIAFQAJAFAFAIQAFAIACALQACAKAAAKQAAAKgCAKQgCALgGAIQgFAIgIAFQgIAGgNAAg");
	this.shape_5.setTransform(22.1,832.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#8D9CA6").s().p("AgZA6QgMgFgJgIQgIgJgGgMQgFgLAAgOQAAgQAGgMIAIgKQAEgFAFgEQAKgIAOgDQANgDAOABIAABZQAIAAAGgDQAGgCAEgEQAHgHAAgOQAAgKgFgIQgFgHgGgCIAAgeQALADAIAGQAIAGAFAHQAKAPAAAVQAAAOgFAMQgFAMgIAIQgJAIgMAFQgMAEgPAAQgNAAgMgEgAgggSQgDADgCAEQgCAFAAAGQAAAIADAFQADAFAEAEQAEADAFABIAIACIAAg3QgNACgHAHg");
	this.shape_6.setTransform(22.1,846);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#8D9CA6").s().p("AhVA7IAAgjIBBAAIAAAAQgLgHgFgKQgFgJAAgKQAAgOAEgJQADgIAHgFQAHgGAJgCQAKgCAKAAIBNAAIAAAjIhGAAIgOABQgFABgEADQgDACgCAEQgCAFAAAGQAAANAIAGQAEADAGACQAHABAKAAIBBAAIAAAjg");
	this.shape_7.setTransform(19.8,860);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#8D9CA6").s().p("AgrAoIAAgUIgmAAIAAgiIAmAAIAAgZIAXAAIAAAZIA9AAQAIAAADgDQADgDAAgIIAAgGIgBgFIAbAAIABAJIAAALIgBAPQgBAGgDAGQgDAFgGADQgGADgKABIhIAAIAAAUg");
	this.shape_8.setTransform(20.3,871.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#8D9CA6").s().p("Ag8A7IAAghIASAAIAAgBQgLgGgFgLQgFgJAAgLQAAgOAEgJQADgIAHgFQAHgGAJgCQAKgCALAAIBMAAIAAAjIhFAAIgOABQgGABgEADQgDACgCAEQgCAFAAAGQAAANAIAGQAEADAHACQAHABAKAAIBAAAIAAAjg");
	this.shape_9.setTransform(22,882.8);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#8D9CA6").s().p("AhTAbIBUgbIAAAAIhUgcIAAgjICLA0QAPAGAHAJQAGAJAAATIAAAKIgBAKIgcAAIAAgJIABgKQAAgIgFgDQgFgDgFAAIgIABIh0Asg");
	this.shape_10.setTransform(24.4,896.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#8D9CA6").s().p("AAdBIIAAgkQAJAAAGgDQAGgEAEgFQADgFADgHQABgHAAgHIAAgKQgBgGgDgFQgCgFgEgEQgFgDgHAAQgGAAgFAEQgEAFgDAHIgFARIgFARIgGATQgEAJgEAHQgFAIgJAEQgIAFgMAAQgGAAgHgCIgKgEQgKgGgHgJQgGgJgDgMQgDgLAAgMQAAgNACgMQADgMAHgKQAIgKAKgFQAFgDAHgCQAGgBAHAAIAAAlQgHAAgFADQgGADgCAEQgDAFgCAGIgBAMIABAJQABAFADADIAFAGQAEADAGAAQAFAAADgCQADgCADgGIAFgPIAHgaIAEgNQACgJAGgIQAEgJAJgGQAKgGAOAAQAMAAAKAFQALAEAHAJQAHAJAFAOQADATAAAMQAAANgDAOQgEANgHAKIgJAKIgLAHQgKAGgPAAIgCgBg");
	this.shape_11.setTransform(19.8,910.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#8D9CA6").s().p("AhZgTIAAgbICzBCIAAAbg");
	this.shape_12.setTransform(19.8,929.1);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#8D9CA6").s().p("AgwA6QgLgDgJgHQgIgHgGgKQgFgKAAgNQAAgLAFgKQAEgJALgGIAAgBIgQAAIAAggIB0AAQAHAAAKACQAKACAIAGQAIAIAGAMQAGANAAAUQAAAKgCAJQgDAKgFAIQgEAHgIAFQgIAGgKAAIAAgiQAJgCAEgHQAEgHAAgIQAAgIgCgFQgCgFgFgEQgEgDgGgBQgFgCgHAAIgQAAIAAABQAFACADAEQAEAFACAEQAFALAAALQAAAOgFAJQgFALgIAGQgJAHgKADQgMADgNAAQgMAAgLgEgAglgbQgHABgFADQgGAEgDAFQgDAGAAAIQAAAHADAFQADAFAFAEQAFAEAGABQAHABAHABIANgCQAHgBAFgEQAEgDAEgFQADgGAAgHQAAgHgDgFQgDgGgEgEQgEgDgGgCIgNgCQgIAAgHACg");
	this.shape_13.setTransform(24.3,947.9);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#8D9CA6").s().p("Ag8A7IAAghIASAAIAAgBQgLgGgFgLQgFgJAAgLQAAgOAEgJQADgIAHgFQAHgGAJgCQAKgCALAAIBMAAIAAAjIhFAAIgOABQgGABgEADQgDACgCAEQgCAFAAAGQAAANAIAGQAEADAHACQAHABAKAAIBAAAIAAAjg");
	this.shape_14.setTransform(22,962.1);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#8D9CA6").s().p("AgmARIAAghIB8AAIAAAhgAhVARIAAghIAcAAIAAAhg");
	this.shape_15.setTransform(19.8,972.3);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#8D9CA6").s().p("AhSBAIAAghIAQAAIAAAAQgKgHgFgJQgEgKAAgLQAAgOAFgLQAGgLAJgHQAJgHANgDQAMgEANAAQANAAAKAEQAMADAJAHQAJAHAFAKIAEALIABANQAAALgEAKQgFAKgJAGIAAAAIA7AAIAAAjgAgigbQgHACgGAEQgFADgEAGQgDAGAAAHQAAAIADAGQAEAGAFADQAGAEAHABQAHACAIAAQAIAAAHgCQAGgCAGgDQAFgEADgFQAEgGAAgIQAAgIgEgGQgDgFgFgEQgGgDgGgCQgHgBgIAAIgPABg");
	this.shape_16.setTransform(24.2,982.5);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#8D9CA6").s().p("AhSBAIAAghIAQAAIAAAAQgKgHgFgJQgEgKAAgLQAAgOAFgLQAGgLAJgHQAJgHANgDQAMgEANAAQANAAAKAEQAMADAJAHQAJAHAFAKIAEALIABANQAAALgEAKQgFAKgJAGIAAAAIA7AAIAAAjgAgigbQgHACgGAEQgFADgEAGQgDAGAAAHQAAAIADAGQAEAGAFADQAGAEAHABQAHACAIAAQAIAAAHgCQAGgCAGgDQAFgEADgFQAEgGAAgIQAAgIgEgGQgDgFgFgEQgGgDgGgCQgHgBgIAAQgHAAgIABg");
	this.shape_17.setTransform(24.2,997.3);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#8D9CA6").s().p("AALA5QgHgDgEgGQgDgGgCgIIgDgPIgCgQIgCgMQgCgGgDgDQgCgDgGAAQgFAAgEACQgDABgCADQgCADAAAEIgBAIQAAAKAFAGQAEAGAKABIAAAiQgMgBgIgFQgIgFgFgIQgFgJgCgKQgCgKAAgKIACgTQABgJAEgIQAEgIAHgGQAGgFAMAAIBAAAIAQgBQAIAAAEgDIAAAjIgGABIgGABQAIAJAEALQADAKAAALQAAAJgCAIQgCAIgFAGQgFAFgHAEQgHADgJAAQgLAAgHgEgAAFgQIABAHIACAIIABAHIACAIIADAGIAFAFQADACAFAAQAFAAADgCQADgCACgDIACgGIABgIQAAgKgDgFQgEgGgEgCQgFgDgFgBIgIAAIgMAAg");
	this.shape_18.setTransform(22.1,1011.9);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#8D9CA6").s().p("AhVBdIAAg1IB1goIAAgBIh1gmIAAg1ICrAAIAAAjIh5AAIAAABIB5AqIAAAcIh4ArIAAAAIB4AAIAAAkg");
	this.shape_19.setTransform(19.8,1029.7);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#8D9CA6").s().p("AAWAZQAGABAEgDQAEgDACgDQADgEABgEIABgJIgBgIIgCgHIgFgGQgDgBgFAAQgIgBgDALQgEAKgEARIgEAPQgCAHgDAGQgEAFgGADQgFAEgJAAQgMAAgHgFQgIgEgFgIQgEgIgCgJQgCgKAAgLQAAgJACgJQACgKAFgHQAEgIAIgFQAIgEALgCIAAAhQgKABgDAHQgEAGAAAJIABAGIABAGIAEAFQACACAEAAQAEAAADgEQADgDACgGIADgLIAEgPIAEgOQACgHAEgGQADgFAGgEQAGgDAJAAQAMAAAIAFQAJAFAFAIQAFAIACAKQACALAAAKQAAAKgCALQgCAKgGAIQgFAIgIAFQgIAFgNABg");
	this.shape_20.setTransform(22.1,461.6);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#8D9CA6").s().p("AhVARIAAghICrAAIAAAhg");
	this.shape_21.setTransform(19.8,471.1);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#8D9CA6").s().p("AgaA8QgMgFgJgIQgIgJgFgLQgFgMAAgPQAAgJAFgRQAFgMAIgIQAJgJAMgEQARgFAJAAQATACAIADQAMAEAJAJQAJAIAEAMQAFAMAAAOQAAAPgFAMQgEALgJAJQgJAIgMAFQgMAFgPAAQgOAAgMgFgAgNgcQgIABgFAEQgGADgDAGQgEAGAAAIQAAAJAEAFQADAGAGAEQAFADAIACQAHABAGAAIAPgBQAHgCAGgDQAFgEAEgGQADgFAAgJQAAgIgDgGQgEgGgFgDQgGgEgHgBIgPgCQgGAAgHACg");
	this.shape_22.setTransform(22.1,481.6);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#8D9CA6").s().p("AgYA5QgMgEgKgIQgIgIgGgMQgCgGgBgHIgCgNQAAgLADgLQADgKAGgIQAGgIAJgFQAJgFAMgBIAAAiQgWADAAAWQAAAHAEAGQAEAFAGAEQAGADAHACIANABIAOgBQAHgCAFgDQAGgDAEgGQADgFAAgHQAAgHgBgEQgCgFgEgDQgHgHgLgCIAAghQAMACAKAFQAJAFAHAIQAGAHAEALQADAKAAAMQAAANgFAMQgFAMgIAIQgJAIgLAFQgMAFgOAAQgNAAgNgFg");
	this.shape_23.setTransform(22.1,495.7);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#8D9CA6").s().p("AgaA8QgMgFgJgIQgIgJgFgLQgFgMAAgPQAAgJAFgRQAFgMAIgIQAJgJAMgEQARgFAJAAQATACAIADQAMAEAJAJQAJAIAEAMQAFAMAAAOQAAAPgFAMQgEALgJAJQgJAIgMAFQgMAFgPAAQgOAAgMgFgAgNgcQgIABgFAEQgGADgDAGQgEAGAAAIQAAAJAEAFQADAGAGAEQAFADAIACQAHABAGAAIAPgBQAHgCAGgDQAFgEAEgGQADgFAAgJQAAgIgDgGQgEgGgFgDQgGgEgHgBIgPgCQgGAAgHACg");
	this.shape_24.setTransform(22.1,510.2);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#8D9CA6").s().p("AgrAoIAAgUIgmAAIAAgiIAmAAIAAgZIAXAAIAAAZIA9AAQAIAAADgDQADgDAAgJIAAgFIgBgFIAbAAIABAJIAAALIgBAPQgBAGgDAFQgDAGgGADQgGAEgKAAIhIAAIAAAUg");
	this.shape_25.setTransform(20.3,521.9);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#8D9CA6").s().p("AgaA8QgMgFgJgIQgIgJgFgLQgFgMAAgPQAAgJAFgRQAFgMAIgIQAJgJAMgEQARgFAJAAQATACAIADQAMAEAJAJQAJAIAEAMQAFAMAAAOQAAAPgFAMQgEALgJAJQgJAIgMAFQgMAFgPAAQgOAAgMgFgAgNgcQgIABgFAEQgGADgDAGQgEAGAAAIQAAAJAEAFQADAGAGAEQAFADAIACQAHABAGAAIAPgBQAHgCAGgDQAFgEAEgGQADgFAAgJQAAgIgDgGQgEgGgFgDQgGgEgHgBIgPgCQgGAAgHACg");
	this.shape_26.setTransform(22.1,533.4);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#8D9CA6").s().p("Ag8AoIAAggIAXAAIAAgBQgFgCgFgEIgJgJQgDgFgCgGQgCgGAAgHIABgHIAgAAIgBAFIAAAHQAAAJADAHQADAGAFAEQAGADAHACQAHACAIAAIA4AAIAAAig");
	this.shape_27.setTransform(22,544.4);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#8D9CA6").s().p("AgaA8QgMgFgJgIQgIgJgFgLQgFgMAAgPQAAgJAFgRQAFgMAIgIQAJgJAMgEQARgFAJAAQATACAIADQAMAEAJAJQAJAIAEAMQAFAMAAAOQAAAPgFAMQgEALgJAJQgJAIgMAFQgMAFgPAAQgOAAgMgFgAgNgcQgIABgFAEQgGADgDAGQgEAGAAAIQAAAJAEAFQADAGAGAEQAFADAIACQAHABAGAAIAPgBQAHgCAGgDQAFgEAEgGQADgFAAgJQAAgIgDgGQgEgGgFgDQgGgEgHgBIgPgCQgGAAgHACg");
	this.shape_28.setTransform(22.1,557.1);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#8D9CA6").s().p("AhVBFIAAhNQAAgRAEgKQAFgMAIgHQAHgHAKgEQAKgDALAAQAKAAAKADQAKAEAHAHQAIAHAFAMQAEAKAAARIAAAnIA+AAIAAAmgAgrgdQgFAEgDAEQgDAEgBAHIgBAMIAAAdIA0AAIAAgdIgBgMQgBgHgDgEQgDgEgFgEQgFgCgIAAQgIAAgFACg");
	this.shape_29.setTransform(19.8,572.1);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#8D9CA6").s().p("AhZgTIAAgbICzBCIAAAbg");
	this.shape_30.setTransform(19.8,591.7);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#8D9CA6").s().p("AAWAZQAGAAAEgCQAEgDACgDQADgEABgEIABgJIgBgHIgCgIIgFgGQgDgBgFAAQgIgBgDALQgEAKgEARIgEAPQgCAHgDAGQgEAFgGADQgFAEgJAAQgMAAgHgFQgIgEgFgIQgEgIgCgJQgCgKAAgKQAAgJACgKQACgJAFgIQAEgIAIgFQAIgEALgCIAAAhQgKABgDAHQgEAGAAAJIABAGIABAGIAEAFQACABAEABQAEAAADgEQADgDACgGIADgLIAEgPIAEgOQACgHAEgGQADgFAGgEQAGgDAJAAQAMAAAIAFQAJAFAFAIQAFAIACAKQACAKAAALQAAAKgCALQgCAKgGAIQgFAIgIAFQgIAFgNABg");
	this.shape_31.setTransform(22.1,609.3);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#8D9CA6").s().p("AhVATIAAglICrAAIAAAlg");
	this.shape_32.setTransform(19.8,619.3);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#8D9CA6").s().p("AhVBFIAAhNQAAgQAEgMQAFgLAIgHQAHgIAKgDQAKgDALAAQAKAAAKADQAKADAHAIQAIAHAFALQAEAMAAAQIAAAnIA+AAIAAAmgAgrgdQgFADgDAFQgDAFgBAGIgBAMIAAAdIA0AAIAAgdIgBgMQgBgGgDgFQgDgFgFgDQgFgCgIAAQgIAAgFACg");
	this.shape_33.setTransform(19.8,630.4);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#8D9CA6").s().p("AhVATIAAgmICrhAIAAAnIgmANIAABAIAmANIAAAmgAgrAAIAAAAIA/AXIAAgsg");
	this.shape_34.setTransform(19.8,647.2);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#8D9CA6").s().p("AAWAaQAGgBAEgCQAEgCACgEQADgDABgFIABgJIgBgHIgCgIIgFgFQgDgDgFAAQgIABgDAJQgEALgEASIgEAOQgCAHgDAGQgEAFgGAEQgFADgJAAQgMAAgHgEQgIgGgFgHQgEgIgCgKQgCgJAAgKQAAgKACgJQACgJAFgIQAEgHAIgFQAIgGALAAIAAAgQgKABgDAGQgEAHAAAIIABAHIABAGIAEAFQACACAEgBQAEAAADgCQADgEACgFIADgMIAEgOIAEgPQACgHAEgFQADgGAGgDQAGgEAJAAQAMAAAIAFQAJAFAFAIQAFAIACALQACAKAAAKQAAAKgCAKQgCALgGAIQgFAIgIAFQgIAGgNAAg");
	this.shape_35.setTransform(22.1,88.6);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#8D9CA6").s().p("Ag8AoIAAggIAXAAIAAgBQgFgCgFgEIgJgJQgDgFgCgGQgCgGAAgHIABgHIAgAAIgBAFIAAAHQAAAJADAHQADAGAFAEQAGADAHACQAHACAIAAIA4AAIAAAig");
	this.shape_36.setTransform(22,99.1);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#8D9CA6").s().p("AgaA8QgMgFgJgIQgIgJgFgLQgFgMAAgPQAAgJAFgRQAFgMAIgIQAJgJAMgEQARgFAJAAQATACAIADQAMAEAJAJQAJAIAEAMQAFAMAAAOQAAAPgFAMQgEALgJAJQgJAIgMAFQgMAFgPAAQgOAAgMgFgAgNgcQgIABgFAEQgGADgDAGQgEAGAAAIQAAAJAEAFQADAGAGAEQAFADAIACQAHABAGAAIAPgBQAHgCAGgDQAFgEAEgGQADgFAAgJQAAgIgDgGQgEgGgFgDQgGgEgHgBIgPgCQgGAAgHACg");
	this.shape_37.setTransform(22.1,111.8);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#8D9CA6").s().p("AgmARIAAghIB8AAIAAAhgAhVARIAAghIAcAAIAAAhg");
	this.shape_38.setTransform(19.8,122.2);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#8D9CA6").s().p("Ag9AaIBUgaIAAAAIhUgbIAAgiIB8ArIAAAlIh8Arg");
	this.shape_39.setTransform(22.2,131.6);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#8D9CA6").s().p("AALA5QgHgDgEgGQgDgGgCgIIgDgPIgCgQIgCgMQgCgGgDgDQgCgDgGAAQgFAAgEACQgDABgCADQgCADAAAEIgBAIQAAAKAFAGQAEAGAKABIAAAiQgMgBgIgFQgIgFgFgIQgFgJgCgKQgCgKAAgKIACgTQABgJAEgIQAEgIAHgGQAGgFAMAAIBAAAIAQgBQAIAAAEgDIAAAjIgGABIgGABQAIAJAEALQADAKAAALQAAAJgCAIQgCAIgFAGQgFAFgHAEQgHADgJAAQgLAAgHgEgAAFgQIABAHIACAIIABAHIACAIIADAGIAFAFQADACAFAAQAFAAADgCQADgCACgDIACgGIABgIQAAgKgDgFQgEgGgEgCQgFgDgFgBIgIAAIgMAAg");
	this.shape_40.setTransform(22.1,144.8);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#8D9CA6").s().p("AhVA7IAAgjIBBAAIAAAAQgLgHgFgKQgFgJAAgKQAAgOAEgJQADgIAHgFQAHgGAJgCQAKgCAKAAIBNAAIAAAjIhGAAIgOABQgFABgEADQgDACgCAEQgCAFAAAGQAAANAIAGQAEADAGACQAHABAKAAIBBAAIAAAjg");
	this.shape_41.setTransform(19.8,158.8);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#8D9CA6").s().p("AgZA6QgMgFgJgIQgIgJgGgMQgFgLAAgOQAAgQAGgMIAIgKQAEgFAFgEQAKgIAOgDQANgDAOABIAABZQAIAAAGgDQAGgCAEgEQAHgHAAgOQAAgKgFgIQgFgHgGgCIAAgeQALADAIAGQAIAGAFAHQAKAPAAAVQAAAOgFAMQgFAMgIAIQgJAIgMAFQgMAEgPAAQgNAAgMgEgAgggSQgDADgCAEQgCAFAAAGQAAAIADAFQADAFAEAEQAEADAFABIAIACIAAg3QgNACgHAHg");
	this.shape_42.setTransform(22.1,172.8);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#8D9CA6").s().p("AhVBIIAAhQQAAgNACgJQACgKAFgIQAFgHAIgEQAIgEAMAAQANAAAJAGQAJAGAFAMQAFgRALgIQAFgEAHgCQAHgCAIAAQANAAAKAGQAJAFAGAIQAGAJADALQADALAAAMIAABSgAAXgfQgFABgDAEQgDAEgBAFQgCAFAAAGIAAAoIAwAAIAAgoIgBgKQgBgFgDgEQgCgEgFgCQgEgDgHAAQgHAAgEADgAgugYQgEACgCADIgDAJIgBAKIAAAiIAoAAIAAglQAAgLgEgGQgFgGgLgBQgGABgEACg");
	this.shape_43.setTransform(19.8,187.8);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#8D9CA6").s().p("AhZgTIAAgcICzBDIAAAcg");
	this.shape_44.setTransform(19.8,207.8);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#8D9CA6").s().p("AAWAaQAGgBAEgCQAEgCACgEQADgDABgFIABgJIgBgHIgCgIIgFgFQgDgDgFAAQgIABgDAJQgEALgEASIgEAOQgCAHgDAGQgEAFgGAEQgFADgJAAQgMAAgHgEQgIgGgFgHQgEgIgCgKQgCgJAAgLQAAgJACgJQACgJAFgIQAEgHAIgFQAIgGALAAIAAAgQgKABgDAGQgEAHAAAIIABAHIABAGIAEAFQACACAEgBQAEAAADgCQADgEACgFIADgMIAEgOIAEgPQACgHAEgFQADgGAGgDQAGgEAJAAQAMAAAIAFQAJAFAFAIQAFAIACALQACAKAAAKQAAAKgCAKQgCALgGAIQgFAIgIAFQgIAGgNAAg");
	this.shape_45.setTransform(22.1,225.4);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#8D9CA6").s().p("AhVARIAAghICrAAIAAAhg");
	this.shape_46.setTransform(19.8,234.9);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#8D9CA6").s().p("AALA5QgHgDgEgGQgDgGgCgIIgDgPIgCgQIgCgMQgCgGgDgDQgCgDgGAAQgFAAgEACQgDABgCADQgCADAAAEIgBAIQAAAKAFAGQAEAGAKABIAAAiQgMgBgIgFQgIgFgFgIQgFgJgCgKQgCgKAAgKIACgTQABgJAEgIQAEgIAHgGQAGgFAMAAIBAAAIAQgBQAIAAAEgDIAAAjIgGABIgGABQAIAJAEALQADAKAAALQAAAJgCAIQgCAIgFAGQgFAFgHAEQgHADgJAAQgLAAgHgEgAAFgQIABAHIACAIIABAHIACAIIADAGIAFAFQADACAFAAQAFAAADgCQADgCACgDIACgGIABgIQAAgKgDgFQgEgGgEgCQgFgDgFgBIgIAAIgMAAg");
	this.shape_47.setTransform(22.1,245);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#8D9CA6").s().p("AgaA8QgMgFgJgIQgIgJgFgLQgFgMAAgPQAAgJAFgRQAFgMAIgIQAJgJAMgEQARgFAJAAQATACAIADQAMAEAJAJQAJAIAEAMQAFAMAAAOQAAAPgFAMQgEALgJAJQgJAIgMAFQgMAFgPAAQgOAAgMgFgAgNgcQgIABgFAEQgGADgDAGQgEAGAAAIQAAAJAEAFQADAGAGAEQAFADAIACQAHABAGAAIAPgBQAHgCAGgDQAFgEAEgGQADgFAAgJQAAgIgDgGQgEgGgFgDQgGgEgHgBIgPgCQgGAAgHACg");
	this.shape_48.setTransform(22.1,259.2);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#8D9CA6").s().p("AgiBKQgIgDgIgEQgHgEgGgFQgGgGgFgHQgFgGgDgIQgIgQABgTQAAgNADgNQAFgMAIgKQAHgKAMgHQALgGAPgCIAAAlQgPADgHAKQgIAJAAAOQABAMAEAJQAFAJAJAFQAIAGALADQALACAKAAQAKAAALgCQALgDAHgGQAJgFAFgJQAEgJAAgMQAAgJgCgIQgCgHgFgFQgJgKgTgCIAAAmIgbAAIAAhIIBdAAIAAAYIgUAEQANAKAFAMQAFANAAAMQABATgIAQQgDAIgFAGQgEAHgHAGQgLAKgRAGQgQAGgTAAQgTAAgQgGg");
	this.shape_49.setTransform(19.8,276);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol9, new cjs.Rectangle(0,-1,81.2,1107.8), null);


(lib.Symbol4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DF5F57").s().p("AAPAZQAAgIgGgGQgGgGgHAAIgVAAIgEAAQgEgCgBgDQgCgDACgEQAGgSASgEIAKgCQAOAAALALQALALAAAOQAAAOgJALQgCACgDAAQgHAAAAgHg");
	this.shape.setTransform(275.5,218.8,2.015,2.015);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DF5F57").s().p("AgUBKIgDgIIgRAAQgHAAgFgFQgFgFAAgHIAAgWIgEgBQgIgDAAgJIABgEIALgYQABgQAHgOQAIgOANgJQAQgLASAAQAZABATARQASARACAZQABAYgPATIgBAEIALAhQACAHgHABQgGACgCgGIgLgkQgBgDABgEIACgFQAOgQgCgTQgBgUgOgNQgPgOgUAAQgNAAgNAIQgXAPAAAcIgBADIgLAXIAHADQAFABAAAFIAAAbQAAAAAAABQAAABABAAQAAABABAAQAAAAABAAIAWAAQAGAAABAFIAEAOQACAGgHACIgCAAQgEAAgCgFg");
	this.shape_1.setTransform(274.1,222.9,2.015,2.015);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#DF5F57").ss(0.6).p("Ah1AAQAAgwAigjQAjgjAwAAQAxAAAjAjQAjAjAAAwQAAAxgjAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_2.setTransform(274.3,222.9,2.015,2.015);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhTBUQgjgjABgxQgBgwAjgjQAjgjAwABQAxgBAjAjQAiAjABAwQgBAxgiAjQgjAigxABQgwgBgjgig");
	this.shape_3.setTransform(274.3,222.9,2.015,2.015);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#DF5F57").s().p("AgtBRQgGgBgFgEQgEgEAAgHIAAhLQAAgHAEgFQAFgEAGAAIAIAAIAAgPQAAgQALgMQALgLAPABQAQgBALALQALAMAAAQIAAAPIAIAAQAGAAAFAEQAEAFAAAHIAABLQAAAHgEAEQgFAEgGABgAgKAQQgEAFAAAGQAAAGAEAEQAFAFAFAAQAGAAAFgFQAEgEAAgGQAAgGgEgFQgFgEgGgBQgFABgFAEgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgKgHgHQgHgHgKAAQgJAAgHAHg");
	this.shape_4.setTransform(50.1,221.4,2.015,2.015);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#DF5F57").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_5.setTransform(50.1,222.7,2.015,2.015);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_6.setTransform(50.1,222.7,2.015,2.015);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgWAXQgLgJABgOQgBgNALgKQAJgJANAAQAOAAAJAJQALAKgBANQABANgLAKQgJAKgOAAQgNAAgJgKgAgGgGQgDADAAADQAAAEADADQADACADAAQAEAAADgCQADgDAAgEQAAgDgDgDQgDgDgEAAQgDAAgDADg");
	this.shape_7.setTransform(290,69.6,2.015,2.015);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgWAXQgKgJAAgOQAAgNAKgKQAJgJANAAQAOAAAKAJQAJAKAAANQAAAOgJAJQgKAKgOAAQgNAAgJgKgAgGgGQgDADAAADQAAAEADADQADADADAAQAEAAADgDQADgDAAgEQAAgDgDgDQgDgDgEAAQgDAAgDADg");
	this.shape_8.setTransform(273.7,52.7,2.015,2.015);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AhnBBQgKgJAAgOQAAgOAKgKQAKgJANAAQAGAAAGACIAnglQgEgIAAgHQABgOAJgJQAKgKANAAQAKAAAJAGQAIAGAEAKIATAAQADgKAJgGQAIgGAKAAQAOAAAKAKQAKAJAAAOQAAAOgKAKQgKAKgOAAQgKAAgIgGQgJgGgDgKIgTAAQgDAKgJAGQgIAGgLAAQgGAAgGgDIgmAlQADAGABAJQAAAOgKAJQgKAKgOAAQgNAAgKgKgAhXAjQgDADABAEQgBAEADADQAEADADAAQAEAAAEgDQACgDAAgEQAAgEgCgDQgEgDgEAAQgDAAgEADgABJgvQgCADAAAEQAAAEACADQADADAEAAQAFAAADgDQACgDAAgEQAAgEgCgDQgDgDgFAAQgEAAgDADgAgGgvQgDADAAAEQAAAEADADQADADADAAQAEAAADgDQADgDAAgEQAAgEgDgDQgDgDgEAAQgDAAgDADg");
	this.shape_9.setTransform(273.8,44.3,2.015,2.015);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgWAXQgKgKAAgNQAAgMAKgLQAJgKANABQAOgBAKAKQAJAKAAANQAAAOgJAJQgKAKgOAAQgNAAgJgKgAgGgGQgDADAAADQAAAEADADQADAEADAAQAEAAADgEQADgDAAgDQAAgEgDgCQgDgDgEAAQgDAAgDACg");
	this.shape_10.setTransform(257.5,35.9,2.015,2.015);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgSBFQgJgGgDgKIgSAAQgFAKgIAGQgIAGgLAAQgNAAgKgKQgKgJAAgOQAAgOAKgKQAKgJANAAQALAAAIAGQAIAGAFAJIASAAQADgJAJgGQAJgGAJAAQALAAAIAGIAkgjQgIgIAAgNQAAgOAKgJQAKgKANAAQAOAAAKAKQAKAJAAAOQAAAOgJAKQgKAKgOgBIgFAAIgrArIAAAHQAAANgJAKQgKAKgOAAQgJAAgJgGgAgGAjQgDADAAAEQAAAEADADQADADADAAQAEAAADgDQADgDAAgEQAAgEgDgDQgDgDgEAAQgDAAgDADgAhXAjQgDADABAEQgBAEADADQAEADADAAQAEAAAEgDQACgDAAgEQAAgEgCgDQgEgDgEAAQgDAAgEADgABJgwQgCADAAAEQAAAEACADQADADAEAAQAFAAADgDQACgDAAgEQAAgEgCgDQgDgDgFAAQgEAAgDADg");
	this.shape_11.setTransform(273.8,61.1,2.015,2.015);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("ABRBiQgGAAABgFIAAi5QAAAAAAgBQAAAAAAgBQAAAAABgBQAAAAABAAQAAgBAAAAQABAAAAgBQABAAAAAAQABAAAAAAIBNAAQAGAAAAAFIAAC5QAAAFgGAAgABvA1QgEAEAAAFQAAAFAEAEQADADAFABQAGgBADgDQAEgEgBgFQAAgFgDgEQgEgDgFgBQgFABgDADgABVgFIBFAAIAAgQIhFAAgABVgiIBFAAIAAgQIhFAAgABVg/IBFAAIAAgQIhFAAgAhmBiQgIAAAAgHQAAgHAIAAIAbAAIAAgZIhTAAQgFAAAAgEIAAiUQAAgEAFAAIDKAAQAFAAAAAEIAACUQAAAEgFAAIhTAAIAAAZIAcAAQAHAAAAAHQAAAHgHAAgAiaAyIDBAAIAAiKIjBAAg");
	this.shape_12.setTransform(271.6,160.1,2.015,2.015);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgRCHQgHgGgCgKIhuAAQgEgBAAgEQAAgFAEABIBuAAQABgJAHgHQAGgFAIgCIAAgTIhxAAQgFABAAgFIAAg3QAAgEAFgBIBxAAIAAgIIhxAAQgFAAAAgEIAAg2QAAgFAFAAIBxAAIAAgKIhxAAQgFAAAAgEIAAg3QAAgEAFAAIDrAAQAFAAAAAEIAAA3QAAAEgFAAIhyAAIAAAKIByAAQAFAAAAAFIAAA2QAAAEgFAAIhyAAIAAAIIByAAQAFABAAAEIAAA3QAAAFgFgBIhyAAIAAATQAJACAGAFQAGAHACAJIBtAAQAFgBAAAFQAAAEgFABIhtAAQgCAJgHAHQgIAGgKAAQgJAAgIgGgAgMBlQgFAGAAAHQAAAHAFAGQAFAFAHAAQAHAAAGgFQAFgGAAgHQAAgHgFgGQgGgFgHgBQgHABgFAFgAhxA7IDjAAIAAguIjjAAgAhxgNIDjAAIAAgtIjjAAgAhxhWIDjAAIAAgtIjjAAgAgGB4QgCgCAAgEQAAgDACgDQADgDADAAQAEAAACADQADADAAADQAAAEgDACQgCADgEAAQgDAAgDgDgAgfApIAAgJIAjAAIAAAJgAhDApIAAgJIASAAIAAAJgAhfApIAAgJIATAAIAAAJgAgfgfIAAgJIAjAAIAAAJgAhDgfIAAgJIASAAIAAAJgAhfgfIAAgJIATAAIAAAJgAgfhoIAAgIIAjAAIAAAIgAhDhoIAAgIIASAAIAAAIgAhfhoIAAgIIATAAIAAAIg");
	this.shape_13.setTransform(158,160.1,2.015,2.015);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AhWCLQgRgGgMgKQgMgLAAgNIAAjFQAAgNAMgLQAMgJARgIQAjgNAzAAQA0AAAkANQASAIAKAJQAMALAAANIAADFQAAANgMALQgKAJgSAHQgmAPgyAAQgxAAglgPgAhuBjQAAAHAHAFQAHAGAQAGQAiANAuABQAvgBAigNQAQgGAHgGQAHgFAAgHIAAgoQgMAIgOAFQgkANgxAAQgwAAgkgNQgOgFgMgIgAhuAgQABAGAIAGQAJAHAOAFQAgAMAuAAQAvAAAggMQAOgEAKgIQAHgGABgGIAAgkQgJAGgRAHQglANgwAAQgvAAglgNQgRgHgJgGgAhugfQABAGAIAGQAGAGARAHQAiALAsgBQAtABAigLQAQgHAIgGQAHgHABgFIAAgpQgKAHgQAGQgjANgyAAQgwAAgkgNQgQgGgKgHgAhQh6QgQAFgHAHQgGAGgBAGQABAGAIAFQAHAGAQAGQAhAMAtAAQAuAAAhgMQAQgGAHgGQAIgFABgGQAAgGgHgGQgHgHgQgFQgigOgvAAQguAAgiAOgAhUBiQAAgDACgDQADgCADAAQAEAAACACQADADAAADQAAAJgJgBQgIABAAgJgAhUAiQAAgDACgDQADgDADAAQAEAAACADQADADAAADQAAAJgJgBQgIABAAgJgAhSgbQgCgCAAgEQAAgDACgDQADgDADABQAEgBACADQADADAAADQAAAEgDACQgCACgEABQgDgBgDgCg");
	this.shape_14.setTransform(50.6,160.1,2.015,2.015);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAHgGAAQgFAAAAgHQAAgFAFAAQAGAAAAAFg");
	this.shape_15.setTransform(143.4,67.5,2.015,2.015);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgFAAQAAgGAFAAQAGAAAAAGQAAAGgGABQgFgBAAgGg");
	this.shape_16.setTransform(143.4,67.5,2.015,2.015);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAGgGAAQgFAAAAgGQAAgFAFAAQAGAAAAAFg");
	this.shape_17.setTransform(143.4,59.1,2.015,2.015);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_18.setTransform(143.4,59.1,2.015,2.015);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAGgGAAQgFAAAAgGQAAgGAFAAQAGAAAAAGg");
	this.shape_19.setTransform(143.4,50.7,2.015,2.015);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgFAAQAAgGAFABQAGgBAAAGQAAAGgGAAQgFAAAAgGg");
	this.shape_20.setTransform(143.4,50.7,2.015,2.015);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAGgGAAQgFAAAAgGQAAgFAFAAQAGAAAAAFg");
	this.shape_21.setTransform(143.4,42.3,2.015,2.015);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_22.setTransform(143.4,42.3,2.015,2.015);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAGgGAAQgFAAAAgGQAAgFAFAAQAGAAAAAFg");
	this.shape_23.setTransform(143.4,33.8,2.015,2.015);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_24.setTransform(143.4,33.8,2.015,2.015);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_25.setTransform(165.5,67.5,2.015,2.015);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_26.setTransform(165.5,59,2.015,2.015);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_27.setTransform(165.5,50.7,2.015,2.015);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_28.setTransform(165.5,42.3,2.015,2.015);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_29.setTransform(165.5,33.8,2.015,2.015);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgTA1IAYhpIAPAAIgZBpg");
	this.shape_30.setTransform(50.6,55.8,2.015,2.015);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgYAVIAigVIgigUIAAgWIAxAhIAAASIgxAig");
	this.shape_31.setTransform(62,55.9,2.015,2.015);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgYAJIAAgSIAxghIAAAWIgiAUIAiAVIAAAWg");
	this.shape_32.setTransform(39.3,55.9,2.015,2.015);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AhhB4QgIAAgHgHQgGgHAAgJIAAjBQAAgKAGgGQAHgGAIgBIDCAAQAJABAHAGQAHAGgBAKIAADBQABAJgHAHQgHAHgJAAgAheBaIC9AAIAAiLIi9AAgABGhJIAWAAIAAgSIgWAAgAhchJIBaAAIAAgSIhaAAg");
	this.shape_33.setTransform(50.7,52.7,2.015,2.015);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#DF5F57").s().p("Aj6D7IAAn1IH1AAIAAH1g");
	this.shape_34.setTransform(50.6,50.6,2.015,2.015);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#DF5F57").s().p("Aj6D7IAAn1IH1AAIAAH1g");
	this.shape_35.setTransform(161.2,50.6,2.015,2.015);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#DF5F57").s().p("Aj6D7IAAn1IH1AAIAAH1g");
	this.shape_36.setTransform(271.6,50.6,2.015,2.015);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#DF5F57").s().p("Aj6D8IAAn2IH1AAIAAH2g");
	this.shape_37.setTransform(50.6,160.1,2.015,2.015);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#DF5F57").s().p("Aj6D8IAAn2IH1AAIAAH2g");
	this.shape_38.setTransform(161.2,160.1,2.015,2.015);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#DF5F57").s().p("Aj6D8IAAn2IH1AAIAAH2g");
	this.shape_39.setTransform(271.6,160.1,2.015,2.015);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0,0,322.2,247.8), null);


(lib.ped3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#020303").s().p("AAFAIQAAgFgFAAQgEAAAAAFIgIAAQgEAAAAgEIAAgHQAAgEAEAAIAZAAQAEAAAAAEIAAAHQAAAEgEAAg");
	this.shape.setTransform(2.1,1.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#221F20").ss(0.2).p("AAPAAQAAAGgEAFQgFAFgGAAQgGAAgEgFQgFgFAAgGQAAgFAFgFQAEgFAGAAQAGAAAFAFQAEAFAAAFg");
	this.shape_1.setTransform(2.1,1.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgKALQgEgFgBgGQABgGAEgEQAEgFAGABQAHgBAEAFQAFAEgBAGQABAGgFAFQgEAEgHABQgGgBgEgEg");
	this.shape_2.setTransform(2.1,1.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#010202").ss(0.2).p("AgUASQAAAFAGADQAGACAIAAQAIAAAHgCQAGgDAAgFIAAgjQAAgFgGgDQgHgCgIAAQgIAAgGACQgGADAAAFg");
	this.shape_3.setTransform(2.1,5.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#31776C").s().p("AgOAZQgGgDAAgEIAAgkQAAgDAGgDQAGgEAIAAQAIAAAHAEQAGADAAADIAAAkQAAAEgGADQgHADgIABQgIgBgGgDg");
	this.shape_4.setTransform(2.1,5.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#010202").ss(0.2).p("AgPASQAAADAFACQAFADAFAAQAGAAAFgDQAFgCAAgDIAAgjQAAgDgFgCQgEgDgHAAQgFAAgFADQgFACAAADg");
	this.shape_5.setTransform(2.1,10);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#81773B").s().p("AgLAXQgEgCAAgDIAAgiQAAgEAEgCQAGgDAFABQAHgBAEADQAFACAAAEIAAAiQAAADgFACQgEACgHAAQgFAAgGgCg");
	this.shape_6.setTransform(2.1,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,6.2,14.5);


(lib.ped2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#221F20").ss(0.2).p("AAPAAQAAAGgEAFQgFAEgGAAQgGAAgEgEQgEgFAAgGQAAgGAEgEQAEgEAGAAQAGAAAFAEQAEAEAAAGg");
	this.shape.setTransform(2.1,1.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4B352F").s().p("AgKALQgEgFAAgGQAAgGAEgEQAEgEAGAAQAGAAAFAEQAEAEAAAGQAAAGgEAFQgFAEgGAAQgGAAgEgEg");
	this.shape_1.setTransform(2.1,1.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#010202").ss(0.2).p("AgUASQAAAFAGADQAGACAIAAQAIAAAHgCQAGgDAAgFIAAgjQAAgFgGgDQgHgCgIAAQgIAAgGACQgGADAAAFg");
	this.shape_2.setTransform(2.1,5.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D6DE6E").s().p("AgOAZQgGgDAAgDIAAgkQAAgEAGgDQAGgEAIAAQAIAAAHAEQAGADAAAEIAAAkQAAADgGADQgHAEgIAAQgIAAgGgEg");
	this.shape_3.setTransform(2.1,5.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#010202").ss(0.2).p("AgPASQAAADAFACQAFADAFAAQAHAAAEgDQAFgCAAgDIAAgiQAAgEgFgCQgEgCgHAAQgFAAgFACQgFACAAAEg");
	this.shape_4.setTransform(2.1,10);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#A5C972").s().p("AgKAXQgFgCAAgEIAAgiQAAgDAFgCQAEgDAGAAQAHAAAFADQAEACAAADIAAAiQAAAEgEACQgFADgHgBQgGABgEgDg");
	this.shape_5.setTransform(2.1,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,6.2,14.5);


(lib.ped1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#221F20").ss(0.2).p("AAPAAQAAAHgEAEQgFAEgGAAQgFAAgFgEQgEgEAAgHQAAgFAEgFQAFgEAFAAQAGAAAFAEQAEAFAAAFg");
	this.shape.setTransform(2.1,1.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#BDBDBD").s().p("AgKALQgFgEABgHQgBgFAFgFQAFgEAFAAQAGAAAFAEQAFAFgBAFQABAHgFAEQgFAEgGAAQgFAAgFgEg");
	this.shape_1.setTransform(2.1,1.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#010202").ss(0.2).p("AgTASQAAAEAFADQAGADAIAAQAJAAAGgDQAFgDAAgEIAAgjQAAgEgFgDQgGgDgJAAQgIAAgGADQgFADAAAEg");
	this.shape_2.setTransform(2.1,5.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CADFAB").s().p("AgNAZQgHgDAAgEIAAgjQAAgEAHgDQAFgDAIAAQAJAAAFADQAHADAAAEIAAAjQAAAEgHADQgFADgJAAQgIAAgFgDg");
	this.shape_3.setTransform(2.1,5.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#010202").ss(0.2).p("AgPASQAAADAFACQAFADAFAAQAHAAAEgDQAFgCAAgDIAAgiQAAgEgFgCQgEgCgHAAQgFAAgFACQgFACAAAEg");
	this.shape_4.setTransform(2.1,10);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#694E43").s().p("AgLAXQgEgCAAgEIAAghQAAgEAEgCQAGgCAFAAQAHAAAFACQAEACAAAEIAAAhQAAAEgEACQgFACgHAAQgFAAgGgCg");
	this.shape_5.setTransform(2.1,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,6.1,14.5);


(lib.node = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#4756A0").p("ABAAAQAAAagTATQgTATgaAAQgaAAgSgTQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAag");
	this.shape.setTransform(6.4,6.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgsAtQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAaQAAAagTATQgTATgaAAQgaAAgSgTg");
	this.shape_1.setTransform(6.4,6.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,15.8,14.8);


(lib.drone3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#221F20").ss(0.2,1,1).p("ABrgbQgEAAAAAFIAAAUQgZgBgbgHQgPgQgkAAQgiAAgOAPQgnAIgPAAIAAgTQAAgFgEAAQgEAAAAAFIAAAjIA+AAQAQAPAgAAQAhAAAPgOIA/AAIAAgkQAAgFgEAAgAAdgGIg4AAIAAgFQAIgJATAAQAVAAAIAJg");
	this.shape.setTransform(15,4.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#4E8C4C").s().p("AgwANIg+AAIAAgkQAAgDAEAAQAEAAAAADIAAAUQAPgBAngGQAOgQAiAAQAkAAAPAQQAbAGAZACIAAgVQAAgDAEAAQAEAAAAADIAAAlIg/AAQgPANghAAQggAAgQgOgAgbgLIAAAFIA4AAIAAgEQgIgJgVAAQgTgBgIAJg");
	this.shape_1.setTransform(15,4.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#020303").s().p("AglAFQgKgFAIgCQAGgCAJAAIAYACIAOgEQAPgCAJAEQAKAEgIADQgGACgJAAIgZgEQgNAHgLAAQgHAAgGgDg");
	this.shape_2.setTransform(25.7,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#020303").s().p("AANAHIgNgFIgZADQgIAAgGgDQgIgCAKgEQAPgIAWAMIAZgDQAJAAAGACQAIACgKAFQgFACgHAAQgFAAgIgBg");
	this.shape_3.setTransform(4.4,0.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,30.1,8);


(lib.drone2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#221F20").ss(0.2,1,1).p("ABrgbQgEAAAAAEIAAAVQgZgBgbgHQgHgHgNgFQgOgEgRAAQghAAgPAPQgdAHgZABIAAgUQAAgEgEAAQgEAAAAAEIAAAkIA+AAQASAPAeAAQAgAAAQgOIA/AAIAAglQAAgEgEAAgAAdgGIg4AAIAAgFQAIgJATAAQAUAAAJAKg");
	this.shape.setTransform(15.1,4.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3F95A5").s().p("AgwANIg+AAIAAgkQAAgEAEAAQAEAAAAAEIAAAUQAZgBAcgHQAQgPAhAAQARAAANAEQAOAFAGAHQAcAHAYABIAAgVQABgEAEAAQAEAAAAAEIAAAlIhAAAQgPAOggAAQgeAAgSgPgAgbgLIAAAFIA3AAIAAgEQgIgKgUAAQgUAAgHAJg");
	this.shape_1.setTransform(15.1,4.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#020303").s().p("AglAFQgKgEAIgCQAGgDAJAAIAYADIAOgFQAPgEAJAFQAKAEgIACQgGADgJAAIgZgDQgNAHgLAAQgHAAgGgDg");
	this.shape_2.setTransform(25.7,0.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#020303").s().p("AANAHIgNgFIgZACQgIAAgGgCQgIgCAKgFQAPgHAWALIAZgCQAIAAAHACQAIACgKAFQgFACgHAAIgNgBg");
	this.shape_3.setTransform(4.4,0.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,30.1,8);


(lib.drone1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#221F20").ss(0.2,1,1).p("ABrgbQgEAAAAAEIAAAUQgRgBgjgGQgPgQgkAAQgiAAgPAPQglAHgQABIAAgUQAAgEgEAAQgEAAAAAEIAAAkIA+AAQAPAPAhAAQAfAAARgOIA/AAIAAglQAAgEgEAAgAAcgGIg4AAIAAgFQAJgJATAAQAVAAAHAJg");
	this.shape.setTransform(15,4.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#29685D").s().p("AgwANIg+AAIAAgkQAAgEAEAAQAFAAgBAEIAAAUQARgBAkgHQAPgPAiAAQAkAAAOAQQAjAGASABIAAgUQAAgEAEAAQAEAAAAAEIAAAlIg/AAQgRAOgfAAQggAAgQgPgAgbgLIAAAFIA3AAIAAgFQgHgJgVAAQgTAAgIAJg");
	this.shape_1.setTransform(15,4.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#020303").s().p("AglAGQgKgFAIgCQAGgCAJAAIAYACIANgFQAQgDAJAEQAKAFgIACQgGACgJAAIgZgCQgNAGgLAAQgHAAgGgCg");
	this.shape_2.setTransform(25.7,0.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#020303").s().p("AAAACIgYACQgJAAgGgCQgIgCAKgFQAPgHAWALIAZgCQAJAAAGACQAIACgKAFQgGADgHAAQgLAAgOgHg");
	this.shape_3.setTransform(4.3,0.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,30.1,8.1);


(lib.dbus = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EA913D").s().p("AgtgCIBbg5IAAA+IhbA5g");
	this.shape.setTransform(9.1,8.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3B861").s().p("AgWARIAAg+IAtAcIAAA+g");
	this.shape_1.setTransform(2.3,10.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F8CD8B").s().p("AhEAOIBbg3IAtAcIhaA3g");
	this.shape_2.setTransform(6.9,4.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,13.7,14.8);


(lib.car2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#020303").s().p("AAAABIAAgBIABAAIAAABg");
	this.shape.setTransform(6.8,10.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#020303").s().p("AADAJQgDAAgDgHQgEgHAEgDIABAAQACAAAEAHQAFAIgFACgAAAAAIABACIAAAAQABAAAAAAQAAgBAAAAQAAAAAAgBQgBAAAAAAIgBgBIAAAAIAAABg");
	this.shape_1.setTransform(6.8,10.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#020303").s().p("AAOA5IgGgCIgDAAIgCACQgDABgCgDQgDgCgCgEIgDgIIgngcIgIADQgCACgDgDQgDgCgDgFQgDgGABgEIAAAAIABgFIABgHIABgCIACgCIACgBIALgRIAEgDIAggQIAEgBQADAAACABIAoAcIACADIAJAQIAZASIACADIAAALQABAEgCACQgPAKgLAEIgcANgAAGA0IAAACIADAAQAFADABgBIAcgNQASgIAJgGQAAAAAAgBQAAAAAAAAQAAgBAAgBQAAAAAAgBIgSALIgjAQIgCABIgEAAQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAAAAAgBgAgGAwQADAGADAAIABAAQAFgBgFgJQgDgHgDAAIgBAAQgEACAEAJgAgFAeQAFADAEAFQADAFACAIIAAAAIACACQADABADgCIAjgQIARgLIAAgBIABgKIgBAAIgBgDIAAAAIgZgSIAAAAIgIgPIgBAAIAIAQIgTAKIgaAMIgBAAQgCgOACgGIgEgCIgqgdIAAgBIgBABIgLAQIA3AlIABgBIADgBIAAAAIgDACQgEACAAAMIACgBIABgBIACAAgAgFAiQAEABADAHQADADAAAHQAAAAABAAQAAgBAAAAQABAAAAAAQABAAAAAAQgCgJgDgDQgDgGgFgCIgDAAIgCACIAAABIAAAEQAAgBAAAAQAAgBABAAQAAgBAAAAQAAAAABgBIACAAIABAAgAg9gHIABAAQAGAGABABIAEAMIAnAbIgBgFIABgBIAAgGQAAgFADgEIg3gkIgDABIgBABIgBACIgBAGIACgBQAAAAABABQABAAAAAAQABAAAAAAQABABAAAAIgEgBIgCABIAAAAIAAABIgBABQABgBAAAAQABAAAAAAQABAAABAAQAAABABAAIAHAFIABACIADALIABAAIABAAIABAAIABgBIgBgCIAAgBIgDgJQgDgEgFgCIgBgBgAgPg2IggAQIgCABIAAABIAqAdIADACIAAAAIAEgCIAigQIAAAAIgCgDIgngcQgBAAAAAAQgBAAAAgBQgBAAgBAAQAAAAgBAAg");
	this.shape_2.setTransform(7.1,5.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#020303").s().p("AAGAMIgRgMIgBgBIABgBIAGgJQAAAAABgBQAAAAABAAQAAAAABAAQAAAAAAAAIAOAKQAAAAAAABQABAAAAAAQAAABAAAAQAAAAgBAAIgDAMIgBABIgCgBg");
	this.shape_3.setTransform(2.5,3.8);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#020303").s().p("AAKAQIgUgPQgBAAAAgBQAAAAAAAAQgBAAAAAAQAAAAAAAAIAAgCIAEgMQAAAAAAAAQAAgBAAAAQABAAAAAAQAAAAAAAAIACABIAQAMQABAAAAAAQAAAAAAABQABAAAAAAQAAABAAAAIgBAPQAAAAAAAAQAAABAAAAQAAAAAAAAQgBAAAAAAIgBAAg");
	this.shape_4.setTransform(5,5.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#39877B").s().p("AgKACIgEgLQgBgCgHgFIgBgBIAAAAQgBAAAAAAQgBgBAAAAQgBAAAAAAQgBAAgBAAIgBAAIABgGIAAgBIACgCIACgBIA2AlQgCADgBAFIAAAGIAAACIAAAEg");
	this.shape_5.setTransform(3.3,6.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#4EA39A").s().p("AADAZIgDgCIgpgbIAAgBIACgCIAggQIADgBQABAAAAAAQABAAABABQAAAAABAAQAAAAAAABIAoAaIACADIAAAAIgjARIgEABg");
	this.shape_6.setTransform(6.3,2.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#020303").s().p("AAHALIgBAAIgDgLIgBgCIgGgFQgBAAgBgBQAAAAgBAAQAAAAgBAAQAAAAgBABIABgBIAAgBIAAAAIACgBIAEABIABABQAEACADAEIADAJIAAABIABACIgBABIgBAAg");
	this.shape_7.setTransform(1.1,5.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#020303").s().p("AAEAAQgEgFgDgBQgBAAAAAAQgBAAAAAAQgBAAAAAAQAAAAgBAAQAAABAAAAQgBAAAAABQAAAAAAABQAAAAAAABIgBgEIABgCIABgBIADgBQAGADADAFQACADADAJQgBAAAAAAQgBAAAAAAQgBAAAAAAQAAABAAAAQAAgHgDgEg");
	this.shape_8.setTransform(7,9.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#31776C").s().p("AgRAmIgDgBIAAgBQgBgHgEgGQgDgFgHgDQAAAAgBAAQAAAAAAAAQgBAAAAAAQAAAAgBABIgBABQAAgLAEgDQADgCADAAIAAAAIAYARIABACIABAAIgBgBIAggRIAAAAIgBAAIAAgCQgDgDgHgIIgHgGIAAAAIAHAHQAHAHACAEIABABIgfAQIgZgSIgEABIAAAAIAcgLIASgLIgIgQIAAAAIAJAPIAAABIAYASIABAAIABADIAAAAIAAAKIAAAAIgRALIgjAQIgEABIgBAAgAgNAYIgBAEQAAABAAAAQAAABAAAAQAAABABAAQAAAAAAAAIACAAQACAAADgEIABgEIgCgDIgBAAQgEAAgBAEgAAfABIgBAFQAAAAAAABQAAAAABABQAAAAAAAAQAAABABAAIABAAQADAAACgEIABgEIgCgCIgBgBQgDAAgCADg");
	this.shape_9.setTransform(10.1,7.2);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#4EA39A").s().p("AgcgJIAKgRIABgBIABACIApAbIADACQgBAHACAOIAAAAIAAAAIgDACIAAABgAADgGIgDAKIAAACQAAAAAAAAQAAABAAAAQAAAAAAABQAAAAABAAIAVAPQABAAAAAAQAAAAABAAQAAAAAAAAQAAgBAAAAIABgQQAAAAAAAAQAAgBgBAAQAAAAAAgBQAAAAgBAAIgRgLIgCgBIAAAAIgBACgAgSgVIgGAJIgBABIABACIASALQAAABABAAQAAAAABAAQAAAAABAAQAAgBAAAAIADgLQAAAAAAgBQAAAAAAAAQAAgBAAAAQAAgBAAAAIgPgKIgBAAIgCABg");
	this.shape_10.setTransform(3.8,4.8);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgBAFQgBAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAIABgEQACgDABAAIABAAIACACIgBAEQgBADgCAAg");
	this.shape_11.setTransform(9,9.7);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgCAFQAAAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAIABgDQABgEADAAIABAAIABADIgBADQgDADgBAAg");
	this.shape_12.setTransform(13.6,7.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#020303").s().p("AgcAOIgDgBIAAgBIACgBQAAAAAAABQABAAAAAAQAAAAABABQAAAAABAAIAEgBIACgBIAigOIASgMQAAABAAABQAAAAAAABQAAAAAAABQAAAAAAAAQgJAGgSAIIgbAMIgBABIgFgCg");
	this.shape_13.setTransform(10.9,9.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,14.3,11.4);


(lib.car1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#020303").s().p("AAAACQAAAAAAAAQAAgBAAAAQAAAAAAgBQAAAAAAAAIABgBQAAAAAAAAQAAAAAAABQAAAAAAAAQAAAAAAAAIgBACg");
	this.shape.setTransform(7.5,10.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#020303").s().p("AgEAJQgEgCAFgIQADgHADAAIABABQAEACgEAHQgDAHgEAAgAAAAAQAAAAAAAAQgBABAAAAQAAAAABABQAAAAAAAAIAAAAIABgCQAAAAAAAAQAAAAAAAAQAAgBAAAAQAAAAAAAAIgBABg");
	this.shape_1.setTransform(7.5,10.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#020303").s().p("AgBA5IgDgCIgDABIgGABIgBAAIgcgMQgWgLgFgEQgDgCADgEQgBgEABgGIAAgBIACgDIAXgRIACgBIAIgQIADgDIAngcIAFgBIAEABIAgAQIAEADIALARIADABIABACIABACIABAHIACAFIAAABIgBAAQABAEgDAFQgCAFgDACQgDADgDgCIgFgCIgCAAIgoAbIgCAIQgCAEgEACQAAABgBAAQAAAAgBABQAAAAgBAAQAAAAAAAAIgBAAgAhEAdQAIAGASAJIAcAMIAHgBIACgBIABgCIgDAAIgDABIgGgBIgjgQIgRgLQgBABAAABQgBAAAAABQAAAAABAAQAAABABAAgAAAAsQgEAIAEACIAAAAQAEABADgHQAFgIgEgDIgBAAQgEAAgDAHgAgqgHIAAAAIgCACIgXAQIgBADIAAALIARALIAjAQIAGABIADgCQABgHAEgGQACgEAHgEIADABIABABQAAgLgEgDIgCgCIgEgBIgVARIgDADIgBAAIABgCIgRgIIARAIQAAgBAAAAQABAAAAgBQAAAAABAAQAAAAABAAIAUgQIABAAIAEABIACABIABABIA3glIgLgQIAAgBIgBABIgqAdIgDACQAAAPgBAEIgbgLIgTgKIAIgQIAAAAgAgCAnQgDAFgCAHIADABQAAgHADgDQADgHAEgBIAEAAQAAABAAAAQABABAAAAQAAABAAAAQAAABAAABIABgEIgBgCIAAAAIgCgCIgCAAQgHACgCAGgAAJASQADAFAAAKIAAACIAAAEIAmgbIABgCIAAgBIADgJQABgBAHgGIABAAIAEgCIACABIgBgGIgBgCIgBgBIgCgBgAA+gGIgHAGIgEAJIAAABIAAACIAAABIACAAIAAAAIABAAIADgLIACgCIAHgFIABAAIADABIAAAAIgBgCIAAgBQAAAAAAAAQAAAAgBgBQAAAAAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBABAAAAQgBAAAAAAIAAAAgAAJg2IgoAcQAAAAgBABQAAAAAAAAQgBAAAAABQAAAAAAABIABAAIAhARIAEABIABAAIACgCIAqgdIABAAIgCgCIgggQIgEgBIgEABg");
	this.shape_2.setTransform(7.1,5.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#020303").s().p("AgIALIgEgLIABgCIANgKIABAAIADABIAGAJQABAAAAABQAAAAAAABQAAAAgBAAQAAAAAAAAIgRAMIgCABQAAAAgBAAQAAAAAAAAQAAgBAAAAQAAAAAAgBg");
	this.shape_3.setTransform(11.8,3.8);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#020303").s().p("AgMAOIAAgOIACgCIAQgMIABgBQABAAAAAAQAAAAABAAQAAAAAAABQAAAAAAAAIAEAMQAAAAAAABQAAABAAAAQAAAAgBAAQAAAAgBABIgUAPIgBAAQAAAAgBAAQAAAAAAgBQAAAAAAAAQgBAAAAgBg");
	this.shape_4.setTransform(9.3,5.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#87B052").s().p("AgaAZIAAgCQAAgKgDgEIA2glIACABIABACIABABIABAHIgCgBIgEABIgBABQgHAFgBACIgDAJIAAABIgBABIglAbg");
	this.shape_5.setTransform(11,6.7);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CADFAB").s().p("AgCAZIgEgBIgjgRIAAAAQAAgBAAAAQAAAAAAgBQABAAAAAAQAAAAABgBIAngaIAFgCIADABIAgAQIACACIAAABIgqAcIgCABg");
	this.shape_6.setTransform(8,2.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#020303").s().p("AgHALIgBAAIgBgBIABgCIAAgBIADgJIAHgGIAAgBIABAAQAAAAABAAQAAAAABgBQAAAAABAAQAAAAABAAQAAAAAAAAQABAAAAAAQAAABAAAAQABAAAAAAIAAABIABACIgBAAIgCgBIgCAAIgGAFIgBACIgDALIgBAAg");
	this.shape_7.setTransform(13.2,5.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#020303").s().p("AgJAKQACgHADgFQADgFAGgDIACABIACACIAAAAIABACIgBADQAAAAAAgBQAAgBAAAAQAAgBgBAAQAAAAAAgBIgEAAQgEABgDAFQgDAEAAAHg");
	this.shape_8.setTransform(7.3,9.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A5C972").s().p("AAMAlIgigQIgRgLIAAgKIABgDIAXgRIACgBIAAgBIAJgPIAAAAIgIAQIASALIAcALIAAAAIgEgBIgBAAIgVAQQgBAAAAAAQgBAAAAABQAAAAAAAAQgBABAAAAIgQgHIAQAIIgBABIABAAIADgDIAWgQQADAAADACQAEADAAALIgBgBIgDgBQgIAFgCADQgEAHgBAHIgDABIgGgBgAAIAUQgBABAAAAQAAAAAAABQgBAAAAAAQAAABAAAAIABAEQACAEADAAIACAAQAAAAAAAAQABAAAAgBQAAAAAAgBQAAAAAAgBIgBgEQgBgEgEAAgAglgBIgBACIABAEQACAEADAAIABAAQABAAAAgBQAAAAAAAAQABgBAAAAQAAgBAAAAIgBgFQgCgDgDAAg");
	this.shape_9.setTransform(4.2,7.2);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#A5C972").s().p("AgaAaIgCgBIAAgBQABgEAAgQIADgCIApgcIABgBIAAABIALAQIg2AlgAgEgIIgBABIgRALIgCACIAAAQQAAAAABAAQAAABAAAAQAAAAABAAQAAAAABAAIAVgPQAAAAAAgBQABAAAAgBQAAAAAAgBQAAAAAAgBIgDgLIgBgBIgBAAgAAPgVIgOAJIgBADIAEAKQAAABAAABQAAAAABAAQAAAAABAAQAAAAABgBIASgLQAAAAABgBQAAAAAAAAQAAgBAAAAQAAgBgBAAIgGgJIgDgBg");
	this.shape_10.setTransform(10.5,4.8);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AACAFQgCAAgCgDIgBgDQAAgBAAAAQAAgBAAAAQABAAAAgBQAAAAAAAAIABAAQADAAABAEIABADQAAAAAAABQAAAAAAAAQgBABAAAAQAAAAAAAAg");
	this.shape_11.setTransform(5.3,9.7);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AABAFQgBAAgCgDIgBgDQAAgBAAAAQAAAAAAgBQABAAAAAAQAAgBABAAIABAAQACAAABAEIABADQAAAAAAABQAAAAAAAAQgBABAAAAQAAAAgBAAg");
	this.shape_12.setTransform(0.8,7.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#020303").s().p("AAXAPIgbgMQgSgHgIgHQgBAAAAAAQgBgBAAAAQAAgBABAAQAAgBABAAIARALIAiAPIAGABIADgCIADABIgBABIgCABIgGABIgBAAg");
	this.shape_13.setTransform(3.3,9.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,14.3,11.4);


(lib.csmallbus = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F3B861").s().p("AgtADIAAg+IBbA5IAAA+g");
	this.shape.setTransform(4.6,8.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EA913D").s().p("AgWgRIAtgcIAAA+IgtAcg");
	this.shape_1.setTransform(11.4,10.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F8CD8B").s().p("AhDgNIAtgcIBaA3IgtAcg");
	this.shape_2.setTransform(6.9,4.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,13.7,14.8);


(lib.bus = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgJANIgCgNIAAAAIADAOgAgIgBIABAAIADAOIgBABgAgGAOIgDgPIABAAIACAPgAgFgCIAAgBIADAPIgBABgAgDgDIABgBIACAPIAAABgAgCgEIABAAIAAAAIACAOIgBABgAgLAIIgCgIIABAAIACALgAAEAIIgCgNIAAAAIADANgAADgIIABAAIADAOIgBABgAAFgJIAAAAIADAPIgBAAgAAGgKIAAAAIADAPIAAABgAAIgLIABAAIADAOIgBABgAAJgMIABAAIADANIAAABIgBABgAALgMIAAgBIADANIgBAAg");
	this.shape.setTransform(26.9,22);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#020303").s().p("AAJAOIgRgLIgBgDIACgMIABgBIAMAHQAAAAAAAAQABAAAAABQAAAAAAAAQAAAAAAABIADARIAAABIgBAAg");
	this.shape_1.setTransform(20.5,18.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#020303").s().p("ABHB1QgCgGAAgEQAAgHAEgBIADgCIgCgBIgCAAQAAACgDADIAAAAIgBABIgBADIgBAEIgBgDIAAgEIgBAAIgDgBIAAAAIACACIAAACIgCABIgCAAIgTgMIAAAAIAAgBIACgCIACAAIAEADIABAAIgFgDQgBgBAAgEIABgEIgCgBIgBAAIhOgtIgBACIgBABIgPAHIgCABQgCAAgDgCIgBgBIAAAAIgFgHQgDgFABgGQAAgFADgCIAFgCIAAAAIgVAKIAAgRIgtgZIgMAHIgFgDIAAhUIA2geIAAAAIC4BqIAAAlIANAIIADADIABAAIAIASIAMAPIAIAHIADAFIACAGIAAABIABAEIgBAHIAAAAIgHANIgKAIQgIAFgJAAIgBAAIgJABIgFAAIgBABIAAABIgKAFIgBAAQgHAAgFgJgABJBjQgDACAAAGQAAAFACAFQACADAEADQACACADABIABgBIACgBQACgCAAgDQABgFgCgFQgFgKgHAAIgBAAgABLBiQAHAAAFAKQADAGgBAFQAAABAAAAQAAABgBAAQAAABAAAAQAAABgBABIAGgEIABgCIAAAAQgDgIgFgGQgCgEgGgDgABeB2IAGAAIAJgBIABAAQAJAAAHgFQAIgGACgCIAHgMIAAgBIABgEIgDAEIgCAFIgBABQgBADgHAFQgLAGgIAAIgCAAIgFAAIgDAAIgKgBIAAgBIANABIAFAAIACAAQAJAAAJgGQAIgEABgDIAAgBIACgEIABgBIADgFIAAgBIgBAAIgEAIIgBADQgBACgHAFIgGADIAFgEQAGgDADgEQABgBAAgEQgBgLgCgDIgBgBIgBAAIgbAQQAAAAgBABQAAAAAAAAQgBAAAAABQAAAAAAAAIABAEIADAGIgBACIABAAIACADIAEABIAFgBIgFABIgBAAIgDAAIgJABIgBAAIgHgBQgCgBgDgDIAAAAIACgCIAAAAIACABIAOAAIACgBIgEgGQAAgBAAAAQAAgBAAAAQAAgBAAAAQAAAAAAgBIACgCIAagQIACAAQABAAAAAAQAAAAAAAAQABABAAAAQAAAAAAAAIACAIIABgDIABgHIgDgEIgBgBIgHgGIAAAAQAAgDgFgFIgCgCIgFgFIgSANQgVALgFABIgEgUIAIgDQAIgDAGgEQAMgHAGgGIgDgDIgNgIIgBgBIgDABIglAVIgCADIgDAWIAAAKIgBgEIABgGIACgWIADgDIAlgVIABgBIgDAAIglAVIgCADIgEAYIAAABQAAAJADACIABACIAEABIAOAIIABADQgBAAgBAJIAAAAIABgEQADgEAFACQAJAEADAEIAEAHgABaBpQABADADAAIAHABIABAAIAIgBIgBgCQgBgBgFAAIgKAAIgCgBgAApBdIAAAAIATAMIAAAAIACgCIgCgBIAAgBIgMgGIAAABIgFgEIgBAAgABEBiIgBAFIAAgBIABgBIAAgBQADgDAAgCQAAAAgBAAQAAAAgBABQAAAAAAAAQgBABAAABgAA8BbIgBADIgBAFIADABIABAAIACABIABAAQABgHACgCIgBgDIgEgBIgDADgAAzBgIAGAEIABgBIAAAAIgGgDgAA5BdIAAAFIABAAIAAgEIACgDIABgBIgBAAIgBAAIgCADgAA4BiIABgFIABgDIAAAAIgIgFIgBAEIgBADIACABIABABIgBAAgAAxBfIACABIABgBIgCgBgACMBSIgBAEIAAAEIAAACIAEgIIAAgCIAAgCIgCgFQAAAFgBACgAAvBYIAAADIABABIAAgEIACgDIgBgBgAAsBWQAAABAAABQAAAAAAABQAAAAAAABQAAAAABAAIABABIABgEIABgDIgDgCgAArBQIAAABIAPAIIACAAIABAAIAAAAIgBgBIgOgIIgCAAIAAgBgAApALIAABGIACgCIAAABIAEgCQgCgEAAgHIAAgBIADgYIADgEIAlgVIAEABIABAAIAAgkgAApBRIAAhGIi4hpIAABDIBOAsIACgBIhMgrIAAg9IABAAICtBlIAAA8IAAAAIhWgyIABADIBWAxIgBABIhUgxIABABIABABIAJAGIAAAAgAg0AUIABACIBWAyIAAg7IithkIAAA8IBMArIABgBgAhBAUQgCACgBAFQgBAFADAEQACAFAEADQAEADACgBIACgBIACgFQAAgGgCgEQgEgKgHAAIgCAAgAhAATIABAAQAHAAAEAKQACAGAAAFIgBAEIAMgGIABgCIgLgHIgDgHIgBgCIgGgDgAhRAaIAOgIIgOgIgAiPgZIBMArIACgBIhOgsgAiPheIC4BoIA0gdIi3hpgAiKgJIAKgHIgKgGgAiPgMIAEADIAAgNIgEgCg");
	this.shape_2.setTransform(14.5,12.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#020303").s().p("AgBgHIABAAIACAPIgBAAg");
	this.shape_3.setTransform(27.4,21.9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAAABIgBAAIAAAAIABgCIACABIgBAAIAAAAIgBACg");
	this.shape_4.setTransform(26.9,21.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#020303").s().p("AgBgHIABAAIAAAAIACAPIgBAAg");
	this.shape_5.setTransform(26.8,22.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#020303").s().p("AgBgGIABgBIACAOIgBABg");
	this.shape_6.setTransform(27.8,21.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AABADIgGgBQgDgBgBgCIABgBIACABIAJAAQAFAAABABIABACIgIABg");
	this.shape_7.setTransform(24.5,23.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#020303").s().p("AAAALQgEgDgCgDQgCgFAAgEQAAgGADgCIABAAIABAAQAGAAAFAKQACAEgBAFQAAADgCACIgCABIgBABQgDgBgBgCg");
	this.shape_8.setTransform(22.4,23.9);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#020303").s().p("AAEAJQABgFgCgFQgEgKgHAAIACgBQAGADACAEQAEAFADAIIAAAAIAAACIgGAEQAAgBAAgBQABAAAAgBQAAAAAAgBQAAAAAAgBg");
	this.shape_9.setTransform(22.9,23.7);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#020303").s().p("AgWAPIgEgIIAKABIAEAAIAFAAIACAAQAHAAALgGQAHgEABgDIABgBIACgFIACgEIgBAFIAAAAIgHALQgBADgIAFQgHAFgIAAIgBAAIgKACg");
	this.shape_10.setTransform(26.2,22.9);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#020303").s().p("AgBgHIABAAIACAPIgBAAg");
	this.shape_11.setTransform(26.3,22.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#020303").s().p("AgBgHIABAAIACAPIgBAAg");
	this.shape_12.setTransform(26.6,22.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#C2C851").s().p("AgmgUIAAgCIBNAsIgCABg");
	this.shape_13.setTransform(4,12.2);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#F9FAE9").s().p("AANAqIAAAAIgKgGIgBgBIgBgBIBWAxIAAgBIhWgxIgBgDIBWAyIABAAIAAg8IiuhlIAAAAIAAA9IBMArIgCABIhOgsIAAhDIC3BpIAABGg");
	this.shape_14.setTransform(9.3,12);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#C2C851").s().p("AAHAFIgBgBIgBgBIgMgGIgBAAIACgCIACADIANAGIgCACg");
	this.shape_15.setTransform(19.9,21);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F1F2C9").s().p("Ah1gkIA0gfIC3BoIg0Afg");
	this.shape_16.setTransform(12,6.9);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#C2C851").s().p("AgWATIAAgBIAEgXIACgDIAkgVIADAAIgCABIgjAVIgDADIgCAVIgBAGIABAHQgDgCAAgJg");
	this.shape_17.setTransform(21.3,17.4);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#020303").s().p("AAAALQgEgCgCgFQgDgEABgFQABgFACgBIAAgBIACAAQAGAAAEAKQACAEAAAFIgCAFIgCABIgBAAIgEgCgAgDgHQgFACADAIQADAGADAAIACAAQABgBAAAAQAAAAABgBQAAAAAAgBQAAgBAAAAIgBgGQgDgGgDAAg");
	this.shape_18.setTransform(8.5,15.9);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#E7EAA6").s().p("AgZgSIAzgfIAAAlIgBAAIgFgBIgjAVIgDADIgEAZIAAABQAAAHACADIgDACIAAgBIgCACg");
	this.shape_19.setTransform(21.2,15.7);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#020303").s().p("AABAKQAAgFgBgFQgEgKgHAAIgBAAIAFgDIAGAEIABACIACAHIALAFIgBADIgMAFg");
	this.shape_20.setTransform(9.3,15.7);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgBAGIAAgEIABgDQAAgCAAgEIACAEIAAACIAAABIgDAIg");
	this.shape_21.setTransform(28.6,21);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#C2C851").s().p("AgBAFIAAgLIADACIAAALg");
	this.shape_22.setTransform(0.3,10.9);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#F9FAE9").s().p("AAAAeIAAgCIgJgGIgBABIhMgrIAAg7ICtBkIAAA7g");
	this.shape_23.setTransform(9.3,11.9);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#C2C851").s().p("AgEgFIAJAFIgJAGg");
	this.shape_24.setTransform(1.1,11);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#C2C851").s().p("AgGgHIANAHIgNAIg");
	this.shape_25.setTransform(7,14.5);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#020303").s().p("AgDACQgEgHAFgCIABAAQADAAADAGIABAFQAAABAAAAQAAABgBAAQAAABAAAAQgBABAAAAIgCAAQgCAAgDgGg");
	this.shape_26.setTransform(8.4,16);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#020303").s().p("AgBgGIABAAIAAgBIACAOIgBAAIgBABg");
	this.shape_27.setTransform(27.1,22.2);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#C2C851").s().p("AgDgBIACAAIAEACIAAAAIgBABg");
	this.shape_28.setTransform(20,22.4);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#C2C851").s().p("AAIAGIgSgKIABgBIABAAIABAAIAFADIAAgBIAKAGIAAAAIADACIgCABg");
	this.shape_29.setTransform(19.6,22.5);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#C2C851").s().p("AAAAAQAAgBAAgBQAAAAAAAAQABgBAAAAQABAAAAAAQAAACgCACIAAABIgBABIAAABg");
	this.shape_30.setTransform(21.4,22.6);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#739D4E").s().p("AAOAuIgGAAIgMgBIAAABIgEgHQgCgEgJgFQgFgCgDAEIgBAFIgBAAQABgJACAAIgBgEIgPgHIgDgCQgDgBACgNIACgWIADgCIAlgVIADgBIAAABIAMAHIADAEQgFAFgLAHQgGAFgJACIgHADIAEAUQAEgBAUgLIATgMIAEAEIACADQAFAFAAACIABAAIAGAFIACABIADAFIgCAHIgBADIgCgIQAAAAAAgBQAAAAAAAAQgBAAAAAAQAAAAAAAAIgCAAIgaAPIgDADQAAAAAAAAQAAABAAAAQAAABAAAAQAAABABAAIADAHIgBAAIgOAAIgBAAIgBAAIgBABIAAAAQACADADACIAGABIABAAIAIgBIADAAIABAAIAIgDIAHgDQAHgFACgDIAAgCIAFgIIAAAAIAAAAIgCAFIgCACIgBADIgBABQgBADgHAEQgKAHgIAAgAgqgRIgCANIABADIASAKQAAAAAAAAQABAAAAAAQAAAAAAAAQAAgBAAAAIgDgRQAAAAAAgBQAAAAAAAAQgBAAAAgBQAAAAAAAAIgNgHg");
	this.shape_31.setTransform(24,19.1);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#C2C851").s().p("AABAHIgBgBIgBAAIgDgCIABgEIABgCIACgEIAEABIABAEQgCABgBAHg");
	this.shape_32.setTransform(20.8,22.1);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#C2C851").s().p("AgBAEIAAgEIABgDIABAAIABAAIgBABIgBACIAAAEg");
	this.shape_33.setTransform(20.4,22);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#C2C851").s().p("AAAAAIAAAAIABAAIAAABg");
	this.shape_34.setTransform(19.5,22.2);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#C2C851").s().p("AgCADIABAAIgBgBIgCgBIABgDIABgDIAHAEIAAAAIgBADIgBAEg");
	this.shape_35.setTransform(19.8,21.8);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#C2C851").s().p("AgBADIABgDIABgDIABABIgCACIAAAEg");
	this.shape_36.setTransform(19.3,21.5);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#C2C851").s().p("AAAADQgBAAAAAAQAAgBAAAAQAAgBAAAAQAAgBAAAAIABgEIACACIgBACIgBAEg");
	this.shape_37.setTransform(19.1,21.4);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#C2C851").s().p("AAGAFIgOgIIAAAAIABgBIAAAAIACAAIANAIIABAAIAAABIgBAAIAAAAIgCAAg");
	this.shape_38.setTransform(19.7,21.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,29,25.3);


(lib.ballai = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#F8CD8B").p("AgKAPQAIgSAQgI");
	this.shape.setTransform(2.6,2.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3B861").s().p("AgkAlQgPgPgBgWQABgUAPgQQAQgPAUgBQAWABAPAPQAQAQAAAUQAAAWgQAPQgPAQgWAAQgUAAgQgQg");
	this.shape_1.setTransform(5.7,5.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EA913D").s().p("AgsAtQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATATAAAZQAAAagTATQgTASgaAAQgZAAgTgSg");
	this.shape_2.setTransform(6.4,6.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,12.8,12.7);


(lib.Symbol6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.vball("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(346.3,106,1.986,1.986,0,0,0,7.2,7.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EA913D").s().p("AAPAZQAAgIgGgGQgGgGgHAAIgVAAIgEAAQgEgCgBgDQgCgDACgEQAGgSASgEQAFgCAFAAQAOAAALALQALALAAAOQAAAOgJALQgCACgDAAQgHAAAAgHg");
	this.shape.setTransform(299,318.5,2.051,2.051);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EA913D").s().p("AgUBKIgDgJIgRAAQgHAAgFgFQgFgFAAgHIAAgWIgEgBQgJgDABgIIABgFIALgYQABgQAHgOQAIgOANgIQARgLARAAQAZAAATARQASASACAZQABAWgPAUQAAABAAAAQgBABAAAAQAAABAAAAQAAABAAAAIAKAhQABADgBACQgCADgCABQgHACgCgHIgKgkQgBgDABgDIACgFQAOgQgCgTQgBgUgOgOQgPgNgUgBQgNAAgNAIQgXAPAAAcIgBADIgLAYIAHACQAFACAAAFIAAAaQAAABAAABQAAAAABABQAAAAABABQAAAAABAAIAWAAQAFAAACAFIAEANQACAGgHACIgDABQgEAAgBgFg");
	this.shape_1.setTransform(297.6,322.7,2.051,2.051);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#EA913D").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_2.setTransform(297.7,322.6,2.051,2.051);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhTBUQgjgjAAgxQAAgwAjgjQAjgiAwgBQAxABAjAiQAjAjAAAwQAAAxgjAjQgjAjgxgBQgwABgjgjg");
	this.shape_3.setTransform(297.7,322.6,2.051,2.051);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#EA913D").s().p("AgtBQQgGABgFgFQgEgEAAgHIAAhMQAAgGAEgFQAFgEAGAAIAIAAIAAgPQAAgQALgLQALgLAPAAQAQAAALALQALALAAAQIAAAPIAIAAQAGAAAFAEQAEAFAAAGIAABMQAAAHgEAEQgFAFgGgBgAgKAQQgEAFAAAGQAAAGAEAFQAFAEAFAAQAGAAAFgEQAEgFAAgGQAAgGgEgFQgFgFgGABQgFgBgFAFgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgKgHgHQgHgHgKAAQgJAAgHAHg");
	this.shape_4.setTransform(69.6,321.2,2.051,2.051);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#EA913D").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_5.setTransform(69.6,322.5,2.051,2.051);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_6.setTransform(69.6,322.5,2.051,2.051);

	this.instance_1 = new lib.dbus("synched",0);
	this.instance_1.parent = this;
	this.instance_1.setTransform(320.2,252.1,1.753,1.753,0,0,0,7,7.5);

	this.instance_2 = new lib.ballai("synched",0);
	this.instance_2.parent = this;
	this.instance_2.setTransform(24.3,197.5,2.206,2.206,0,0,0,8,9.3);

	this.instance_3 = new lib.vball("synched",0);
	this.instance_3.parent = this;
	this.instance_3.setTransform(176.7,340.4,1.986,1.986,0,0,0,7.5,7);

	this.instance_4 = new lib.vball("synched",0);
	this.instance_4.parent = this;
	this.instance_4.setTransform(170.8,290.9,1.986,1.986,0,0,0,7.2,7.2);

	this.instance_5 = new lib.vball("synched",0);
	this.instance_5.parent = this;
	this.instance_5.setTransform(234.8,326.5,1.986,1.986,0,0,0,7.4,7.2);

	this.instance_6 = new lib.vball("synched",0);
	this.instance_6.parent = this;
	this.instance_6.setTransform(72.5,92.4,1.986,1.986,0,0,0,7.2,7.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#EA913D").ss(1,1,1).p("AAAhcIAAC5");
	this.shape_7.setTransform(278.2,148.6,2.051,2.051);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#F8CD8B").p("AgLAPQAIgRARgJ");
	this.shape_8.setTransform(270.4,111.1,2.051,2.051);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F3B861").s().p("AgkAlQgQgQAAgVQAAgVAQgPQAPgPAVgBQAWABAPAPQAQAPAAAVQAAAWgQAPQgPAPgWAAQgVAAgPgPg");
	this.shape_9.setTransform(276.8,117.1,2.051,2.051);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#EA913D").s().p("AgsAtQgTgSAAgbQAAgZATgTQATgTAZAAQAbAAASATQATATAAAZQAAAbgTASQgSATgbAAQgZAAgTgTg");
	this.shape_10.setTransform(278.1,118.4,2.051,2.051);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#EA913D").s().p("Ahph7IDTiCIAAF4IjTCDg");
	this.shape_11.setTransform(298.6,221.1,2.051,2.051);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F3B861").s().p("AhpB7IAAl4IDTCCIAAF5g");
	this.shape_12.setTransform(255.1,221.1,2.051,2.051);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F8CD8B").s().p("AjTAAIDTiBIDUCBIjUCCg");
	this.shape_13.setTransform(276.9,169,2.051,2.051);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#EA913D").s().p("Ahpg9IDTiCIAAD8IjTCDg");
	this.shape_14.setTransform(252.4,205.6,2.051,2.051);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#F3B861").s().p("AhpA9IAAj8IDTCCIAAD9g");
	this.shape_15.setTransform(208.9,205.6,2.051,2.051);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F8CD8B").s().p("AjTAAIDTiBIDUCBIjUCCg");
	this.shape_16.setTransform(230.6,166.1,2.051,2.051);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#EA913D").s().p("AhphtIDTiCIAAFcIjTCDg");
	this.shape_17.setTransform(206.3,167.7,2.051,2.051);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#F3B861").s().p("AhpBtIAAlcIDTCCIAAFdg");
	this.shape_18.setTransform(162.7,167.7,2.051,2.051);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#F8CD8B").s().p("AjUAAIDUiBIDVCBIjVCCg");
	this.shape_19.setTransform(184.5,118.4,2.051,2.051);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_20.setTransform(92.3,219.5,2.051,2.051);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_21.setTransform(101.1,224.9,2.051,2.051);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_22.setTransform(109.8,230.3,2.051,2.051);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_23.setTransform(118.6,235.6,2.051,2.051);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_24.setTransform(127.4,241,2.051,2.051);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_25.setTransform(136.2,246.4,2.051,2.051);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_26.setTransform(144.9,251.7,2.051,2.051);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_27.setTransform(153.7,257.1,2.051,2.051);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_28.setTransform(162.6,262.5,2.051,2.051);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_29.setTransform(171.4,267.8,2.051,2.051);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_30.setTransform(180.1,273.1,2.051,2.051);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_31.setTransform(188.9,278.6,2.051,2.051);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_32.setTransform(197.7,283.9,2.051,2.051);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_33.setTransform(206.5,289.2,2.051,2.051);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_34.setTransform(215.3,294.7,2.051,2.051);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_35.setTransform(224.1,300,2.051,2.051);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_36.setTransform(232.9,305.3,2.051,2.051);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_37.setTransform(241.6,310.7,2.051,2.051);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_38.setTransform(250.5,316.1,2.051,2.051);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_39.setTransform(259.3,321.5,2.051,2.051);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_40.setTransform(268,326.8,2.051,2.051);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_41.setTransform(276.8,332.2,2.051,2.051);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_42.setTransform(276.8,219.5,2.051,2.051);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_43.setTransform(268,224.9,2.051,2.051);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_44.setTransform(259.3,230.3,2.051,2.051);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_45.setTransform(250.5,235.6,2.051,2.051);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_46.setTransform(241.6,241,2.051,2.051);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_47.setTransform(232.9,246.4,2.051,2.051);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_48.setTransform(224.1,251.7,2.051,2.051);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_49.setTransform(215.3,257.1,2.051,2.051);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_50.setTransform(206.5,262.5,2.051,2.051);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_51.setTransform(197.7,267.8,2.051,2.051);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_52.setTransform(188.9,273.1,2.051,2.051);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_53.setTransform(180.1,278.6,2.051,2.051);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_54.setTransform(171.4,283.9,2.051,2.051);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_55.setTransform(162.6,289.2,2.051,2.051);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_56.setTransform(153.7,294.7,2.051,2.051);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_57.setTransform(144.9,300,2.051,2.051);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_58.setTransform(136.2,305.3,2.051,2.051);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_59.setTransform(127.4,310.7,2.051,2.051);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_60.setTransform(118.6,316.1,2.051,2.051);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_61.setTransform(109.8,321.5,2.051,2.051);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_62.setTransform(101.1,326.8,2.051,2.051);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_63.setTransform(92.3,332.2,2.051,2.051);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FFFFFF").s().p("AuDAAIODonIOEInIuEIog");
	this.shape_64.setTransform(184.6,276.2,2.051,2.051);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.lf(["#FFFFFF","#FEFBE4"],[0,1],0,-67.3,0,67.4).s().p("AuDKhIAA1BIcHAAIAAVBg");
	this.shape_65.setTransform(185.2,138.1,2.051,2.051);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f().s("#FFFFFF").ss(1,1,1).p("AAACrIAAlU");
	this.shape_66.setTransform(368.2,89.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol6, new cjs.Rectangle(-1,0,371.2,389.9), null);


(lib.Symbol5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#55A3D8").s().p("AAPAZQAAgIgGgGQgFgGgIAAIgVAAIgEgBQgDgBgCgDQgCgDACgEQAGgRASgGIAKgBQAOAAALALQALALAAAOQAAAOgJAKQgCADgDAAQgHAAAAgHg");
	this.shape.setTransform(293.9,308.8,2.015,2.015);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#55A3D8").s().p("AgUBKIgDgIIgRAAQgHAAgFgFQgFgFAAgHIAAgWIgEgCQgIgCAAgJIABgFIALgYQABgiAcgSQAPgLATAAQAZAAATASQASARACAZQABAYgPASIgBAFIALAhQACAHgHABQgHACgBgHIgLgjQgBgDABgEIACgFQAOgQgCgTQgBgUgOgNQgPgOgUAAQgOAAgMAHQgXAQAAAcIgBADIgLAXIAHACQAFACAAAFIAAAbQAAAAAAABQAAABABAAQAAABABAAQAAAAABAAIAWAAQAGAAABAFIAEANQACAHgHACIgCAAQgEAAgCgFg");
	this.shape_1.setTransform(292.5,312.9,2.015,2.015);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#55A3D8").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAjAjAAAwQAAAxgjAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_2.setTransform(292.6,312.9,2.015,2.015);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhTBUQgjgjABgxQgBgwAjgjQAjgiAwAAQAxAAAjAiQAiAjABAwQgBAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_3.setTransform(292.6,312.9,2.015,2.015);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#55A3D8").s().p("AgtBQQgGAAgFgEQgEgEAAgHIAAhLQAAgHAEgEQAFgFAGAAIAIAAIAAgPQAAgQALgLQALgLAPAAQAQAAALALQALALAAAQIAAAPIAIAAQAGAAAFAFQAEAEAAAHIAABLQAAAHgEAEQgFAEgGAAgAgKAQQgEAEAAAHQAAAGAEAFQAFAEAFAAQAGAAAFgEQAEgFAAgGQAAgHgEgEQgFgEgGAAQgFAAgFAEgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgKgHgHQgHgHgKAAQgJAAgHAHg");
	this.shape_4.setTransform(68.5,311.5,2.015,2.015);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#55A3D8").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_5.setTransform(68.5,312.8,2.015,2.015);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_6.setTransform(68.5,312.8,2.015,2.015);

	this.instance = new lib.node("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(20.1,199.6,2.206,2.206,0,0,0,8,9.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#FFFFFF","#F0F8FD"],[0,1],53.1,-93,53.1,41.6).s().p("AlvmAILVAEIAKE5IraHEg");
	this.shape_7.setTransform(74.9,187.5,2.015,2.015);

	this.instance_1 = new lib.node("synched",0);
	this.instance_1.parent = this;
	this.instance_1.setTransform(172.5,332.4,1.986,1.986,0,0,0,7.5,7.1);

	this.instance_2 = new lib.node("synched",0);
	this.instance_2.parent = this;
	this.instance_2.setTransform(166.6,275.6,1.986,1.986,0,0,0,7.3,7.2);

	this.instance_3 = new lib.node("synched",0);
	this.instance_3.parent = this;
	this.instance_3.setTransform(230.6,311.9,1.986,1.986,0,0,0,7.2,7.2);

	this.instance_4 = new lib.node("synched",0);
	this.instance_4.parent = this;
	this.instance_4.setTransform(316,246.6,1.753,1.753,0,0,0,7,7.5);

	this.instance_5 = new lib.node("synched",0);
	this.instance_5.parent = this;
	this.instance_5.setTransform(342.1,102.8,1.986,1.986,0,0,0,7.2,7.2);

	this.instance_6 = new lib.node("synched",0);
	this.instance_6.parent = this;
	this.instance_6.setTransform(66.6,158.4,1.943,1.943,0,0,0,9.6,8);

	this.instance_7 = new lib.node("synched",0);
	this.instance_7.parent = this;
	this.instance_7.setTransform(35,138.2,2.185,1.923,2.8,0,0,13.9,11.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#4756A0").p("ABAAAQAAAagTATQgTATgaAAQgaAAgSgTQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAag");
	this.shape_8.setTransform(156,188.7,2.015,2.015);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgsAtQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAaQAAAagTATQgTATgaAAQgaAAgSgTg");
	this.shape_9.setTransform(156,188.7,2.015,2.015);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#4756A0").p("ABAAAQAAAagTATQgTATgaAAQgaAAgSgTQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAag");
	this.shape_10.setTransform(204.1,177.5,2.015,2.015);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgsAtQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAaQAAAagTATQgTATgaAAQgaAAgSgTg");
	this.shape_11.setTransform(204.1,177.5,2.015,2.015);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#4756A0").p("ABAAAQAAAagTATQgSATgbAAQgZAAgTgTQgTgTAAgaQAAgaATgSQATgTAZAAQAbAAASATQATATAAAZg");
	this.shape_12.setTransform(271.3,115.9,2.015,2.015);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgsAtQgTgTAAgaQAAgaATgSQATgTAZAAQAbAAASATQATATAAAZQAAAagTATQgSATgbAAQgZAAgTgTg");
	this.shape_13.setTransform(271.3,115.9,2.015,2.015);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#4756A0").ss(2).p("AB3gbIjtA3");
	this.shape_14.setTransform(180,183.1,2.015,2.015);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#55A3D8").ss(2).p("AhoBxIDRjh");
	this.shape_15.setTransform(238.6,147.7,2.015,2.015);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_16.setTransform(91.4,215.3,2.015,2.015);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_17.setTransform(100,220.5,2.015,2.015);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_18.setTransform(108.6,225.9,2.015,2.015);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_19.setTransform(117.3,231.1,2.015,2.015);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_20.setTransform(125.9,236.4,2.015,2.015);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_21.setTransform(134.5,241.7,2.015,2.015);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_22.setTransform(143.2,246.9,2.015,2.015);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_23.setTransform(151.9,252.2,2.015,2.015);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_24.setTransform(160.4,257.5,2.015,2.015);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_25.setTransform(169.1,262.7,2.015,2.015);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_26.setTransform(177.8,268,2.015,2.015);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_27.setTransform(186.3,273.2,2.015,2.015);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_28.setTransform(195,278.6,2.015,2.015);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_29.setTransform(203.6,283.8,2.015,2.015);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_30.setTransform(212.3,289,2.015,2.015);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_31.setTransform(220.9,294.4,2.015,2.015);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_32.setTransform(229.5,299.6,2.015,2.015);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_33.setTransform(238.2,304.9,2.015,2.015);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_34.setTransform(246.8,310.2,2.015,2.015);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_35.setTransform(255.4,315.4,2.015,2.015);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_36.setTransform(264.1,320.7,2.015,2.015);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_37.setTransform(272.8,325.9,2.015,2.015);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_38.setTransform(272.8,215.3,2.015,2.015);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_39.setTransform(264.1,220.5,2.015,2.015);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_40.setTransform(255.4,225.9,2.015,2.015);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_41.setTransform(246.8,231.1,2.015,2.015);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_42.setTransform(238.2,236.4,2.015,2.015);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_43.setTransform(229.5,241.7,2.015,2.015);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_44.setTransform(220.9,246.9,2.015,2.015);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_45.setTransform(212.3,252.2,2.015,2.015);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_46.setTransform(203.6,257.5,2.015,2.015);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_47.setTransform(195,262.7,2.015,2.015);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_48.setTransform(186.3,268,2.015,2.015);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_49.setTransform(177.8,273.2,2.015,2.015);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_50.setTransform(169.1,278.6,2.015,2.015);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_51.setTransform(160.4,283.8,2.015,2.015);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_52.setTransform(151.9,289,2.015,2.015);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_53.setTransform(143.2,294.4,2.015,2.015);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_54.setTransform(134.5,299.6,2.015,2.015);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_55.setTransform(125.9,304.9,2.015,2.015);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_56.setTransform(117.3,310.2,2.015,2.015);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_57.setTransform(108.6,315.4,2.015,2.015);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_58.setTransform(100,320.7,2.015,2.015);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_59.setTransform(91.4,325.9,2.015,2.015);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFFFFF").s().p("AuDAAIODonIOEInIuEIog");
	this.shape_60.setTransform(181.4,271.3,2.015,2.015);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.lf(["#FFFFFF","#F0F8FD"],[0,1],0,-67.3,0,67.4).s().p("AuDKhIAA1BIcHAAIAAVBg");
	this.shape_61.setTransform(182,135.6,2.015,2.015);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.lf(["#FFFFFF","#F0F8FD"],[0,1],53.1,-93,53.1,41.6).s().p("AlvmAILVAEIAKE5IraHEg");
	this.shape_62.setTransform(74.9,187.5,2.015,2.015);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.shape_7},{t:this.instance},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(-0.2,0,364.7,382.6), null);


// stage content:
(lib.virtualizedsm = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_280 = function() {
		if (!this.looped) this.looped = 1;
		if (this.looped++ < 3) {
			this.gotoAndPlay(192);
		
		} else {
			this.looped = 1;
			this.gotoAndPlay(282);
		
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(280).call(this.frame_280).wait(30));

	// fades
	this.instance = new lib.Symbol33();
	this.instance.parent = this;
	this.instance.setTransform(192.9,351.7,0.824,0.824,0,0,0,241.1,432.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:242.1,regY:433.1,x:193.7,y:352.5,alpha:0.982},0).wait(1).to({alpha:0.964},0).wait(1).to({alpha:0.945},0).wait(1).to({alpha:0.927},0).wait(1).to({alpha:0.909},0).wait(1).to({alpha:0.891},0).wait(1).to({alpha:0.873},0).wait(1).to({alpha:0.855},0).wait(1).to({alpha:0.836},0).wait(1).to({alpha:0.818},0).wait(1).to({alpha:0.8},0).wait(1).to({alpha:0.782},0).wait(1).to({alpha:0.764},0).wait(1).to({alpha:0.745},0).wait(1).to({alpha:0.727},0).wait(1).to({alpha:0.709},0).wait(1).to({alpha:0.691},0).wait(1).to({alpha:0.673},0).wait(1).to({alpha:0.655},0).wait(1).to({alpha:0.636},0).wait(1).to({alpha:0.618},0).wait(1).to({alpha:0.6},0).wait(1).to({alpha:0.582},0).wait(1).to({alpha:0.564},0).wait(1).to({alpha:0.545},0).wait(1).to({alpha:0.527},0).wait(1).to({alpha:0.509},0).wait(1).to({alpha:0.491},0).wait(1).to({alpha:0.473},0).wait(1).to({alpha:0.455},0).wait(1).to({alpha:0.436},0).wait(1).to({alpha:0.418},0).wait(1).to({alpha:0.4},0).wait(1).to({alpha:0.382},0).wait(1).to({alpha:0.364},0).wait(1).to({alpha:0.345},0).wait(1).to({alpha:0.327},0).wait(1).to({alpha:0.309},0).wait(1).to({alpha:0.291},0).wait(1).to({alpha:0.273},0).wait(1).to({alpha:0.255},0).wait(1).to({alpha:0.236},0).wait(1).to({alpha:0.218},0).wait(1).to({alpha:0.2},0).wait(1).to({alpha:0.182},0).wait(1).to({alpha:0.164},0).wait(1).to({alpha:0.145},0).wait(1).to({alpha:0.127},0).wait(1).to({alpha:0.109},0).wait(1).to({alpha:0.091},0).wait(1).to({alpha:0.073},0).wait(1).to({alpha:0.055},0).wait(1).to({alpha:0.036},0).wait(1).to({alpha:0.018},0).wait(1).to({alpha:0},0).wait(227).to({alpha:0.036},0).wait(1).to({alpha:0.071},0).wait(1).to({alpha:0.107},0).wait(1).to({alpha:0.143},0).wait(1).to({alpha:0.179},0).wait(1).to({alpha:0.214},0).wait(1).to({alpha:0.25},0).wait(1).to({alpha:0.286},0).wait(1).to({alpha:0.321},0).wait(1).to({alpha:0.357},0).wait(1).to({alpha:0.393},0).wait(1).to({alpha:0.429},0).wait(1).to({alpha:0.464},0).wait(1).to({alpha:0.5},0).wait(1).to({alpha:0.536},0).wait(1).to({alpha:0.571},0).wait(1).to({alpha:0.607},0).wait(1).to({alpha:0.643},0).wait(1).to({alpha:0.679},0).wait(1).to({alpha:0.714},0).wait(1).to({alpha:0.75},0).wait(1).to({alpha:0.786},0).wait(1).to({alpha:0.821},0).wait(1).to({alpha:0.857},0).wait(1).to({alpha:0.893},0).wait(1).to({alpha:0.929},0).wait(1).to({alpha:0.964},0).wait(1).to({alpha:1},0).wait(1));

	// text2
	this.instance_1 = new lib.Symbol10();
	this.instance_1.parent = this;
	this.instance_1.setTransform(331.9,403.7,0.518,0.518,0,0,0,80,526.2);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(101).to({_off:false},0).wait(1).to({regX:79.9,regY:495.2,x:331.8,y:387.6,alpha:0.077},0).wait(1).to({alpha:0.154},0).wait(1).to({alpha:0.231},0).wait(1).to({alpha:0.308},0).wait(1).to({alpha:0.385},0).wait(1).to({alpha:0.462},0).wait(1).to({alpha:0.538},0).wait(1).to({alpha:0.615},0).wait(1).to({alpha:0.692},0).wait(1).to({alpha:0.769},0).wait(1).to({alpha:0.846},0).wait(1).to({alpha:0.923},0).wait(1).to({alpha:1},0).wait(166).to({_off:true},1).wait(29));

	// text
	this.instance_2 = new lib.Symbol9();
	this.instance_2.parent = this;
	this.instance_2.setTransform(194.7,319.1,0.518,0.518,0,0,0,322,553.4);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(101).to({_off:false},0).wait(1).to({regX:45.5,regY:552.9,x:51.3,y:318.8,alpha:0.077},0).wait(1).to({alpha:0.154},0).wait(1).to({alpha:0.231},0).wait(1).to({alpha:0.308},0).wait(1).to({alpha:0.385},0).wait(1).to({alpha:0.462},0).wait(1).to({alpha:0.538},0).wait(1).to({alpha:0.615},0).wait(1).to({alpha:0.692},0).wait(1).to({alpha:0.769},0).wait(1).to({alpha:0.846},0).wait(1).to({alpha:0.923},0).wait(1).to({alpha:1},0).wait(166).to({_off:true},1).wait(29));

	// prog-all
	this.instance_3 = new lib.Symbol4();
	this.instance_3.parent = this;
	this.instance_3.setTransform(199.5,416.4,0.518,0.518,0,0,0,161.2,123.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(80).to({regX:161.1,regY:123.9,x:199.4,y:400.7},0).wait(1).to({y:384.8},0).wait(1).to({y:368.9},0).wait(1).to({y:353},0).wait(1).to({y:337.1},0).wait(1).to({y:321.2},0).wait(1).to({y:305.3},0).wait(1).to({y:289.4},0).wait(1).to({y:273.5},0).wait(1).to({y:257.6},0).wait(1).to({y:241.7},0).wait(1).to({y:225.8},0).wait(1).to({y:209.9},0).wait(1).to({y:194},0).wait(1).to({y:178.1},0).wait(1).to({y:162.2},0).wait(1).to({y:146.3},0).wait(1).to({y:130.4},0).wait(1).to({y:114.5},0).wait(1).to({y:98.6},0).wait(1).to({y:82.7},0).wait(50).to({_off:true},1).wait(159));

	// Layer 3
	this.instance_4 = new lib.drone1("synched",0);
	this.instance_4.parent = this;
	this.instance_4.setTransform(135.3,520.9,1.42,1.42,0,0,0,7.2,7.4);

	this.instance_5 = new lib.drone3("synched",0);
	this.instance_5.parent = this;
	this.instance_5.setTransform(283.7,524.2,1.441,1.441,0,0,0,13.5,9.5);

	this.instance_6 = new lib.drone3("synched",0);
	this.instance_6.parent = this;
	this.instance_6.setTransform(283.7,524.2,1.441,1.441,0,0,0,13.5,9.5);

	this.instance_7 = new lib.drone3("synched",0);
	this.instance_7.parent = this;
	this.instance_7.setTransform(283.7,524.2,1.441,1.441,0,0,0,13.5,9.5);

	this.instance_8 = new lib.car1("synched",0);
	this.instance_8.parent = this;
	this.instance_8.setTransform(280.5,605.6,1.084,1.084,0,0,0,7.8,8.2);

	this.instance_9 = new lib.drone2("synched",0);
	this.instance_9.parent = this;
	this.instance_9.setTransform(105.7,575,1.443,1.443,0,0,0,7.5,9.1);

	this.instance_10 = new lib.drone1("synched",0);
	this.instance_10.parent = this;
	this.instance_10.setTransform(135.3,520.9,1.42,1.42,0,0,0,7.2,7.4);

	this.instance_11 = new lib.drone1("synched",0);
	this.instance_11.parent = this;
	this.instance_11.setTransform(135.3,520.9,1.42,1.42,0,0,0,7.2,7.4);

	this.instance_12 = new lib.ped1("synched",0);
	this.instance_12.parent = this;
	this.instance_12.setTransform(232.5,646.2,1.03,1.03,0,0,0,7.2,7.2);

	this.instance_13 = new lib.ped3("synched",0);
	this.instance_13.parent = this;
	this.instance_13.setTransform(198.2,649.6,1.03,1.03,0,0,0,7.6,7.2);

	this.instance_14 = new lib.ped2("synched",0);
	this.instance_14.parent = this;
	this.instance_14.setTransform(193.8,628,1.03,1.03,0,0,0,7.6,7.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66AC5A").s().p("AARAeQgCgCAAgDQAAgIgGgGQgFgGgIAAIgVAAIgDAAQgJgEADgIQAGgRATgFQAEgCAFAAQAPAAAKALQALALAAAOQAAAOgJALQgCACgDAAIgBAAQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBAAAAgBg");
	this.shape.setTransform(263,644.2,1.155,1.155);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66AC5A").s().p("AgUBKIgDgJIgRAAQgHAAgFgFQgFgEAAgHIAAgWIgEgCQgIgCAAgJIABgFIALgYQAAghAcgTQARgLASAAIAAAAQAZAAATARQASASACAZQABAXgPATQAAABAAAAQgBABAAAAQAAABAAABQAAAAAAABIAKAgQACAHgGACQgHACgCgHIgKgkQgCgDABgDQABgDACgCQANgPgBgUQgBgUgPgOQgOgNgUAAIAAAAQgNgBgNAIQgYAQABAbIgBADIgLAYIAHACQAFACAAAFIAAAbQAAABAAAAQAAABABAAQAAABABAAQABAAAAAAIAWAAQAFAAACAFIAEANQACAGgHACIgCABQgFAAgBgFg");
	this.shape_1.setTransform(262.2,646.6,1.155,1.155);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#66AC5A").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_2.setTransform(262.3,646.6,1.155,1.155);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_3.setTransform(262.3,646.6,1.155,1.155);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#66AC5A").s().p("AgtBRQgHgBgEgEQgEgFAAgGIAAhLQAAgHAEgEQAEgEAHgBIAIAAIAAgPQAAgQALgLQALgMAPAAQAQAAALAMQALAMAAAPIAAAPIAIAAQAGABAFAEQAEAEAAAHIAABLQAAAGgEAFQgFAEgGABgAgKAQQgFAFAAAGQAAAGAFAEQAEAFAGAAQAGAAAFgFQAEgEAAgGQAAgGgEgFQgFgFgGAAQgGAAgEAFgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgJgHgIQgHgHgKAAQgJAAgHAHg");
	this.shape_4.setTransform(133.9,645.8,1.155,1.155);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#66AC5A").ss(0.6).p("Ah2AAQAAgwAjgjQAjgiAwAAQAxAAAjAiQAjAjAAAwQAAAxgjAjQgjAigxAAQgwAAgjgiQgjgjAAgxg");
	this.shape_5.setTransform(133.9,646.5,1.155,1.155);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhTBUQgjgjAAgxQAAgwAjgjQAjgiAwgBQAxABAjAiQAjAjAAAwQAAAxgjAjQgjAjgxgBQgwABgjgjg");
	this.shape_6.setTransform(133.9,646.5,1.155,1.155);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#221F20").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_7.setTransform(250.2,522.5,1.155,1.155);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_8.setTransform(250.2,541.7,1.155,1.155);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_9.setTransform(250.2,552.3,1.155,1.155);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_10.setTransform(260.4,546.1,1.155,1.155);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_11.setTransform(240.1,546.1,1.155,1.155);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#221F20").ss(0.4,1,1).p("AAbgPIg1Af");
	this.shape_12.setTransform(247.1,535,1.155,1.155);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f().s("#221F20").ss(0.4,0,1).p("AASgKIgjAV");
	this.shape_13.setTransform(248.1,531.1,1.155,1.155);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#221F20").ss(0.4,0,1).p("AASgKIgjAV");
	this.shape_14.setTransform(252.2,533.6,1.155,1.155);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#221F20").ss(0.4,0,1).p("AgRgKIAjAV");
	this.shape_15.setTransform(252.2,531.1,1.155,1.155);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#221F20").ss(0.4,0,1).p("AgRgKIAjAV");
	this.shape_16.setTransform(248.1,533.6,1.155,1.155);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#221F20").ss(0.4,1,1).p("AAagPIgzAf");
	this.shape_17.setTransform(253.2,538.7,1.155,1.155);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#221F20").ss(0.4,1,1).p("AgZgPIA0Af");
	this.shape_18.setTransform(253.2,535.1,1.155,1.155);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("#221F20").ss(0.4,1,1).p("AgagPIA1Af");
	this.shape_19.setTransform(247.1,538.7,1.155,1.155);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#221F20").ss(0.4,1,1).p("AAjgUIhFAp");
	this.shape_20.setTransform(246.2,538.9,1.155,1.155);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#221F20").ss(0.4,1,1).p("AAjgUIhFAp");
	this.shape_21.setTransform(254.2,543.8,1.155,1.155);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("#221F20").ss(0.4,1,1).p("AgigUIBFAp");
	this.shape_22.setTransform(254.2,538.9,1.155,1.155);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f().s("#221F20").ss(0.4,1,1).p("AgigUIBFAp");
	this.shape_23.setTransform(246.2,543.8,1.155,1.155);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f().s("#221F20").ss(0.4,1,1).p("AgrB/IAAj9IBXDH");
	this.shape_24.setTransform(255.2,537.6,1.155,1.155);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f().s("#221F20").ss(0.4,1,1).p("AAsB/IAAj9IhXDH");
	this.shape_25.setTransform(245.1,537.6,1.155,1.155);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAhcIiXBcICXBdICYhdg");
	this.shape_26.setTransform(250.2,546.2,1.155,1.155);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#4EA39A").s().p("AiXAAICXhcICYBcIiYBdg");
	this.shape_27.setTransform(250.2,546.2,1.155,1.155);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#221F20").ss(0.2,1,1).p("AhLhaICXBAIAAAZIiXBcg");
	this.shape_28.setTransform(258.9,549.3,1.155,1.155);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#1C4C41").s().p("AhLhaICXBAIAAAZIiXBcg");
	this.shape_29.setTransform(258.9,549.3,1.155,1.155);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#221F20").ss(0.2,1,1).p("ABMhRIiXAuIAAAZICXBcg");
	this.shape_30.setTransform(241.4,550.4,1.155,1.155);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#29685D").s().p("AhLgKIAAgZICXguIAACjg");
	this.shape_31.setTransform(241.4,550.4,1.155,1.155);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAhsIiwBsICwBsICxhsg");
	this.shape_32.setTransform(250.1,549.3,1.155,1.155);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#4EA39A").s().p("AiwAAICwhrICxBrIixBtg");
	this.shape_33.setTransform(250.1,549.3,1.155,1.155);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#221F20").ss(0.2,1,1).p("AhXhsICvBUIAAAYIivBsg");
	this.shape_34.setTransform(260.4,552.2,1.155,1.155);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#1C4C41").s().p("AhXhsICvBUIAAAYIivBtg");
	this.shape_35.setTransform(260.4,552.2,1.155,1.155);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f().s("#221F20").ss(0.2,1,1).p("ABZhsIiwBUIAAAYICwBsg");
	this.shape_36.setTransform(239.9,552.2,1.155,1.155);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#29685D").s().p("AhYAAIAAgYICxhUIAADZg");
	this.shape_37.setTransform(239.9,552.2,1.155,1.155);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#8FC9C3").s().p("AgLiGIAXgNIAAEZIgXAPg");
	this.shape_38.setTransform(268.2,574.2,1.155,1.155);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEaIgVAOg");
	this.shape_39.setTransform(264.4,576.4,1.155,1.155);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEbIgVANg");
	this.shape_40.setTransform(260.5,578.9,1.155,1.155);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#8FC9C3").s().p("AgLiFIAXgPIAAEbIgXANg");
	this.shape_41.setTransform(256.6,581.4,1.155,1.155);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#8FC9C3").s().p("AgKiGIAVgOIAAEbIgVANg");
	this.shape_42.setTransform(252.8,583.8,1.155,1.155);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEbIgVANg");
	this.shape_43.setTransform(272.1,571.9,1.155,1.155);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#8FC9C3").s().p("AgLCGIAAkZIAXANIAAEbg");
	this.shape_44.setTransform(232.1,574.2,1.155,1.155);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#8FC9C3").s().p("AgKCGIAAkaIAVAPIAAEZg");
	this.shape_45.setTransform(235.9,576.4,1.155,1.155);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#8FC9C3").s().p("AgLCHIAAkbIAXAPIAAEZg");
	this.shape_46.setTransform(239.8,578.9,1.155,1.155);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#8FC9C3").s().p("AgLCHIAAkbIAXAPIAAEZg");
	this.shape_47.setTransform(243.6,581.4,1.155,1.155);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#8FC9C3").s().p("AgKCHIAAkbIAWAOIAAEag");
	this.shape_48.setTransform(247.5,583.8,1.155,1.155);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#8FC9C3").s().p("AgKCHIAAkbIAWAPIAAEZg");
	this.shape_49.setTransform(228.2,571.9,1.155,1.155);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqj9IAAF5IjTCCIAAl4g");
	this.shape_50.setTransform(262.4,581.5,1.155,1.155);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#1C4C41").s().p("Ahph7IDTiCIAAF4IjTCDg");
	this.shape_51.setTransform(262.4,581.5,1.155,1.155);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f().s("#221F20").ss(0.2,1,1).p("Ahpj9IAAF5IDTCCIAAl4g");
	this.shape_52.setTransform(237.9,581.5,1.155,1.155);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#29685D").s().p("AhpB7IAAl4IDTCCIAAF5g");
	this.shape_53.setTransform(237.9,581.5,1.155,1.155);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAiCIjUCCIDUCCIDViCg");
	this.shape_54.setTransform(250.2,552.2,1.155,1.155);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#4EA39A").s().p("AjTAAIDTiCIDVCCIjVCCg");
	this.shape_55.setTransform(250.2,552.2,1.155,1.155);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#BDE3F8").s().p("ABHBSIAAhNIAYAQIAABLgAAmA9IAAhLIAYAOIAABMgAAEApIAAhLIAZAPIAABLgAgcAVIAAhMIAZAPIAABMgAg9AAIAAhLIAYAPIAABLgAhegUIAAhLIAYAPIAABLg");
	this.shape_56.setTransform(211.9,574.1,1.155,1.155);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#BDE3F8").s().p("ABHBSIAAhNIAYAQIAABLgAAmA9IAAhKIAYANIAABMgAAEApIAAhLIAZAPIAABLgAgcAVIAAhMIAZAPIAABLgAg9AAIAAhLIAYAPIAABLgAhegUIAAhLIAYAOIAABNg");
	this.shape_57.setTransform(211.9,564.1,1.155,1.155);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f().s("#221F20").ss(0.2,1,1).p("AhpiMIDTCXIjTCCg");
	this.shape_58.setTransform(236.4,549.3,1.155,1.155);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#739D4E").s().p("AhpiMIDTCXIjTCCg");
	this.shape_59.setTransform(236.4,549.3,1.155,1.155);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqiMIjTCXIDTCCg");
	this.shape_60.setTransform(211.9,549.3,1.155,1.155);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#B5D38A").s().p("AhpALIDTiXIAAEZg");
	this.shape_61.setTransform(211.9,549.3,1.155,1.155);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqi/IAAD8IjTCDIAAj9g");
	this.shape_62.setTransform(236.4,572.7,1.155,1.155);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#618948").s().p("Ahpg9IDTiCIAAD8IjTCDg");
	this.shape_63.setTransform(236.4,572.7,1.155,1.155);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f().s("#221F20").ss(0.2,1,1).p("Ahpi/IAAD8IDTCDIAAj9g");
	this.shape_64.setTransform(211.9,572.7,1.155,1.155);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#87B052").s().p("AhpA9IAAj8IDTCCIAAD9g");
	this.shape_65.setTransform(211.9,572.7,1.155,1.155);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#4EA39A").s().p("AjUAAIDUiBIDUCBIjUCCg");
	this.shape_66.setTransform(224.1,550.5,1.155,1.155);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#98D2DF").s().p("AhfgTIAAhNIC/B0IAABNg");
	this.shape_67.setTransform(185.9,558.5,1.155,1.155);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#98D2DF").s().p("AhfgTIAAhMIC/B0IAABLg");
	this.shape_68.setTransform(185.9,548.2,1.155,1.155);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#98D2DF").s().p("AhfgTIAAhNIC/B0IAABNg");
	this.shape_69.setTransform(185.9,538,1.155,1.155);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#5FBFD3").s().p("AheAVIC9h0IAABLIi9B0g");
	this.shape_70.setTransform(210.4,538.3,1.155,1.155);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqjvIAAFdIjTCCIAAldg");
	this.shape_71.setTransform(210.4,551.4,1.155,1.155);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#457B44").s().p("AhphtIDTiCIAAFcIjTCDg");
	this.shape_72.setTransform(210.4,551.4,1.155,1.155);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f().s("#221F20").ss(0.2,1,1).p("AhpjvIAAFdIDTCCIAAldg");
	this.shape_73.setTransform(185.9,551.4,1.155,1.155);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#4E8C4C").s().p("AhpBtIAAlcIDTCCIAAFdg");
	this.shape_74.setTransform(185.9,551.4,1.155,1.155);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAiBIjTCBIDTCCIDUiCg");
	this.shape_75.setTransform(198.2,523.7,1.155,1.155);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#66AC5A").s().p("AjTAAIDTiBIDUCBIjUCCg");
	this.shape_76.setTransform(198.2,523.7,1.155,1.155);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f().s("#221F20").ss(0.2,1,1).p("ABmhXIj1CWIArAZID1iWg");
	this.shape_77.setTransform(286.1,619.6,1.155,1.155);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#D1D8DB").s().p("AiQA/ID2iXIArAbIj2CWg");
	this.shape_78.setTransform(286.1,619.6,1.155,1.155);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#010202").s().p("AiQA/IAAgDID3iUIAqAYIAAADIj2CWg");
	this.shape_79.setTransform(286.1,619.8,1.155,1.155);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f().s("#221F20").ss(0.2,1,1).p("AjVmoInlEqIODInIHykyg");
	this.shape_80.setTransform(175.7,627,1.155,1.155);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#D1D8DB").s().p("Aq6h+IHlkqIOQIfInyEyg");
	this.shape_81.setTransform(175.7,627,1.155,1.155);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#010202").s().p("Aq6h+ICuhvIE3i7IOQIbIAAAEInyEyg");
	this.shape_82.setTransform(175.7,627.4,1.155,1.155);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f().s("#221F20").ss(0.2,1,1).p("AjhkaIj2CXIK5GeID2iWg");
	this.shape_83.setTransform(223.8,582.1,1.155,1.155);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#D1D8DB").s().p("AnXiDID2iXIK5GfIj2CWg");
	this.shape_84.setTransform(223.8,582.1,1.155,1.155);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#010202").s().p("AnXiDIAAgDID2iUIK5GcIAAACIj2CXg");
	this.shape_85.setTransform(223.8,582.4,1.155,1.155);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#949598").s().p("AuDAAIODonIOEInIuEIog");
	this.shape_86.setTransform(198.9,612.7,1.155,1.155);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#221F20").s().p("AuDAAIAAhBIODnmIOEHmIAABBIuEIog");
	this.shape_87.setTransform(198.9,620.3,1.155,1.155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).to({state:[]},151).wait(159));

	// lower panel mask
	this.instance_15 = new lib.Symbol31();
	this.instance_15.parent = this;
	this.instance_15.setTransform(197.4,550.8,0.824,0.824,0,0,0,112.7,42.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({_off:true},32).wait(278));

	// Layer 7
	this.instance_16 = new lib.Symbol10();
	this.instance_16.parent = this;
	this.instance_16.setTransform(332,403.7,0.518,0.518,0,0,0,80.2,526.5);

	this.instance_17 = new lib.Symbol9();
	this.instance_17.parent = this;
	this.instance_17.setTransform(194.7,319.1,0.518,0.518,0,0,0,322.1,553.5);

	this.instance_18 = new lib.Symbol4();
	this.instance_18.parent = this;
	this.instance_18.setTransform(199.4,82.6,0.518,0.518,0,0,0,161.2,123.7);

	this.instance_19 = new lib.drone1("synched",0);
	this.instance_19.parent = this;
	this.instance_19.setTransform(135.3,520.9,1.42,1.42,0,0,0,7.2,7.4);

	this.instance_20 = new lib.drone3("synched",0);
	this.instance_20.parent = this;
	this.instance_20.setTransform(283.7,524.2,1.441,1.441,0,0,0,13.5,9.5);

	this.instance_21 = new lib.drone3("synched",0);
	this.instance_21.parent = this;
	this.instance_21.setTransform(283.7,524.2,1.441,1.441,0,0,0,13.5,9.5);

	this.instance_22 = new lib.drone3("synched",0);
	this.instance_22.parent = this;
	this.instance_22.setTransform(283.7,524.2,1.441,1.441,0,0,0,13.5,9.5);

	this.instance_23 = new lib.car1("synched",0);
	this.instance_23.parent = this;
	this.instance_23.setTransform(280.5,605.6,1.084,1.084,0,0,0,7.8,8.2);

	this.instance_24 = new lib.drone2("synched",0);
	this.instance_24.parent = this;
	this.instance_24.setTransform(105.7,575,1.443,1.443,0,0,0,7.5,9.1);

	this.instance_25 = new lib.drone1("synched",0);
	this.instance_25.parent = this;
	this.instance_25.setTransform(135.3,520.9,1.42,1.42,0,0,0,7.2,7.4);

	this.instance_26 = new lib.drone1("synched",0);
	this.instance_26.parent = this;
	this.instance_26.setTransform(135.3,520.9,1.42,1.42,0,0,0,7.2,7.4);

	this.instance_27 = new lib.ped1("synched",0);
	this.instance_27.parent = this;
	this.instance_27.setTransform(232.5,646.2,1.03,1.03,0,0,0,7.2,7.2);

	this.instance_28 = new lib.ped3("synched",0);
	this.instance_28.parent = this;
	this.instance_28.setTransform(198.2,649.6,1.03,1.03,0,0,0,7.6,7.2);

	this.instance_29 = new lib.ped2("synched",0);
	this.instance_29.parent = this;
	this.instance_29.setTransform(193.8,628,1.03,1.03,0,0,0,7.6,7.2);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#66AC5A").s().p("AARAeQgCgCAAgDQAAgIgGgGQgFgGgIAAIgVAAIgDAAQgJgEADgIQAGgRATgFQAEgCAFAAQAPAAAKALQALALAAAOQAAAOgJALQgCACgDAAIgBAAQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBAAAAgBg");
	this.shape_88.setTransform(263,644.2,1.155,1.155);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#66AC5A").s().p("AgUBKIgDgJIgRAAQgHAAgFgFQgFgEAAgHIAAgWIgEgCQgIgCAAgJIABgFIALgYQAAghAcgTQARgLASAAIAAAAQAZAAATARQASASACAZQABAXgPATQAAABAAAAQgBABAAAAQAAABAAABQAAAAAAABIAKAgQACAHgGACQgHACgCgHIgKgkQgCgDABgDQABgDACgCQANgPgBgUQgBgUgPgOQgOgNgUAAIAAAAQgNgBgNAIQgYAQABAbIgBADIgLAYIAHACQAFACAAAFIAAAbQAAABAAAAQAAABABAAQAAABABAAQABAAAAAAIAWAAQAFAAACAFIAEANQACAGgHACIgCABQgFAAgBgFg");
	this.shape_89.setTransform(262.2,646.6,1.155,1.155);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f().s("#66AC5A").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_90.setTransform(262.3,646.6,1.155,1.155);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_91.setTransform(262.3,646.6,1.155,1.155);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#66AC5A").s().p("AgtBRQgHgBgEgEQgEgFAAgGIAAhLQAAgHAEgEQAEgEAHgBIAIAAIAAgPQAAgQALgLQALgMAPAAQAQAAALAMQALAMAAAPIAAAPIAIAAQAGABAFAEQAEAEAAAHIAABLQAAAGgEAFQgFAEgGABgAgKAQQgFAFAAAGQAAAGAFAEQAEAFAGAAQAGAAAFgFQAEgEAAgGQAAgGgEgFQgFgFgGAAQgGAAgEAFgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgJgHgIQgHgHgKAAQgJAAgHAHg");
	this.shape_92.setTransform(133.9,645.8,1.155,1.155);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f().s("#66AC5A").ss(0.6).p("Ah2AAQAAgwAjgjQAjgiAwAAQAxAAAjAiQAjAjAAAwQAAAxgjAjQgjAigxAAQgwAAgjgiQgjgjAAgxg");
	this.shape_93.setTransform(133.9,646.5,1.155,1.155);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#FFFFFF").s().p("AhTBUQgjgjAAgxQAAgwAjgjQAjgiAwgBQAxABAjAiQAjAjAAAwQAAAxgjAjQgjAjgxgBQgwABgjgjg");
	this.shape_94.setTransform(133.9,646.5,1.155,1.155);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#221F20").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_95.setTransform(250.2,522.5,1.155,1.155);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_96.setTransform(250.2,541.7,1.155,1.155);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_97.setTransform(250.2,552.3,1.155,1.155);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_98.setTransform(260.4,546.1,1.155,1.155);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_99.setTransform(240.1,546.1,1.155,1.155);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f().s("#221F20").ss(0.4,1,1).p("AAbgPIg1Af");
	this.shape_100.setTransform(247.1,535,1.155,1.155);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f().s("#221F20").ss(0.4,0,1).p("AASgKIgjAV");
	this.shape_101.setTransform(248.1,531.1,1.155,1.155);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f().s("#221F20").ss(0.4,0,1).p("AASgKIgjAV");
	this.shape_102.setTransform(252.2,533.6,1.155,1.155);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f().s("#221F20").ss(0.4,0,1).p("AgRgKIAjAV");
	this.shape_103.setTransform(252.2,531.1,1.155,1.155);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f().s("#221F20").ss(0.4,0,1).p("AgRgKIAjAV");
	this.shape_104.setTransform(248.1,533.6,1.155,1.155);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f().s("#221F20").ss(0.4,1,1).p("AAagPIgzAf");
	this.shape_105.setTransform(253.2,538.7,1.155,1.155);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f().s("#221F20").ss(0.4,1,1).p("AgZgPIA0Af");
	this.shape_106.setTransform(253.2,535.1,1.155,1.155);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f().s("#221F20").ss(0.4,1,1).p("AgagPIA1Af");
	this.shape_107.setTransform(247.1,538.7,1.155,1.155);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f().s("#221F20").ss(0.4,1,1).p("AAjgUIhFAp");
	this.shape_108.setTransform(246.2,538.9,1.155,1.155);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f().s("#221F20").ss(0.4,1,1).p("AAjgUIhFAp");
	this.shape_109.setTransform(254.2,543.8,1.155,1.155);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f().s("#221F20").ss(0.4,1,1).p("AgigUIBFAp");
	this.shape_110.setTransform(254.2,538.9,1.155,1.155);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f().s("#221F20").ss(0.4,1,1).p("AgigUIBFAp");
	this.shape_111.setTransform(246.2,543.8,1.155,1.155);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f().s("#221F20").ss(0.4,1,1).p("AgrB/IAAj9IBXDH");
	this.shape_112.setTransform(255.2,537.6,1.155,1.155);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f().s("#221F20").ss(0.4,1,1).p("AAsB/IAAj9IhXDH");
	this.shape_113.setTransform(245.1,537.6,1.155,1.155);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAhcIiXBcICXBdICYhdg");
	this.shape_114.setTransform(250.2,546.2,1.155,1.155);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#4EA39A").s().p("AiXAAICXhcICYBcIiYBdg");
	this.shape_115.setTransform(250.2,546.2,1.155,1.155);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f().s("#221F20").ss(0.2,1,1).p("AhLhaICXBAIAAAZIiXBcg");
	this.shape_116.setTransform(258.9,549.3,1.155,1.155);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#1C4C41").s().p("AhLhaICXBAIAAAZIiXBcg");
	this.shape_117.setTransform(258.9,549.3,1.155,1.155);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f().s("#221F20").ss(0.2,1,1).p("ABMhRIiXAuIAAAZICXBcg");
	this.shape_118.setTransform(241.4,550.4,1.155,1.155);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#29685D").s().p("AhLgKIAAgZICXguIAACjg");
	this.shape_119.setTransform(241.4,550.4,1.155,1.155);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAhsIiwBsICwBsICxhsg");
	this.shape_120.setTransform(250.1,549.3,1.155,1.155);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#4EA39A").s().p("AiwAAICwhrICxBrIixBtg");
	this.shape_121.setTransform(250.1,549.3,1.155,1.155);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f().s("#221F20").ss(0.2,1,1).p("AhXhsICvBUIAAAYIivBsg");
	this.shape_122.setTransform(260.4,552.2,1.155,1.155);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#1C4C41").s().p("AhXhsICvBUIAAAYIivBtg");
	this.shape_123.setTransform(260.4,552.2,1.155,1.155);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f().s("#221F20").ss(0.2,1,1).p("ABZhsIiwBUIAAAYICwBsg");
	this.shape_124.setTransform(239.9,552.2,1.155,1.155);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#29685D").s().p("AhYAAIAAgYICxhUIAADZg");
	this.shape_125.setTransform(239.9,552.2,1.155,1.155);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#8FC9C3").s().p("AgLiGIAXgNIAAEZIgXAPg");
	this.shape_126.setTransform(268.2,574.2,1.155,1.155);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEaIgVAOg");
	this.shape_127.setTransform(264.4,576.4,1.155,1.155);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEbIgVANg");
	this.shape_128.setTransform(260.5,578.9,1.155,1.155);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#8FC9C3").s().p("AgLiFIAXgPIAAEbIgXANg");
	this.shape_129.setTransform(256.6,581.4,1.155,1.155);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#8FC9C3").s().p("AgKiGIAVgOIAAEbIgVANg");
	this.shape_130.setTransform(252.8,583.8,1.155,1.155);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEbIgVANg");
	this.shape_131.setTransform(272.1,571.9,1.155,1.155);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#8FC9C3").s().p("AgLCGIAAkZIAXANIAAEbg");
	this.shape_132.setTransform(232.1,574.2,1.155,1.155);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#8FC9C3").s().p("AgKCGIAAkaIAVAPIAAEZg");
	this.shape_133.setTransform(235.9,576.4,1.155,1.155);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#8FC9C3").s().p("AgLCHIAAkbIAXAPIAAEZg");
	this.shape_134.setTransform(239.8,578.9,1.155,1.155);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#8FC9C3").s().p("AgLCHIAAkbIAXAPIAAEZg");
	this.shape_135.setTransform(243.6,581.4,1.155,1.155);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#8FC9C3").s().p("AgKCHIAAkbIAWAOIAAEag");
	this.shape_136.setTransform(247.5,583.8,1.155,1.155);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#8FC9C3").s().p("AgKCHIAAkbIAWAPIAAEZg");
	this.shape_137.setTransform(228.2,571.9,1.155,1.155);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqj9IAAF5IjTCCIAAl4g");
	this.shape_138.setTransform(262.4,581.5,1.155,1.155);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#1C4C41").s().p("Ahph7IDTiCIAAF4IjTCDg");
	this.shape_139.setTransform(262.4,581.5,1.155,1.155);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f().s("#221F20").ss(0.2,1,1).p("Ahpj9IAAF5IDTCCIAAl4g");
	this.shape_140.setTransform(237.9,581.5,1.155,1.155);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#29685D").s().p("AhpB7IAAl4IDTCCIAAF5g");
	this.shape_141.setTransform(237.9,581.5,1.155,1.155);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAiCIjUCCIDUCCIDViCg");
	this.shape_142.setTransform(250.2,552.2,1.155,1.155);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#4EA39A").s().p("AjTAAIDTiCIDVCCIjVCCg");
	this.shape_143.setTransform(250.2,552.2,1.155,1.155);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#BDE3F8").s().p("ABHBSIAAhNIAYAQIAABLgAAmA9IAAhLIAYAOIAABMgAAEApIAAhLIAZAPIAABLgAgcAVIAAhMIAZAPIAABMgAg9AAIAAhLIAYAPIAABLgAhegUIAAhLIAYAPIAABLg");
	this.shape_144.setTransform(211.9,574.1,1.155,1.155);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#BDE3F8").s().p("ABHBSIAAhNIAYAQIAABLgAAmA9IAAhKIAYANIAABMgAAEApIAAhLIAZAPIAABLgAgcAVIAAhMIAZAPIAABLgAg9AAIAAhLIAYAPIAABLgAhegUIAAhLIAYAOIAABNg");
	this.shape_145.setTransform(211.9,564.1,1.155,1.155);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f().s("#221F20").ss(0.2,1,1).p("AhpiMIDTCXIjTCCg");
	this.shape_146.setTransform(236.4,549.3,1.155,1.155);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#739D4E").s().p("AhpiMIDTCXIjTCCg");
	this.shape_147.setTransform(236.4,549.3,1.155,1.155);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqiMIjTCXIDTCCg");
	this.shape_148.setTransform(211.9,549.3,1.155,1.155);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#B5D38A").s().p("AhpALIDTiXIAAEZg");
	this.shape_149.setTransform(211.9,549.3,1.155,1.155);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqi/IAAD8IjTCDIAAj9g");
	this.shape_150.setTransform(236.4,572.7,1.155,1.155);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#618948").s().p("Ahpg9IDTiCIAAD8IjTCDg");
	this.shape_151.setTransform(236.4,572.7,1.155,1.155);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f().s("#221F20").ss(0.2,1,1).p("Ahpi/IAAD8IDTCDIAAj9g");
	this.shape_152.setTransform(211.9,572.7,1.155,1.155);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#87B052").s().p("AhpA9IAAj8IDTCCIAAD9g");
	this.shape_153.setTransform(211.9,572.7,1.155,1.155);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#4EA39A").s().p("AjUAAIDUiBIDUCBIjUCCg");
	this.shape_154.setTransform(224.1,550.5,1.155,1.155);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#98D2DF").s().p("AhfgTIAAhNIC/B0IAABNg");
	this.shape_155.setTransform(185.9,558.5,1.155,1.155);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#98D2DF").s().p("AhfgTIAAhMIC/B0IAABLg");
	this.shape_156.setTransform(185.9,548.2,1.155,1.155);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#98D2DF").s().p("AhfgTIAAhNIC/B0IAABNg");
	this.shape_157.setTransform(185.9,538,1.155,1.155);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#5FBFD3").s().p("AheAVIC9h0IAABLIi9B0g");
	this.shape_158.setTransform(210.4,538.3,1.155,1.155);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqjvIAAFdIjTCCIAAldg");
	this.shape_159.setTransform(210.4,551.4,1.155,1.155);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#457B44").s().p("AhphtIDTiCIAAFcIjTCDg");
	this.shape_160.setTransform(210.4,551.4,1.155,1.155);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f().s("#221F20").ss(0.2,1,1).p("AhpjvIAAFdIDTCCIAAldg");
	this.shape_161.setTransform(185.9,551.4,1.155,1.155);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#4E8C4C").s().p("AhpBtIAAlcIDTCCIAAFdg");
	this.shape_162.setTransform(185.9,551.4,1.155,1.155);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAiBIjTCBIDTCCIDUiCg");
	this.shape_163.setTransform(198.2,523.7,1.155,1.155);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#66AC5A").s().p("AjTAAIDTiBIDUCBIjUCCg");
	this.shape_164.setTransform(198.2,523.7,1.155,1.155);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f().s("#221F20").ss(0.2,1,1).p("ABmhXIj1CWIArAZID1iWg");
	this.shape_165.setTransform(286.1,619.6,1.155,1.155);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#D1D8DB").s().p("AiQA/ID2iXIArAbIj2CWg");
	this.shape_166.setTransform(286.1,619.6,1.155,1.155);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#010202").s().p("AiQA/IAAgDID3iUIAqAYIAAADIj2CWg");
	this.shape_167.setTransform(286.1,619.8,1.155,1.155);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f().s("#221F20").ss(0.2,1,1).p("AjVmoInlEqIODInIHykyg");
	this.shape_168.setTransform(175.7,627,1.155,1.155);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#D1D8DB").s().p("Aq6h+IHlkqIOQIfInyEyg");
	this.shape_169.setTransform(175.7,627,1.155,1.155);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#010202").s().p("Aq6h+ICuhvIE3i7IOQIbIAAAEInyEyg");
	this.shape_170.setTransform(175.7,627.4,1.155,1.155);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f().s("#221F20").ss(0.2,1,1).p("AjhkaIj2CXIK5GeID2iWg");
	this.shape_171.setTransform(223.8,582.1,1.155,1.155);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#D1D8DB").s().p("AnXiDID2iXIK5GfIj2CWg");
	this.shape_172.setTransform(223.8,582.1,1.155,1.155);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#010202").s().p("AnXiDIAAgDID2iUIK5GcIAAACIj2CXg");
	this.shape_173.setTransform(223.8,582.4,1.155,1.155);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#949598").s().p("AuDAAIODonIOEInIuEIog");
	this.shape_174.setTransform(198.9,612.7,1.155,1.155);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#221F20").s().p("AuDAAIAAhBIODnmIOEHmIAABBIuEIog");
	this.shape_175.setTransform(198.9,620.3,1.155,1.155);

	this.instance_30 = new lib.node("synched",0);
	this.instance_30.parent = this;
	this.instance_30.setTransform(136.5,165.2,1.026,1.026,0,0,0,7.8,9.8);

	this.instance_31 = new lib.Symbol5();
	this.instance_31.parent = this;
	this.instance_31.setTransform(200.7,224.7,0.518,0.518,0,0,0,182,191.2);

	this.instance_32 = new lib.Symbol6();
	this.instance_32.parent = this;
	this.instance_32.setTransform(200,390.7,0.518,0.518,0,0,0,184.8,194.8);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f().s("#000000").ss(7,1,1).p("AmqEDINVoF");
	this.shape_176.setTransform(249.1,649.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_176},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]},281).wait(29));

	// conn-all-ball
	this.instance_33 = new lib.node("synched",0);
	this.instance_33.parent = this;
	this.instance_33.setTransform(136.5,527.1,1.026,1.026,0,0,0,7.8,9.9);
	this.instance_33._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(79).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:135,y:507},0).wait(1).to({y:490.5},0).wait(1).to({y:474.1},0).wait(1).to({y:457.6},0).wait(1).to({y:441.2},0).wait(1).to({y:424.8},0).wait(1).to({y:408.3},0).wait(1).to({y:391.8},0).wait(1).to({y:375.4},0).wait(1).to({y:358.9},0).wait(1).to({y:342.5},0).wait(1).to({y:326},0).wait(1).to({y:309.6},0).wait(1).to({y:293.1},0).wait(1).to({y:276.7},0).wait(1).to({y:260.2},0).wait(1).to({y:243.8},0).wait(1).to({y:227.3},0).wait(1).to({y:210.9},0).wait(1).to({y:194.4},0).wait(1).to({y:178},0).wait(1).to({y:161.5},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).to({_off:true},1).wait(159));

	// conn-all
	this.instance_34 = new lib.Symbol5();
	this.instance_34.parent = this;
	this.instance_34.setTransform(200.7,577.2,0.518,0.518,0,0,0,182,191.2);
	this.instance_34._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(79).to({_off:false},0).wait(1).to({regY:191.3,y:561.2},0).wait(1).to({y:545.2},0).wait(1).to({y:529.2},0).wait(1).to({y:513.1},0).wait(1).to({y:497.1},0).wait(1).to({y:481.1},0).wait(1).to({y:465.1},0).wait(1).to({y:449},0).wait(1).to({y:433},0).wait(1).to({y:417},0).wait(1).to({y:400.9},0).wait(1).to({y:384.9},0).wait(1).to({y:368.9},0).wait(1).to({y:352.9},0).wait(1).to({y:336.9},0).wait(1).to({y:320.8},0).wait(1).to({y:304.8},0).wait(1).to({y:288.8},0).wait(1).to({y:272.7},0).wait(1).to({y:256.7},0).wait(1).to({y:240.7},0).wait(1).to({y:224.6},0).wait(49).to({_off:true},1).wait(159));

	// virtual-all
	this.instance_35 = new lib.Symbol6();
	this.instance_35.parent = this;
	this.instance_35.setTransform(199,577.4,0.518,0.518,0,0,0,184.8,194.7);
	this.instance_35._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(79).to({_off:false},0).wait(1).to({regX:184.6,regY:194.9,x:198.9,y:569},0).wait(1).to({y:560.5},0).wait(1).to({x:199,y:552},0).wait(1).to({y:543.5},0).wait(1).to({x:199.1,y:535},0).wait(1).to({y:526.5},0).wait(1).to({x:199.2,y:518.1},0).wait(1).to({y:509.6},0).wait(1).to({x:199.3,y:501.1},0).wait(1).to({y:492.6},0).wait(1).to({x:199.4,y:484.1},0).wait(1).to({y:475.6},0).wait(1).to({x:199.5,y:467.1},0).wait(1).to({y:458.6},0).wait(1).to({x:199.6,y:450.2},0).wait(1).to({y:441.7},0).wait(1).to({x:199.7,y:433.2},0).wait(1).to({y:424.7},0).wait(1).to({x:199.8,y:416.2},0).wait(1).to({y:407.7},0).wait(1).to({y:399.2},0).wait(1).to({x:199.9,y:390.7},0).wait(49).to({_off:true},1).wait(159));

	// con-l-and-b
	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#55A3D8").s().p("AAPAZQAAgIgGgGQgFgGgIAAIgVAAIgEgBQgDgBgCgDQgCgDACgEQAGgRASgGIAKgBQAOAAALALQALALAAAOQAAAOgJAKQgCADgDAAQgHAAAAgHg");
	this.shape_177.setTransform(258.8,285.6,1.045,1.045);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#55A3D8").s().p("AgUBKIgDgIIgRAAQgHAAgFgFQgFgFAAgHIAAgWIgEgCQgIgCAAgJIABgFIALgYQABgiAcgSQAPgLATAAQAZAAATASQASARACAZQABAYgPASIgBAFIALAhQACAHgHABQgHACgBgHIgLgjQgBgDABgEIACgFQAOgQgCgTQgBgUgOgNQgPgOgUAAQgOAAgMAHQgXAQAAAcIgBADIgLAXIAHACQAFACAAAFIAAAbQAAAAAAABQAAABABAAQAAABABAAQAAAAABAAIAWAAQAGAAABAFIAEANQACAHgHACIgCAAQgEAAgCgFg");
	this.shape_178.setTransform(258.1,287.7,1.045,1.045);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f().s("#55A3D8").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAjAjAAAwQAAAxgjAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_179.setTransform(258.2,287.7,1.045,1.045);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#FFFFFF").s().p("AhTBUQgjgjABgxQgBgwAjgjQAjgiAwAAQAxAAAjAiQAiAjABAwQgBAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_180.setTransform(258.2,287.7,1.045,1.045);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#55A3D8").s().p("AgtBQQgGAAgFgEQgEgEAAgHIAAhLQAAgHAEgEQAFgFAGAAIAIAAIAAgPQAAgQALgLQALgLAPAAQAQAAALALQALALAAAQIAAAPIAIAAQAGAAAFAFQAEAEAAAHIAABLQAAAHgEAEQgFAEgGAAgAgKAQQgEAEAAAHQAAAGAEAFQAFAEAFAAQAGAAAFgEQAEgFAAgGQAAgHgEgEQgFgEgGAAQgFAAgFAEgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgKgHgHQgHgHgKAAQgJAAgHAHg");
	this.shape_181.setTransform(142,287,1.045,1.045);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f().s("#55A3D8").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_182.setTransform(142,287.6,1.045,1.045);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_183.setTransform(142,287.6,1.045,1.045);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177}]},151).to({state:[{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177}]},40).to({state:[]},90).wait(29));

	// drone1 conn
	this.instance_36 = new lib.node("synched",0);
	this.instance_36.parent = this;
	this.instance_36.setTransform(136.5,163.1,1.026,1.026,0,0,0,7.8,7.8);
	this.instance_36._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(151).to({_off:false},0).wait(40).to({scaleX:1.03,scaleY:1.03,y:165.1},0).wait(1).to({regX:6.4,regY:6.4,x:134.4,y:163.7},0).wait(1).to({x:133.7,y:163.8},0).wait(1).to({x:133,y:163.9},0).wait(1).to({x:132.4,y:164},0).wait(1).to({x:131.7,y:164.2},0).wait(1).to({x:131.1,y:164.3},0).wait(1).to({x:130.4,y:164.5},0).wait(1).to({x:129.7,y:164.6},0).wait(1).to({x:129.1,y:164.8},0).wait(1).to({x:128.5,y:165.1},0).wait(1).to({x:127.8,y:165.3},0).wait(1).to({x:127.2,y:165.6},0).wait(1).to({x:126.6,y:165.9},0).wait(1).to({x:126.1,y:166.3},0).wait(1).to({x:125.5,y:166.7},0).wait(1).to({x:125,y:167.1},0).wait(1).to({x:124.6,y:167.7},0).wait(1).to({x:124.3,y:168.3},0).wait(1).to({x:124,y:168.9},0).wait(1).to({x:123.9,y:169.5},0).wait(1).to({y:170.2},0).wait(1).to({x:124,y:170.9},0).wait(1).to({x:124.1,y:171.5},0).wait(1).to({x:123.6,y:172.7},0).wait(1).to({x:123.1,y:173.8},0).wait(1).to({x:122.7,y:174.9},0).wait(1).to({x:122.5,y:176.1},0).wait(1).to({y:177.3},0).wait(1).to({x:122.7,y:178.5},0).wait(1).to({x:123.4,y:179.5},0).wait(1).to({x:124.4,y:180.2},0).wait(1).to({x:125.5,y:180.5},0).wait(1).to({x:126.7,y:180.7},0).wait(1).to({x:127.9},0).wait(1).to({x:129.1},0).wait(1).to({x:130.3,y:180.5},0).wait(1).to({x:131.5,y:180.3},0).wait(1).to({x:132.3,y:180.4},0).wait(1).to({x:133},0).wait(1).to({x:133.7},0).wait(1).to({x:134.4},0).wait(1).to({x:135.1},0).wait(1).to({x:135.8,y:180.3},0).wait(1).to({x:136.5},0).wait(1).to({x:137.2,y:180.2},0).wait(1).to({x:137.8,y:180.1},0).wait(1).to({x:138.5,y:179.9},0).wait(1).to({x:139.2,y:179.8},0).wait(1).to({x:139.9,y:179.6},0).wait(1).to({x:140.5,y:179.3},0).wait(1).to({x:141.2,y:179.1},0).wait(1).to({x:141.8,y:178.7},0).wait(1).to({x:142.4,y:178.3},0).wait(1).to({x:143.4,y:176.7},0).wait(1).to({x:144.1,y:174.9},0).wait(1).to({x:144.5,y:173},0).wait(1).to({x:144.4,y:171.1},0).wait(1).to({x:143.8,y:169.2},0).wait(1).to({x:142.8,y:167.6},0).wait(1).to({x:141.4,y:166.3},0).wait(1).to({x:139.7,y:165.3},0).wait(1).to({x:138,y:164.4},0).wait(1).to({x:136.2,y:163.6},0).wait(1).to({x:134.7,y:162.7},0).wait(1).to({x:133.1,y:161.9},0).wait(1).to({x:131.4,y:161.2},0).wait(1).to({x:129.6,y:160.9},0).wait(1).to({x:127.8,y:160.8},0).wait(1).to({x:126,y:161},0).wait(1).to({x:124.3,y:161.5},0).wait(1).to({x:122.7,y:162.3},0).wait(1).to({x:121.2,y:163.3},0).wait(1).to({x:121.9,y:164.1},0).wait(1).to({x:122.7,y:164.8},0).wait(1).to({x:123.5,y:165.4},0).wait(1).to({x:124.4,y:166},0).wait(1).to({x:125.3,y:166.5},0).wait(1).to({x:126.2,y:166.9},0).wait(1).to({x:127.2,y:167.2},0).wait(1).to({x:128.2,y:167.4},0).wait(1).to({x:129.3},0).wait(1).to({x:130.3,y:167.3},0).wait(1).to({x:131.3,y:167},0).wait(1).to({x:132.2,y:166.6},0).wait(1).to({x:133.1,y:166.1},0).wait(1).to({x:134,y:165.5},0).wait(1).to({x:134.8,y:164.8},0).wait(1).to({x:135.5,y:164.1},0).wait(1).to({x:136.2,y:163.3},0).to({_off:true},1).wait(29));

	// drone2 con
	this.instance_37 = new lib.node("synched",0);
	this.instance_37.parent = this;
	this.instance_37.setTransform(116.6,226.5,1.03,1.03,0,0,0,7.5,7.5);
	this.instance_37._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(191).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:115,y:227.4},0).wait(1).to({x:114.6,y:229.3},0).wait(1).to({x:114.3,y:231.3},0).wait(1).to({x:114,y:233.3},0).wait(1).to({x:113.7,y:235.3},0).wait(1).to({x:113.5,y:237.2},0).wait(1).to({x:113.4,y:239.2},0).wait(1).to({x:113.3,y:241.2},0).wait(1).to({y:243.2},0).wait(1).to({y:245.2},0).wait(1).to({x:113.4,y:247.2},0).wait(1).to({x:113.6,y:249.2},0).wait(1).to({x:113.9,y:251.2},0).wait(1).to({x:114.2,y:253.2},0).wait(1).to({x:114.7,y:255.1},0).wait(1).to({x:115.2,y:257.1},0).wait(1).to({x:115.8,y:259},0).wait(1).to({x:116.5,y:260.8},0).wait(1).to({x:117.3,y:262.7},0).wait(1).to({x:118.2,y:264.5},0).wait(1).to({x:119.2,y:266.2},0).wait(1).to({x:120.3,y:267.9},0).wait(1).to({x:121.5,y:269.5},0).wait(1).to({x:122.8,y:271},0).wait(1).to({x:124.1,y:272.5},0).wait(1).to({x:125.5,y:273.9},0).wait(1).to({x:127,y:275.3},0).wait(1).to({x:128.5,y:276.5},0).wait(1).to({x:130.1,y:277.7},0).wait(1).to({x:131.8,y:278.9},0).wait(1).to({x:133.5,y:279.9},0).wait(1).to({x:135.2,y:280.9},0).wait(1).to({x:137,y:281.9},0).wait(1).to({x:138.8,y:282.7},0).wait(1).to({x:140.6,y:283.6},0).wait(1).to({x:142.5,y:284.3},0).wait(1).to({x:144.4,y:285},0).wait(1).to({x:146.2,y:285.7},0).wait(1).to({x:148.1,y:286.3},0).wait(1).to({x:150.1,y:286.8},0).wait(1).to({x:152,y:287.4},0).wait(1).to({x:153.9,y:287.9},0).wait(1).to({x:155.9,y:288.3},0).wait(1).to({x:158.4,y:287.2},0).wait(1).to({x:160.9,y:286},0).wait(1).to({x:163.3,y:284.7},0).wait(1).to({x:165.6,y:283.3},0).wait(1).to({x:167.8,y:281.6},0).wait(1).to({x:169.9,y:279.9},0).wait(1).to({x:171.8,y:277.9},0).wait(1).to({x:173.5,y:275.7},0).wait(1).to({x:174.9,y:273.4},0).wait(1).to({x:176,y:270.9},0).wait(1).to({x:176.8,y:268.3},0).wait(1).to({x:177.3,y:265.6},0).wait(1).to({x:177.4,y:262.9},0).wait(1).to({x:177.3,y:260.1},0).wait(1).to({x:176.9,y:257.4},0).wait(1).to({x:176.4,y:254.8},0).wait(1).to({x:175.6,y:252.1},0).wait(1).to({x:174.7,y:249.6},0).wait(1).to({x:173.6,y:247.1},0).wait(1).to({x:172.4,y:244.6},0).wait(1).to({x:171.1,y:242.2},0).wait(1).to({x:169.8,y:239.8},0).wait(1).to({x:168.3,y:237.4},0).wait(1).to({x:166.9,y:235.2},0).wait(1).to({x:165.3,y:233},0).wait(1).to({x:163.6,y:230.8},0).wait(1).to({x:161.9,y:228.7},0).wait(1).to({x:160,y:226.8},0).wait(1).to({x:158.1,y:224.9},0).wait(1).to({x:156,y:223.1},0).wait(1).to({x:153.8,y:221.6},0).wait(1).to({x:151.5,y:220.1},0).wait(1).to({x:149.1,y:218.9},0).wait(1).to({x:146.5,y:218},0).wait(1).to({x:143.9,y:217.3},0).wait(1).to({x:141.2,y:216.9},0).wait(1).to({x:138.5,y:216.7},0).wait(1).to({x:135.8,y:216.9},0).wait(1).to({x:133.1,y:217.2},0).wait(1).to({x:130.5,y:217.9},0).wait(1).to({x:127.9,y:218.7},0).wait(1).to({x:125.4,y:219.7},0).wait(1).to({x:122.9,y:220.8},0).wait(1).to({x:120.5,y:222.1},0).wait(1).to({x:118.2,y:223.5},0).wait(1).to({x:115.9,y:225},0).to({_off:true},1).wait(29));

	// drone2 con
	this.instance_38 = new lib.node("synched",0);
	this.instance_38.parent = this;
	this.instance_38.setTransform(116.9,229,1.144,1.144,0,0,0,8.2,9.9);
	this.instance_38._off = true;

	this.instance_39 = new lib.drone2("synched",0);
	this.instance_39.parent = this;
	this.instance_39.setTransform(105.9,575.1,1.443,1.443,0,0,0,7.7,9.2);
	this.instance_39._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:113.4,y:228.7},0).wait(1).to({x:112.2,y:232.6},0).wait(1).to({x:111.3,y:236.5},0).wait(1).to({x:110.9,y:240.5},0).wait(1).to({y:244.5},0).wait(1).to({x:111.6,y:248.4},0).wait(1).to({x:113.1,y:252.1},0).wait(1).to({x:115.3,y:255.5},0).wait(1).to({x:118,y:258.4},0).wait(1).to({x:121.1,y:260.9},0).wait(1).to({x:124.5,y:263.1},0).wait(1).to({x:128.1,y:264.9},0).wait(1).to({x:131.8,y:266.5},0).wait(1).to({x:134.9,y:267.7},0).wait(1).to({x:138,y:268.6},0).wait(1).to({x:141.3,y:269.1},0).wait(1).to({x:144.5},0).wait(1).to({x:147.7,y:268.5},0).wait(1).to({x:150.6,y:267.1},0).wait(1).to({x:153.1,y:265},0).wait(1).to({x:154.9,y:262.4},0).wait(1).to({x:156.3,y:259.4},0).wait(1).to({x:157.2,y:256.3},0).wait(1).to({x:157.8,y:253},0).wait(1).to({y:248},0).wait(1).to({x:157.3,y:243},0).wait(1).to({x:156.1,y:238.2},0).wait(1).to({x:154.1,y:233.6},0).wait(1).to({x:151.3,y:229.5},0).wait(1).to({x:147.7,y:226},0).wait(1).to({x:143.4,y:223.4},0).wait(1).to({x:138.8,y:221.5},0).wait(1).to({x:135.4,y:220.7},0).wait(1).to({x:132,y:220.4},0).wait(1).to({x:128.6,y:220.7},0).wait(1).to({x:125.3,y:221.4},0).wait(1).to({x:122,y:222.5},0).wait(1).to({x:118.8,y:223.7},0).wait(1).to({x:115.5,y:224.9},0).to({_off:true},1).wait(119));
	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(191).to({_off:false},0).wait(1).to({regX:15,regY:3.7,x:116,y:569.1},0).wait(1).to({x:115.6,y:571.1},0).wait(1).to({x:115.2,y:573},0).wait(1).to({x:114.9,y:575},0).wait(1).to({x:114.7,y:577},0).wait(1).to({x:114.5,y:579},0).wait(1).to({x:114.3,y:581},0).wait(1).to({y:583},0).wait(1).to({x:114.2,y:585},0).wait(1).to({x:114.3,y:587},0).wait(1).to({x:114.4,y:589},0).wait(1).to({x:114.6,y:591},0).wait(1).to({x:114.8,y:593},0).wait(1).to({x:115.2,y:594.9},0).wait(1).to({x:115.6,y:596.9},0).wait(1).to({x:116.1,y:598.8},0).wait(1).to({x:116.8,y:600.7},0).wait(1).to({x:117.5,y:602.6},0).wait(1).to({x:118.3,y:604.4},0).wait(1).to({x:119.2,y:606.2},0).wait(1).to({x:120.2,y:607.9},0).wait(1).to({x:121.3,y:609.6},0).wait(1).to({x:122.4,y:611.2},0).wait(1).to({x:123.7,y:612.8},0).wait(1).to({x:125.1,y:614.3},0).wait(1).to({x:126.5,y:615.7},0).wait(1).to({x:127.9,y:617},0).wait(1).to({x:129.5,y:618.3},0).wait(1).to({x:131.1,y:619.5},0).wait(1).to({x:132.7,y:620.6},0).wait(1).to({x:134.4,y:621.7},0).wait(1).to({x:136.2,y:622.7},0).wait(1).to({x:138,y:623.6},0).wait(1).to({x:139.8,y:624.5},0).wait(1).to({x:141.6,y:625.3},0).wait(1).to({x:143.4,y:626.1},0).wait(1).to({x:145.3,y:626.8},0).wait(1).to({x:147.2,y:627.4},0).wait(1).to({x:149.1,y:628},0).wait(1).to({x:151,y:628.6},0).wait(1).to({x:152.9,y:629.1},0).wait(1).to({x:154.9,y:629.6},0).wait(1).to({x:156.8,y:630},0).wait(1).to({x:159.4,y:629},0).wait(1).to({x:161.8,y:627.8},0).wait(1).to({x:164.2,y:626.5},0).wait(1).to({x:166.6,y:625},0).wait(1).to({x:168.8,y:623.4},0).wait(1).to({x:170.8,y:621.6},0).wait(1).to({x:172.7,y:619.7},0).wait(1).to({x:174.4,y:617.5},0).wait(1).to({x:175.8,y:615.2},0).wait(1).to({x:177,y:612.7},0).wait(1).to({x:177.8,y:610.1},0).wait(1).to({x:178.3,y:607.4},0).wait(1).to({x:178.4,y:604.7},0).wait(1).to({x:178.3,y:601.9},0).wait(1).to({x:177.9,y:599.2},0).wait(1).to({x:177.4,y:596.6},0).wait(1).to({x:176.6,y:593.9},0).wait(1).to({x:175.6,y:591.4},0).wait(1).to({x:174.6,y:588.9},0).wait(1).to({x:173.4,y:586.4},0).wait(1).to({x:172.1,y:584},0).wait(1).to({x:170.8,y:581.6},0).wait(1).to({x:169.3,y:579.2},0).wait(1).to({x:167.9,y:577},0).wait(1).to({x:166.3,y:574.8},0).wait(1).to({x:164.6,y:572.6},0).wait(1).to({x:162.9,y:570.5},0).wait(1).to({x:161,y:568.5},0).wait(1).to({x:159.1,y:566.7},0).wait(1).to({x:157,y:564.9},0).wait(1).to({x:154.8,y:563.3},0).wait(1).to({x:152.5,y:561.9},0).wait(1).to({x:150,y:560.7},0).wait(1).to({x:147.5,y:559.8},0).wait(1).to({x:144.9,y:559.1},0).wait(1).to({x:142.2,y:558.6},0).wait(1).to({x:139.5,y:558.5},0).wait(1).to({x:136.8,y:558.6},0).wait(1).to({x:134.1,y:559},0).wait(1).to({x:131.5,y:559.6},0).wait(1).to({x:128.9,y:560.4},0).wait(1).to({x:126.3,y:561.4},0).wait(1).to({x:123.9,y:562.6},0).wait(1).to({x:121.5,y:563.9},0).wait(1).to({x:119.2,y:565.3},0).wait(1).to({x:116.9,y:566.8},0).to({_off:true},1).wait(29));

	// ped2 con
	this.instance_40 = new lib.node("synched",0);
	this.instance_40.parent = this;
	this.instance_40.setTransform(192.8,268.2,1.03,1.03,0,0,0,7.2,7.2);
	this.instance_40._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_40).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:191.9,y:267.4},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.5,regY:7.2,x:192.7,y:268.3},0).to({_off:true},90).wait(29));

	// node mask
	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f().s("#B9C8CA").ss(1,1,1,3,true).p("AA8AAQAAAWgRAQQgSARgYAAQgZAAgSgRQgRgQAAgWQAAgWARgQQASgQAZAAQAYAAASAQQARAQAAAWg");
	this.shape_184.setTransform(187.2,223.5);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#FFFFFF").s().p("AlWDmQgSgQAAgXQAAgWASgQQARgQAaAAQAYAAASAQQARAQAAAWQAAAXgRAQQgSAQgYAAQgaAAgRgQgAhjCtQgRgPAAgXQAAgXARgQQASgQAZAAQAZAAARAQQARAQAAAXQAAAXgRAPQgRARgZgBQgZABgSgRgAECiYQgRgQAAgXQAAgWARgRQASgPAZAAQAZAAARAPQASARAAAWQAAAXgSAQQgRAQgZAAQgZAAgSgQg");
	this.shape_185.setTransform(217.3,204.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_185},{t:this.shape_184}]},151).to({state:[]},130).wait(29));

	// Layer 27
	this.instance_41 = new lib.Symbol15();
	this.instance_41.parent = this;
	this.instance_41.setTransform(244.9,185.4,0.548,0.51,-0.5,0,0,198.5,43.8);
	this.instance_41._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_41).wait(151).to({_off:false},0).wait(1).to({regX:94.6,regY:21,rotation:-0.7,x:187.7,y:174.4},0).wait(2).to({scaleX:0.55},0).wait(4).to({x:187.6,y:174.5},0).wait(1).to({scaleX:0.55,y:174.4},0).wait(4).to({x:187.5,y:174.5},0).wait(1).to({scaleX:0.55},0).wait(2).to({x:187.4},0).wait(1).to({scaleY:0.51,x:187.5},0).wait(1).to({x:187.4},0).wait(1).to({scaleX:0.55},0).wait(2).to({x:187.3},0).wait(2).to({rotation:-0.8},0).wait(1).to({scaleX:0.55},0).wait(2).to({x:187.2,y:174.6},0).wait(3).to({scaleX:0.55},0).wait(2).to({x:187.1},0).wait(3).to({scaleX:0.56},0).wait(1).to({x:187},0).wait(1).to({scaleY:0.51},0).wait(3).to({scaleX:0.56},0).wait(1).to({x:186.9},0).wait(2).to({rotation:-1.1,x:186.8,y:174.9},0).wait(1).to({rotation:-1.4,y:175.2},0).wait(1).to({scaleX:0.56,rotation:-1.6,x:186.7,y:175.5},0).wait(1).to({rotation:-1.9,y:175.8},0).wait(1).to({rotation:-2.2,x:186.6,y:176},0).wait(1).to({rotation:-2.5,x:186.5,y:176.3},0).wait(1).to({rotation:-2.7,x:186.4,y:176.6},0).wait(1).to({scaleX:0.56,scaleY:0.51,rotation:-2.8,x:186.2,y:176.7},0).wait(1).to({scaleX:0.56,scaleY:0.51,rotation:-2.9,x:185.9},0).wait(1).to({scaleX:0.56,scaleY:0.51,rotation:-3,x:185.7},0).wait(1).to({scaleX:0.57,scaleY:0.52,rotation:-3.1,x:185.4,y:176.8},0).wait(1).to({scaleX:0.57,scaleY:0.52,rotation:-3.2,x:185.1,y:176.9},0).wait(1).to({scaleX:0.57,scaleY:0.52,rotation:-3.3,x:184.8},0).wait(1).to({scaleX:0.57,scaleY:0.52,rotation:-3.4,x:184.6,y:177},0).wait(1).to({scaleX:0.58,scaleY:0.53,x:184.3},0).wait(1).to({scaleX:0.58,scaleY:0.53,rotation:-3.5,x:184,y:177.1},0).wait(1).to({scaleX:0.58,scaleY:0.53,rotation:-3.6,x:183.8},0).wait(1).to({scaleX:0.58,scaleY:0.53,rotation:-3.7,x:183.5,y:177.2},0).wait(1).to({scaleX:0.59,scaleY:0.53,rotation:-3.8,x:183.3,y:177.3},0).wait(1).to({scaleX:0.58,scaleY:0.53,rotation:-4.1,x:183.4,y:177.7},0).wait(1).to({scaleX:0.58,scaleY:0.52,rotation:-4.5,x:183.6,y:178.2},0).wait(1).to({scaleX:0.58,scaleY:0.52,rotation:-4.8,x:183.8,y:178.7},0).wait(1).to({scaleX:0.58,scaleY:0.51,rotation:-5.2,x:184,y:179.2},0).wait(1).to({scaleX:0.57,scaleY:0.51,rotation:-5.5,x:184.3,y:179.7},0).wait(1).to({scaleX:0.57,scaleY:0.5,rotation:-5.9,x:184.5,y:180.1},0).wait(1).to({scaleX:0.57,scaleY:0.5,rotation:-6.2,x:184.7,y:180.6},0).wait(1).to({scaleX:0.57,scaleY:0.49,rotation:-6.6,x:184.9,y:181},0).wait(1).to({scaleX:0.57,scaleY:0.48,rotation:-7,x:185.1,y:181.5},0).wait(1).to({scaleX:0.56,scaleY:0.48,rotation:-6.8,x:185.4},0).wait(1).to({scaleX:0.56,scaleY:0.47,rotation:-6.6,x:185.6,y:181.4},0).wait(1).to({scaleX:0.56,scaleY:0.47,rotation:-6.4,x:185.9,y:181.3},0).wait(1).to({scaleX:0.56,scaleY:0.46,rotation:-6.3,x:186.1},0).wait(1).to({scaleX:0.56,scaleY:0.46,rotation:-6.1,x:186.3,y:181.2},0).wait(1).to({scaleX:0.55,scaleY:0.45,rotation:-5.9,x:186.6,y:181.1},0).wait(1).to({scaleX:0.55,scaleY:0.45,rotation:-5.8,x:186.9,y:181},0).wait(1).to({scaleX:0.55,scaleY:0.44,rotation:-5.6,x:187.2},0).wait(1).to({scaleX:0.55,scaleY:0.43,rotation:-5.4,x:187.4,y:180.9},0).wait(1).to({scaleX:0.54,scaleY:0.43,rotation:-5.3,x:187.7,y:180.8},0).wait(1).to({scaleX:0.54,scaleY:0.42,rotation:-5.1,x:187.9},0).wait(1).to({scaleX:0.54,scaleY:0.42,rotation:-4.9,x:188.2,y:180.6},0).wait(1).to({scaleX:0.54,scaleY:0.42,rotation:-4.8,x:188.6},0).wait(1).to({scaleX:0.53,scaleY:0.41,rotation:-4.6,x:189,y:180.4},0).wait(1).to({scaleX:0.53,scaleY:0.41,rotation:-4.4,x:189.3},0).wait(1).to({scaleX:0.53,scaleY:0.4,rotation:-4.3,x:189.7,y:180.3},0).wait(1).to({scaleX:0.52,scaleY:0.4,rotation:-4.1,x:190,y:180.2},0).wait(1).to({scaleX:0.52,scaleY:0.4,rotation:-3.9,x:190.3,y:180.1},0).wait(1).to({scaleX:0.52,scaleY:0.39,rotation:-3.8,x:190.8,y:180},0).wait(1).to({scaleX:0.51,scaleY:0.39,rotation:-3.6,x:191.1,y:179.9},0).wait(1).to({scaleX:0.51,scaleY:0.38,rotation:-3.4,x:191.5,y:179.8},0).wait(1).to({scaleX:0.51,scaleY:0.38,rotation:-3.2,x:191.8,y:179.7},0).wait(1).to({scaleX:0.5,scaleY:0.38,rotation:-3.1,x:192.1,y:179.6},0).wait(1).to({scaleX:0.5,scaleY:0.37,rotation:-2.9,x:192.5},0).wait(1).to({scaleX:0.5,scaleY:0.37,rotation:-2.7,x:192.9,y:179.5},0).wait(1).to({scaleX:0.49,scaleY:0.36,rotation:-2.6,x:193.2,y:179.4},0).wait(1).to({scaleX:0.49,scaleY:0.36,rotation:-2.4,x:193.5,y:179.3},0).wait(1).to({scaleX:0.49,scaleY:0.36,rotation:-2.2,x:193.9,y:179.2},0).wait(1).to({scaleX:0.48,scaleY:0.35,rotation:-2.1,x:194.2},0).wait(1).to({scaleX:0.5,scaleY:0.36,rotation:-1.2,x:193.2,y:178.2},0).wait(1).to({scaleX:0.51,scaleY:0.37,rotation:-0.4,x:192.1,y:177.3},0).wait(1).to({scaleX:0.52,scaleY:0.38,rotation:0.4,x:191,y:176.2},0).wait(1).to({scaleX:0.53,scaleY:0.4,rotation:1.2,x:189.9,y:175.2},0).wait(1).to({scaleX:0.54,scaleY:0.4,rotation:1.5,x:189.3,y:174.7},0).wait(1).to({scaleX:0.54,scaleY:0.41,rotation:1.8,x:188.7,y:174.2},0).wait(1).to({scaleX:0.55,scaleY:0.42,rotation:2.1,x:188,y:173.7},0).wait(1).to({scaleX:0.56,scaleY:0.43,rotation:2.5,x:187.4,y:173.2},0).wait(1).to({scaleX:0.56,scaleY:0.43,rotation:2.8,x:186.8,y:172.6},0).wait(1).to({scaleX:0.57,scaleY:0.44,rotation:2.5,x:185.9,y:172.9},0).wait(1).to({scaleX:0.58,scaleY:0.44,rotation:2.2,x:185,y:173.1},0).wait(1).to({scaleX:0.59,scaleY:0.44,rotation:1.9,x:184,y:173.3},0).wait(1).to({scaleX:0.6,scaleY:0.44,rotation:1.6,x:183.1,y:173.5},0).wait(1).to({scaleX:0.61,scaleY:0.45,rotation:1.3,x:182.2,y:173.8},0).wait(1).to({scaleX:0.61,scaleY:0.45,rotation:1,x:181.3,y:174},0).wait(1).to({scaleX:0.61,scaleY:0.44,rotation:1.2,x:181.9,y:174.1},0).wait(1).to({scaleX:0.6,scaleY:0.42,rotation:1.4,x:182.5,y:174.2},0).wait(1).to({scaleX:0.6,scaleY:0.41,rotation:1.5,x:183,y:174.3},0).wait(1).to({scaleX:0.59,scaleY:0.4,rotation:1.7,x:183.6,y:174.4},0).wait(1).to({scaleX:0.59,scaleY:0.39,rotation:1.8,x:184.2,y:174.5},0).wait(1).to({scaleX:0.58,scaleY:0.38,rotation:2,x:184.7,y:174.6},0).wait(1).to({scaleX:0.58,scaleY:0.37,rotation:2.2,x:185.3,y:174.7},0).wait(1).to({scaleX:0.57,scaleY:0.36,rotation:2.3,x:185.9,y:174.8},0).wait(1).to({scaleX:0.57,scaleY:0.35,rotation:2.5,x:186.5,y:175},0).wait(1).to({scaleX:0.56,scaleY:0.34,rotation:2.6,x:186.6,y:174.9},0).wait(1).to({scaleX:0.56,scaleY:0.34,rotation:2.8,x:186.8,y:174.8},0).wait(1).to({scaleX:0.56,scaleY:0.34,rotation:3,x:187,y:174.7},0).wait(1).to({scaleX:0.56,scaleY:0.34,rotation:3.1,x:187.1,y:174.5},0).wait(1).to({scaleX:0.56,scaleY:0.33,rotation:3.3,x:187.3},0).wait(1).to({scaleX:0.56,scaleY:0.33,rotation:3.5,x:187.5,y:174.4},0).wait(1).to({scaleX:0.56,scaleY:0.33,rotation:3.6,x:187.6,y:174.2},0).wait(1).to({scaleX:0.56,scaleY:0.33,rotation:3.8,x:187.8},0).to({_off:true},1).wait(29));

	// line 2
	this.instance_42 = new lib.Symbol16();
	this.instance_42.parent = this;
	this.instance_42.setTransform(186.2,222.3,0.565,0.534,-0.2,0,0,91.2,105.5);
	this.instance_42._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(151).to({_off:false},0).wait(1).to({regX:42.5,regY:49,scaleX:0.57,rotation:-0.3,x:158.5,y:192.2},0).wait(1).to({x:158.4},0).wait(2).to({scaleX:0.57},0).wait(3).to({scaleX:0.57,x:158.3},0).wait(1).to({x:158.4},0).wait(1).to({x:158.3},0).wait(1).to({scaleX:0.57,scaleY:0.54},0).wait(4).to({scaleX:0.57},0).wait(3).to({scaleX:0.57,x:158.2},0).wait(3).to({scaleX:0.57,scaleY:0.54},0).wait(2).to({x:158.1},0).wait(1).to({scaleX:0.57,x:158.2,y:192.1},0).wait(1).to({x:158.1},0).wait(2).to({scaleX:0.57},0).wait(3).to({x:158},0).wait(1).to({scaleX:0.57,scaleY:0.54},0).wait(3).to({scaleX:0.58},0).wait(2).to({x:157.9,y:192},0).wait(1).to({scaleX:0.58},0).wait(2).to({y:192.1},0).wait(1).to({scaleX:0.58},0).wait(1).to({scaleY:0.54,x:157.8,y:192},0).wait(1).to({rotation:-0.8,x:157.5,y:192.3},0).wait(1).to({rotation:-1.3,x:157.3,y:192.5},0).wait(1).to({scaleX:0.58,rotation:-1.8,x:157.1,y:192.8},0).wait(1).to({rotation:-2.2,x:156.8,y:193},0).wait(1).to({rotation:-2.7,x:156.5,y:193.3},0).wait(1).to({scaleX:0.58,rotation:-3.2,x:156.3,y:193.5},0).wait(1).to({rotation:-3.7,x:156,y:193.7},0).wait(1).to({scaleX:0.58,scaleY:0.54,rotation:-4,y:194},0).wait(1).to({scaleX:0.58,scaleY:0.53,rotation:-4.2,x:155.9,y:194.3},0).wait(1).to({scaleX:0.57,scaleY:0.53,rotation:-4.5,y:194.6},0).wait(1).to({scaleX:0.57,scaleY:0.53,rotation:-4.8,y:194.8},0).wait(1).to({scaleX:0.57,scaleY:0.53,rotation:-5.1,y:195.1},0).wait(1).to({scaleX:0.57,scaleY:0.52,rotation:-5.4,x:155.8,y:195.3},0).wait(1).to({scaleX:0.57,scaleY:0.52,rotation:-5.6,y:195.6},0).wait(1).to({scaleX:0.56,scaleY:0.52,rotation:-5.9,y:195.9},0).wait(1).to({scaleX:0.56,scaleY:0.52,rotation:-6.2,y:196.1},0).wait(1).to({scaleX:0.56,scaleY:0.52,rotation:-6.5,x:155.7,y:196.4},0).wait(1).to({scaleX:0.56,scaleY:0.51,rotation:-6.7,x:155.8,y:196.7},0).wait(1).to({scaleX:0.56,scaleY:0.51,rotation:-7,x:155.7,y:196.9},0).wait(1).to({scaleX:0.56,scaleY:0.51,rotation:-7.6,x:155.6,y:197.4},0).wait(1).to({scaleX:0.55,scaleY:0.51,rotation:-8.2,x:155.4,y:197.8},0).wait(1).to({scaleX:0.55,scaleY:0.5,rotation:-8.8,x:155.3,y:198.2},0).wait(1).to({scaleX:0.55,scaleY:0.5,rotation:-9.3,x:155.2,y:198.6},0).wait(1).to({scaleX:0.55,scaleY:0.5,rotation:-9.9,x:155.1,y:199.1},0).wait(1).to({scaleX:0.55,scaleY:0.5,rotation:-10.5,x:155,y:199.5},0).wait(1).to({scaleX:0.54,scaleY:0.49,rotation:-11.1,x:154.9,y:199.9},0).wait(1).to({scaleX:0.54,scaleY:0.49,rotation:-11.6,x:154.7,y:200.4},0).wait(1).to({scaleX:0.54,scaleY:0.49,rotation:-12.2,y:200.8},0).wait(1).to({scaleX:0.54,scaleY:0.49,rotation:-11.8,x:154.9,y:200.7},0).wait(1).to({scaleX:0.54,scaleY:0.48,rotation:-11.5,x:155.2,y:200.6},0).wait(1).to({scaleX:0.53,scaleY:0.48,rotation:-11.1,x:155.4},0).wait(1).to({scaleX:0.53,scaleY:0.48,rotation:-10.7,x:155.7,y:200.4},0).wait(1).to({scaleX:0.53,scaleY:0.48,rotation:-10.3,x:156,y:200.3},0).wait(1).to({scaleX:0.53,scaleY:0.48,rotation:-10,x:156.3},0).wait(1).to({scaleX:0.53,scaleY:0.47,rotation:-9.6,x:156.4,y:200.2},0).wait(1).to({scaleX:0.52,scaleY:0.47,rotation:-9.2,x:156.7,y:200.1},0).wait(1).to({scaleX:0.52,scaleY:0.47,rotation:-8.8,x:157,y:200},0).wait(1).to({scaleX:0.52,scaleY:0.47,rotation:-8.5,x:157.2,y:199.9},0).wait(1).to({scaleX:0.52,scaleY:0.46,rotation:-8.1,x:157.5},0).wait(1).to({scaleX:0.52,scaleY:0.46,rotation:-7.4,x:157.9,y:199.8},0).wait(1).to({scaleX:0.52,scaleY:0.45,rotation:-6.7,x:158.3,y:199.7},0).wait(1).to({scaleX:0.51,scaleY:0.45,rotation:-6,x:158.6},0).wait(1).to({scaleX:0.51,scaleY:0.44,rotation:-5.4,x:159,y:199.6},0).wait(1).to({scaleX:0.51,scaleY:0.44,rotation:-4.7,x:159.3},0).wait(1).to({scaleX:0.51,scaleY:0.43,rotation:-4,x:159.7,y:199.5},0).wait(1).to({scaleX:0.51,scaleY:0.43,rotation:-3.3,x:160.1},0).wait(1).to({scaleX:0.51,scaleY:0.42,rotation:-2.6,x:160.5,y:199.4},0).wait(1).to({scaleX:0.5,scaleY:0.42,rotation:-1.9,x:160.8},0).wait(1).to({scaleX:0.5,scaleY:0.41,rotation:-1.3,x:161.1},0).wait(1).to({scaleX:0.5,scaleY:0.41,rotation:-0.6,x:161.5},0).wait(1).to({scaleX:0.5,scaleY:0.41,rotation:0.1,x:161.8,y:199.3},0).wait(1).to({scaleY:0.41,rotation:0.8,x:162.1,y:198.6},0).wait(1).to({scaleY:0.42,rotation:1.5,x:162.4,y:197.8},0).wait(1).to({scaleY:0.43,rotation:2.2,x:162.7,y:197.1},0).wait(1).to({scaleY:0.44,rotation:2.8,x:163.1,y:196.3},0).wait(1).to({scaleY:0.45,rotation:3.5,x:163.4,y:195.5},0).wait(1).to({scaleY:0.46,rotation:4.2,x:163.8,y:194.7},0).wait(1).to({scaleX:0.5,scaleY:0.47,rotation:3.8,x:163.7,y:194.4},0).wait(1).to({scaleY:0.47,rotation:3.5,x:163.5,y:194.1},0).wait(1).to({scaleX:0.52,scaleY:0.48,rotation:3.1,x:162.6,y:193.9},0).wait(1).to({scaleX:0.53,scaleY:0.49,rotation:2.7,x:161.7,y:193.7},0).wait(1).to({scaleX:0.55,scaleY:0.49,rotation:2.3,x:160.7,y:193.5},0).wait(1).to({scaleX:0.56,scaleY:0.5,rotation:2,x:159.8,y:193.3},0).wait(1).to({scaleX:0.58,scaleY:0.5,rotation:1.6,x:158.9,y:193.2},0).wait(1).to({scaleX:0.59,scaleY:0.51,rotation:1.2,x:158,y:193.1},0).wait(1).to({scaleX:0.61,scaleY:0.51,rotation:0.8,x:157.1,y:193},0).wait(1).to({scaleX:0.61,scaleY:0.53,rotation:0.5,x:157,y:192.1},0).wait(1).to({scaleX:0.6,scaleY:0.55,rotation:0.1,x:156.8,y:191.4},0).wait(1).to({scaleX:0.62,scaleY:0.55,rotation:-0.3,x:155.6,y:191.2},0).wait(1).to({scaleX:0.65,scaleY:0.56,rotation:-0.7,x:154.3},0).wait(1).to({scaleX:0.67,scaleY:0.56,rotation:-1,x:153.1,y:191.1},0).wait(1).to({scaleX:0.68,scaleY:0.56,rotation:-1.4,x:152.3,y:191.4},0).wait(1).to({scaleX:0.67,scaleY:0.56,rotation:-1.1,x:153.1,y:191.5},0).wait(1).to({scaleX:0.66,scaleY:0.55,rotation:-0.7,x:153.8,y:191.7},0).wait(1).to({scaleX:0.65,scaleY:0.54,rotation:-0.4,x:154.5,y:191.8},0).wait(1).to({scaleX:0.63,scaleY:0.54,rotation:-0.1,x:155.2,y:192},0).wait(1).to({scaleX:0.62,scaleY:0.53,rotation:0.2,x:156,y:192.2},0).wait(1).to({scaleX:0.61,scaleY:0.52,rotation:0.6,x:156.7,y:192.4},0).wait(1).to({scaleX:0.6,scaleY:0.52,rotation:0.9,x:157.3,y:192.6},0).wait(1).to({scaleX:0.59,scaleY:0.51,rotation:1.2,x:158.1,y:192.7},0).wait(1).to({scaleX:0.58,scaleY:0.51,rotation:1.5,x:158.8,y:192.9},0).wait(1).to({rotation:1.9,x:158.9,y:192.8},0).wait(1).to({rotation:2.2,x:159.1,y:192.6},0).wait(1).to({rotation:2.5,x:159.3,y:192.5},0).wait(1).to({rotation:2.8,x:159.4,y:192.3},0).wait(1).to({rotation:3.2,x:159.7,y:192.2},0).wait(1).to({rotation:3.5,x:159.8,y:192},0).wait(1).to({rotation:3.8,x:160,y:191.9},0).wait(1).to({rotation:4.2,x:160.1,y:191.7},0).to({_off:true},1).wait(29));

	// Layer 32
	this.instance_43 = new lib.Symbol25();
	this.instance_43.parent = this;
	this.instance_43.setTransform(135.8,162.2,0.518,0.518,0,0,0,37,0);
	this.instance_43._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_43).wait(151).to({_off:false},0).wait(1).to({regX:17.9,regY:58.3,scaleX:0.55,scaleY:0.55,rotation:-0.6,x:125.8,y:194.3},0).wait(1).to({scaleX:0.57,scaleY:0.58,rotation:-1.2,x:125.7,y:196.2},0).wait(1).to({scaleX:0.6,scaleY:0.61,rotation:-1.9,x:125.5,y:198.1},0).wait(1).to({scaleX:0.63,scaleY:0.64,rotation:-2.5,y:200},0).wait(1).to({scaleX:0.66,scaleY:0.67,rotation:-3.1,y:201.9},0).wait(1).to({scaleX:0.69,scaleY:0.7,rotation:-3.7,x:125.6,y:203.9},0).wait(1).to({scaleX:0.71,scaleY:0.73,rotation:-4.4,x:125.7,y:205.8},0).wait(1).to({scaleX:0.74,scaleY:0.76,rotation:-5,x:125.8,y:207.7},0).wait(1).to({scaleX:0.76,scaleY:0.77,rotation:-7,x:127.2,y:208.7},0).wait(1).to({scaleX:0.77,scaleY:0.78,rotation:-9.1,x:128.8,y:209.5},0).wait(1).to({scaleX:0.78,scaleY:0.79,rotation:-11.2,x:130.4,y:210.4},0).wait(1).to({scaleX:0.8,scaleY:0.8,rotation:-13.3,x:132,y:211.1},0).wait(1).to({scaleX:0.8,scaleY:0.8,rotation:-15.1,x:133.6,y:211.4},0).wait(1).to({scaleX:0.8,scaleY:0.8,rotation:-17,x:135.2,y:211.7},0).wait(1).to({scaleX:0.81,scaleY:0.81,rotation:-18.9,x:136.9,y:211.9},0).wait(1).to({scaleX:0.81,scaleY:0.81,rotation:-20.7,x:138.6,y:212.1},0).wait(1).to({scaleX:0.81,scaleY:0.81,rotation:-22.6,x:140.2},0).wait(1).to({scaleX:0.81,scaleY:0.81,rotation:-24.5,x:141.9,y:212.2},0).wait(1).to({scaleX:0.8,scaleY:0.8,rotation:-25.6,x:142.7,y:211.3},0).wait(1).to({scaleX:0.79,scaleY:0.79,rotation:-26.7,x:143.5,y:210.4},0).wait(1).to({scaleX:0.78,scaleY:0.77,rotation:-27.8,x:144.3,y:209.5},0).wait(1).to({scaleX:0.77,scaleY:0.76,rotation:-28.9,x:145,y:208.6},0).wait(1).to({scaleX:0.76,scaleY:0.75,rotation:-30,x:145.6,y:207.7},0).wait(1).to({scaleX:0.75,scaleY:0.73,rotation:-31.1,x:146.3,y:206.7},0).wait(1).to({scaleX:0.72,scaleY:0.69,rotation:-31.8,y:204.4},0).wait(1).to({scaleX:0.68,scaleY:0.66,rotation:-32.5,x:146.2,y:202.1},0).wait(1).to({scaleX:0.65,scaleY:0.62,rotation:-33.3,x:146.1,y:199.9},0).wait(1).to({scaleX:0.62,scaleY:0.58,rotation:-30.6,x:143.4,y:198.3},0).wait(1).to({scaleX:0.58,scaleY:0.54,rotation:-27.9,x:140.9,y:196.6},0).wait(1).to({scaleX:0.56,scaleY:0.53,rotation:-25.2,x:138.9,y:195.9},0).wait(1).to({scaleX:0.54,scaleY:0.51,rotation:-22.5,x:136.9,y:195.3},0).wait(1).to({scaleX:0.52,scaleY:0.49,rotation:-19.8,x:135.1,y:194.5},0).wait(1).to({scaleX:0.5,scaleY:0.48,rotation:-17.1,x:133.4,y:193.6},0).wait(1).to({scaleX:0.52,scaleY:0.48,rotation:-14.5,x:131.5,y:194.2},0).wait(1).to({scaleX:0.53,scaleY:0.49,rotation:-11.9,x:129.6,y:194.8},0).wait(1).to({scaleX:0.54,scaleY:0.5,rotation:-9.3,x:127.7,y:195.3},0).wait(1).to({scaleX:0.56,scaleY:0.5,rotation:-6.7,x:125.7,y:195.7},0).wait(1).to({scaleX:0.57,scaleY:0.51,rotation:-4.1,x:123.7,y:196},0).wait(1).to({scaleX:0.58,scaleY:0.52,rotation:-1.5,x:121.7,y:196.2},0).wait(1).to({scaleX:0.59,scaleY:0.53,rotation:-2.4,y:197},0).wait(1).to({scaleX:0.6,scaleY:0.53,rotation:-3.2,y:197.8},0).wait(1).to({scaleX:0.6,scaleY:0.54,rotation:-4.1,y:198.7},0).wait(1).to({scaleX:0.61,scaleY:0.55,rotation:-4.9,y:199.4},0).wait(1).to({scaleX:0.62,scaleY:0.55,rotation:-5.8,x:121.6,y:200.3},0).wait(1).to({scaleX:0.62,scaleY:0.56,rotation:-6.7,x:121.7,y:201},0).wait(1).to({scaleX:0.63,scaleY:0.57,rotation:-7.5,x:121.8,y:201.8},0).wait(1).to({scaleX:0.64,scaleY:0.57,rotation:-8.4,y:202.6},0).wait(1).to({scaleX:0.64,scaleY:0.58,rotation:-9.2,x:121.9,y:203.3},0).wait(1).to({scaleX:0.67,scaleY:0.6,rotation:-9.8,x:121.5,y:204.7},0).wait(1).to({scaleX:0.69,scaleY:0.62,rotation:-10.3,x:121.1,y:206},0).wait(1).to({scaleX:0.71,scaleY:0.64,rotation:-10.9,x:120.7,y:207.4},0).wait(1).to({scaleX:0.73,scaleY:0.66,rotation:-11.4,x:120.4,y:208.8},0).wait(1).to({scaleX:0.75,scaleY:0.68,rotation:-12,x:120.1,y:210.1},0).wait(1).to({scaleX:0.77,scaleY:0.7,rotation:-12.5,x:119.7,y:211.4},0).wait(1).to({scaleX:0.78,scaleY:0.71,rotation:-13.2,x:120,y:212.4},0).wait(1).to({scaleX:0.79,scaleY:0.71,rotation:-13.8,x:120.4,y:213.3},0).wait(1).to({scaleX:0.79,scaleY:0.71,rotation:-14.4,x:120.7,y:214.2},0).wait(1).to({scaleX:0.8,scaleY:0.72,rotation:-15.1,x:121,y:215.1},0).wait(1).to({scaleX:0.8,scaleY:0.72,rotation:-15.7,x:121.3,y:215.9},0).wait(1).to({scaleX:0.81,scaleY:0.73,rotation:-16.3,x:121.7,y:216.9},0).wait(1).to({scaleX:0.81,scaleY:0.73,rotation:-17,x:122,y:217.7},0).wait(1).to({scaleX:0.82,scaleY:0.73,rotation:-17.6,x:122.3,y:218.6},0).wait(1).to({scaleX:0.83,scaleY:0.74,rotation:-18.2,x:122.7,y:219.6},0).wait(1).to({scaleX:0.83,scaleY:0.74,rotation:-18.9,x:123,y:220.4},0).wait(1).to({scaleX:0.84,scaleY:0.75,rotation:-19.5,x:123.4,y:221.3},0).wait(1).to({scaleX:0.84,scaleY:0.75,rotation:-20.1,x:124.2,y:222.2},0).wait(1).to({scaleX:0.85,scaleY:0.75,rotation:-20.7,x:125.1,y:223.1},0).wait(1).to({scaleX:0.85,scaleY:0.76,rotation:-21.3,x:126,y:224},0).wait(1).to({scaleX:0.86,scaleY:0.76,rotation:-22,x:126.8,y:224.9},0).wait(1).to({scaleX:0.86,scaleY:0.76,rotation:-22.6,x:127.7,y:225.8},0).wait(1).to({scaleX:0.87,scaleY:0.77,rotation:-23.2,x:128.6,y:226.7},0).wait(1).to({scaleX:0.87,scaleY:0.77,rotation:-23.8,x:129.5,y:227.6},0).wait(1).to({scaleX:0.88,scaleY:0.77,rotation:-24.5,x:130.3,y:228.5},0).wait(1).to({scaleX:0.88,scaleY:0.78,rotation:-25.1,x:131.3,y:229.4},0).wait(1).to({scaleX:0.89,scaleY:0.78,rotation:-25.6,x:132.8,y:229.7},0).wait(1).to({scaleX:0.89,scaleY:0.79,rotation:-26.1,x:134.4,y:230},0).wait(1).to({scaleX:0.89,scaleY:0.79,rotation:-26.5,x:136,y:230.3},0).wait(1).to({scaleX:0.89,scaleY:0.8,rotation:-27,x:137.6,y:230.6},0).wait(1).to({scaleX:0.89,scaleY:0.8,rotation:-27.5,x:139.1,y:230.9},0).wait(1).to({scaleX:0.89,scaleY:0.81,rotation:-28,x:140.7,y:231.1},0).wait(1).to({scaleX:0.89,scaleY:0.81,rotation:-28.5,x:142.3,y:231.3},0).wait(1).to({scaleX:0.9,scaleY:0.82,rotation:-29,x:143.9,y:231.6},0).wait(1).to({scaleX:0.89,scaleY:0.81,rotation:-29.9,x:145.5,y:230.8},0).wait(1).to({scaleX:0.89,scaleY:0.81,rotation:-30.9,x:147.1,y:229.9},0).wait(1).to({scaleX:0.88,scaleY:0.8,rotation:-31.8,x:148.7,y:229},0).wait(1).to({scaleX:0.88,scaleY:0.8,rotation:-32.7,x:150.3,y:228.1},0).wait(1).to({scaleX:0.88,scaleY:0.79,rotation:-33.7,x:151.8,y:227.2},0).wait(1).to({scaleX:0.87,scaleY:0.79,rotation:-34.6,x:153.4,y:226.3},0).wait(1).to({scaleX:0.87,scaleY:0.79,rotation:-35,x:154.1,y:225.1},0).wait(1).to({scaleX:0.86,scaleY:0.78,rotation:-35.5,x:154.8,y:224},0).wait(1).to({scaleX:0.86,scaleY:0.78,rotation:-35.9,x:155.5,y:222.8},0).wait(1).to({scaleX:0.86,scaleY:0.77,rotation:-36.4,x:156.3,y:221.6},0).wait(1).to({scaleX:0.85,scaleY:0.77,rotation:-36.8,x:157,y:220.4},0).wait(1).to({scaleX:0.85,scaleY:0.76,rotation:-37.2,x:157.7,y:219.2},0).wait(1).to({scaleX:0.84,scaleY:0.76,rotation:-37.7,x:158.4,y:218},0).wait(1).to({scaleX:0.84,scaleY:0.76,rotation:-38.1,x:159.1,y:216.9},0).wait(1).to({scaleX:0.83,scaleY:0.75,rotation:-38.6,x:159.8,y:215.7},0).wait(1).to({scaleY:0.74,rotation:-39.2,x:158.8,y:213.7},0).wait(1).to({scaleX:0.83,scaleY:0.74,rotation:-39.8,x:157.8,y:211.6},0).wait(1).to({scaleX:0.83,scaleY:0.73,rotation:-40.4,x:156.8,y:209.6},0).wait(1).to({scaleX:0.83,scaleY:0.72,rotation:-41,x:155.9,y:207.5},0).wait(1).to({scaleY:0.71,rotation:-41.6,x:154.8,y:205.6},0).wait(1).to({scaleX:0.81,scaleY:0.7,rotation:-42.7,x:153.4,y:203.8},0).wait(1).to({scaleX:0.8,scaleY:0.68,rotation:-43.8,x:152,y:202.1},0).wait(1).to({scaleX:0.78,scaleY:0.67,rotation:-45,x:150.5,y:200.4},0).wait(1).to({scaleX:0.76,scaleY:0.65,rotation:-46.1,x:149,y:198.7},0).wait(1).to({scaleX:0.74,scaleY:0.64,rotation:-46.7,x:147.2,y:197.6},0).wait(1).to({scaleX:0.72,scaleY:0.62,rotation:-47.3,x:145.3,y:196.5},0).wait(1).to({scaleX:0.7,scaleY:0.6,rotation:-47.9,x:143.4,y:195.3},0).wait(1).to({scaleX:0.67,scaleY:0.58,rotation:-48.5,x:141.6,y:194.2},0).wait(1).to({scaleX:0.65,scaleY:0.56,rotation:-49.1,x:139.6,y:193.1},0).wait(1).to({scaleX:0.63,scaleY:0.54,rotation:-48.1,x:138.8,y:193.2},0).wait(1).to({scaleX:0.61,scaleY:0.52,rotation:-47.1,x:138,y:193.3},0).wait(1).to({scaleX:0.59,scaleY:0.5,rotation:-46.1,x:137.2,y:193.4},0).wait(1).to({scaleX:0.57,scaleY:0.48,rotation:-45.2,x:136.5},0).wait(1).to({scaleX:0.56,scaleY:0.46,rotation:-44.2,x:135.8},0).wait(1).to({scaleX:0.53,scaleY:0.44,rotation:-40.8,x:135,y:193.1},0).wait(1).to({scaleX:0.51,scaleY:0.43,rotation:-37.4,x:134.3,y:192.7},0).wait(1).to({scaleX:0.48,scaleY:0.41,rotation:-34,x:133.7,y:192.2},0).wait(1).to({scaleX:0.46,scaleY:0.39,rotation:-30.6,x:133.3,y:191.5},0).wait(1).to({scaleX:0.44,scaleY:0.38,rotation:-27.2,x:132.9,y:190.8},0).wait(1).to({scaleX:0.45,scaleY:0.39,rotation:-23.8,x:132.2,y:191.3},0).wait(1).to({scaleX:0.46,scaleY:0.4,rotation:-20.5,x:131.3,y:191.7},0).wait(1).to({scaleX:0.48,scaleY:0.41,rotation:-17.1,x:130.4,y:192},0).wait(1).to({scaleX:0.49,scaleY:0.42,rotation:-13.8,x:129.4,y:192.2},0).wait(1).to({scaleX:0.51,scaleY:0.43,rotation:-10.4,x:128.3,y:192.4},0).wait(1).to({scaleX:0.54,scaleY:0.45,rotation:-8.1,x:128,y:192.8},0).wait(1).to({scaleX:0.57,scaleY:0.46,rotation:-5.8,x:127.7,y:193.1},0).wait(1).to({scaleX:0.6,scaleY:0.48,rotation:-3.6,x:127.3,y:193.4},0).to({_off:true},1).wait(29));

	// line bg
	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#B9C8CA").s().p("AALDdQgFgEgBgGIgFg7QAAgGADgFQAEgFAGgBQAGAAAFAEQAFAEAAAGIAGA7QABAGgEAFQgEAFgGABIgCAAQgFAAgEgEgAAABmQgEgEgBgGIgGg8QAAgGAEgFQAEgFAFgBQAGAAAFAEQAFAEAAAGIAGA8QABAGgEAFQgEAFgGAAIgCAAQgFAAgEgDgAgLgRQgFgEAAgGIgGg8QgBgGAEgFQAEgFAGgBQAGAAAEAEQAFAEABAGIAGA8QAAAGgEAFQgEAFgFAAIgBAAQgFAAgFgDgAgXiJQgFgEAAgGIgGg8QgBgGAEgFQAEgFAGgBQAGAAAFAEQAFAEABAGIAFA8QAAAGgDAFQgEAFgGAAIgBAAQgFAAgFgDg");
	this.shape_186.setTransform(189,245.3);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#2F9ACD").s().p("AhAFcQgEgCAAgEIgaixQgBgEADgDQACgEAEAAQAEgBAEADQADACABAEIAaCxQAAAEgCADQgDAEgEAAIgBAAQgEAAgCgCgAg5AxQgEgCgCgEQgCgDACgEICLl7QABgEAEgBQAEgCAEABQAEACACADQABAEgBAEIiLF7QgCAEgEABIgEABIgDAAg");
	this.shape_187.setTransform(200.2,257.3);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#777BB2").s().p("AFXCpInNkXQgGgEgBgGQgCgGADgFQAEgFAGgCQAGgBAFADIHOEXQAFADABAGQACAGgEAFQgDAGgGABIgDABQgEAAgEgCgAllhuQgGgEgBgGQgCgGADgFQAEgFAGgCIB9gfQAGgCAFADQAFAEACAGQABAGgDAFQgDAFgGACIh9AfIgEABQgEAAgDgCg");
	this.shape_188.setTransform(228.2,234.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_188},{t:this.shape_187},{t:this.shape_186}]},151).to({state:[]},130).wait(29));

	// drone3 con
	this.instance_44 = new lib.node("synched",0);
	this.instance_44.parent = this;
	this.instance_44.setTransform(283.8,178.7,1.03,1.03,0,0,0,7.3,7.2);
	this.instance_44._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_44).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:282.9,y:177.8},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).to({_off:true},1).wait(119));

	// line 1
	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#B9C8CA").s().p("AhnE9QgGgCgDgFQgDgGACgGIALgjQACgGAFgCQAGgDAGACQAGABADAGQADAFgCAGIgLAjQgCAGgGADQgDACgDAAIgFgBgAhJDhQgGgCgDgGQgDgFACgGIASg5QACgGAFgDQAGgDAGACQAGACADAFQADAGgCAGIgSA5QgCAGgGADQgDABgDAAIgFAAgAgkBvQgGgCgDgGQgDgFACgGIASg5QACgGAFgDQAGgDAGACQAGACADAFQACAGgCAGIgRA5QgCAGgGADQgDABgDAAIgFAAgAAAgCQgFgCgDgGQgDgGACgFIASg5QACgGAGgDQAFgDAGACQAGACADAGQADAFgCAGIgTA5QgCAGgGADQgDABgDAAIgFAAgAAmh0QgGgCgDgGQgDgGACgFIATg5QACgGAGgDQAFgDAGACQAGACADAGQADAFgCAGIgTA5QgCAGgGADQgDABgDAAIgFAAgABMjmQgGgCgDgGQgDgGACgFIATg5QACgGAGgDQAFgDAGACQAGACADAGQADAFgCAGIgTA5QgCAGgGADQgDABgDAAIgFAAg");
	this.shape_189.setTransform(123.8,194.1);
	this.shape_189._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_189).wait(101).to({_off:false},0).to({_off:true},50).wait(159));

	// ped3 con
	this.instance_45 = new lib.node("synched",0);
	this.instance_45.parent = this;
	this.instance_45.setTransform(196,297.9,1.03,1.03,0,0,0,7.7,7.2);
	this.instance_45._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_45).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:194.6,y:297},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.5,regY:7.2,x:195.8,y:297.9},0).to({_off:true},90).wait(29));

	// ped1 con
	this.instance_46 = new lib.node("synched",0);
	this.instance_46.parent = this;
	this.instance_46.setTransform(225.9,287.1,1.03,1.03,0,0,0,7.2,7.1);
	this.instance_46._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_46).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:225,y:286.4},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.3,regY:7.1,x:226,y:287.1},0).wait(1).to({regX:6.4,regY:6.4,x:223.6,y:287.2},0).wait(1).to({x:222.2,y:288},0).wait(1).to({x:220.8,y:288.8},0).wait(1).to({x:219.4,y:289.7},0).wait(1).to({x:218,y:290.5},0).wait(1).to({x:216.5,y:291.3},0).wait(1).to({x:215.1,y:292.1},0).wait(1).to({x:213.7,y:292.9},0).wait(1).to({x:212.3,y:293.7},0).wait(1).to({x:210.9,y:294.6},0).wait(1).to({x:209.5,y:295.4},0).wait(1).to({x:208,y:296.2},0).wait(1).to({x:206.8},0).wait(1).to({x:205.6},0).wait(1).to({x:204.3},0).wait(1).to({x:203.1},0).wait(1).to({x:201.9},0).wait(1).to({x:200.6},0).wait(1).to({x:199.4},0).wait(1).to({x:198.2},0).wait(1).to({x:196.9},0).wait(1).to({x:195.7},0).wait(1).to({x:194.5},0).wait(1).to({x:193.2},0).wait(1).to({x:192},0).wait(1).to({x:190.8},0).wait(1).to({x:189.5},0).wait(1).to({x:188.3},0).wait(1).to({x:187.1},0).wait(1).to({x:185.8},0).wait(1).to({x:184.6},0).wait(1).to({x:183.4},0).wait(1).to({x:182.1},0).wait(1).to({x:180.9},0).wait(1).to({x:179.7},0).wait(1).to({x:178.4},0).wait(1).to({y:295.1},0).wait(1).to({y:293.9},0).wait(1).to({y:292.8},0).wait(1).to({y:291.6},0).wait(1).to({y:290.5},0).wait(1).to({y:289.3},0).wait(1).to({y:288.2},0).wait(1).to({y:287},0).wait(1).to({y:285.9},0).wait(1).to({y:284.7},0).wait(1).to({y:283.6},0).wait(1).to({y:282.4},0).wait(1).to({y:281.3},0).wait(1).to({y:280.1},0).wait(1).to({y:279},0).wait(1).to({y:277.8},0).wait(1).to({x:179.9,y:277.9},0).wait(1).to({x:181.4,y:278},0).wait(1).to({x:182.9,y:278.1},0).wait(1).to({x:184.4,y:278.2},0).wait(1).to({x:185.9,y:278.3},0).wait(1).to({x:187.4,y:278.4},0).wait(1).to({x:188.9,y:278.5},0).wait(1).to({x:190.4},0).wait(1).to({x:191.9,y:278.6},0).wait(1).to({x:193.4,y:278.7},0).wait(1).to({x:194.9,y:278.8},0).wait(1).to({x:196.4,y:278.9},0).wait(1).to({x:197.9,y:279},0).wait(1).to({x:199.4,y:279.1},0).wait(1).to({x:200.9,y:279.2},0).wait(1).to({x:202.3},0).wait(1).to({x:203.4,y:279.6},0).wait(1).to({x:204.5,y:279.9},0).wait(1).to({x:205.6,y:280.3},0).wait(1).to({x:206.7,y:280.6},0).wait(1).to({x:207.8,y:280.9},0).wait(1).to({x:208.9,y:281.3},0).wait(1).to({x:210,y:281.6},0).wait(1).to({x:211.1,y:282},0).wait(1).to({x:212.1,y:282.3},0).wait(1).to({x:213.2,y:282.6},0).wait(1).to({x:214.3,y:283},0).wait(1).to({x:215.4,y:283.3},0).wait(1).to({x:216.5,y:283.6},0).wait(1).to({x:217.6,y:284},0).wait(1).to({x:218.7,y:284.3},0).wait(1).to({x:219.8,y:284.7},0).wait(1).to({x:220.8,y:285},0).wait(1).to({x:221.9,y:285.3},0).wait(1).to({x:223,y:285.7},0).wait(1).to({x:224.1,y:286},0).wait(1).to({x:225.2,y:286.3},0).to({_off:true},1).wait(29));

	// line 3
	this.instance_47 = new lib.Symbol18();
	this.instance_47.parent = this;
	this.instance_47.setTransform(191.7,268.2,0.518,0.518,0,0,0,80.9,0.1);
	this.instance_47._off = true;

	this.instance_48 = new lib.Symbol19();
	this.instance_48.parent = this;
	this.instance_48.setTransform(188.1,224.1,0.359,0.516,-20.6,0,0,74.5,0.8);
	this.instance_48._off = true;

	this.instance_49 = new lib.Symbol20();
	this.instance_49.parent = this;
	this.instance_49.setTransform(191.9,268.9,0.518,0.518,0,0,0,48.1,1.4);
	this.instance_49._off = true;

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#B9C8CA").s().p("AhVA1QgGgCgDgGQgDgFADgGQACgGAFgDIA2gZQAGgDAGADQAGABACAFQADAGgCAGQgCAGgGACIg2AaQgDACgDAAIgFgBgAAWABQgGgBgDgGQgDgFADgGQACgGAFgDIA3gZQAFgDAGACQAGACADAGQADAFgDAGQgCAGgFADIg3AYQgDACgDAAIgFgBg");
	this.shape_190.setTransform(175.3,230);

	this.instance_50 = new lib.Symbol21();
	this.instance_50.parent = this;
	this.instance_50.setTransform(187.5,224.2,0.518,0.518,0,0,0,39.2,0);
	this.instance_50._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_47}]},169).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_47}]},1).to({state:[{t:this.instance_48}]},1).to({state:[{t:this.instance_48}]},1).to({state:[{t:this.instance_48}]},1).to({state:[{t:this.instance_48}]},1).to({state:[{t:this.instance_48}]},1).to({state:[]},1).to({state:[{t:this.instance_49}]},55).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.instance_49}]},1).to({state:[{t:this.shape_190}]},1).to({state:[{t:this.instance_50}]},2).to({state:[{t:this.instance_50}]},1).to({state:[{t:this.instance_50}]},1).to({state:[{t:this.instance_50}]},1).to({state:[{t:this.instance_50}]},1).to({state:[{t:this.instance_50}]},1).to({state:[{t:this.instance_50}]},1).to({state:[{t:this.instance_50}]},1).to({state:[]},1).to({state:[]},15).wait(29));
	this.timeline.addTween(cjs.Tween.get(this.instance_47).wait(169).to({_off:false},0).wait(1).to({regX:39,regY:0,scaleX:0.51,rotation:4.1,x:170.5,y:266.6},0).wait(1).to({scaleX:0.49,rotation:8.1,x:171.2,y:265.2},0).wait(1).to({scaleX:0.48,rotation:12.2,x:172,y:263.9},0).wait(1).to({scaleX:0.47,rotation:16.3,x:172.8,y:262.6},0).wait(1).to({scaleX:0.46,rotation:20.4,x:173.7,y:261.5},0).wait(1).to({scaleX:0.45,rotation:24.4,x:174.7,y:260.4},0).wait(1).to({scaleX:0.47,scaleY:0.52,rotation:30.5,x:174.8,y:258.2},0).wait(1).to({scaleX:0.49,rotation:36.5,x:175.2,y:256},0).to({_off:true},1).wait(132));
	this.timeline.addTween(cjs.Tween.get(this.instance_48).wait(178).to({_off:false},0).wait(1).to({regX:37.6,regY:0.9,scaleX:0.39,scaleY:0.52,rotation:-15.2,x:173.2,y:227.9},0).wait(1).to({scaleX:0.41,rotation:-9.7,x:170.9,y:226.7},0).wait(1).to({scaleX:0.44,rotation:-4.1,x:168.6,y:225.3},0).wait(1).to({scaleX:0.46,rotation:1.4,x:166.4,y:223.7},0).to({_off:true},1).wait(127));
	this.timeline.addTween(cjs.Tween.get(this.instance_49).wait(238).to({_off:false},0).wait(1).to({regX:23.4,regY:14.4,scaleX:0.48,scaleY:0.48,rotation:3.9,x:179.8,y:274},0).wait(1).to({scaleX:0.44,scaleY:0.43,rotation:7.7,x:180.6,y:272.6},0).wait(1).to({scaleX:0.41,scaleY:0.39,rotation:11.6,x:181.6,y:271.3},0).wait(1).to({scaleX:0.37,scaleY:0.34,rotation:15.5,x:182.6,y:270.1},0).wait(1).to({scaleX:0.33,scaleY:0.3,rotation:19.4,x:183.7,y:269},0).wait(1).to({scaleX:0.29,scaleY:0.26,rotation:23.2,x:184.9,y:268.1},0).wait(1).to({scaleX:0.25,scaleY:0.21,rotation:27.1,x:186.1,y:267.3},0).wait(1).to({scaleX:0.22,scaleY:0.17,rotation:31,x:187.4,y:266.7},0).wait(1).to({scaleX:0.26,scaleY:0.23,rotation:37,x:186.3,y:265.8},0).wait(1).to({scaleX:0.31,scaleY:0.28,rotation:43,x:185.3,y:264.6},0).wait(1).to({scaleX:0.36,scaleY:0.33,rotation:49.1,x:184.5,y:263.1},0).wait(1).to({scaleX:0.38,scaleY:0.32,rotation:53.8,x:184.7,y:261.9},0).wait(1).to({scaleX:0.4,scaleY:0.31,rotation:58.6,x:185.1,y:260.7},0).wait(1).to({scaleX:0.42,scaleY:0.29,rotation:63.4,x:185.6,y:259.5},0).wait(1).to({scaleX:0.43,scaleY:0.35,rotation:69.1,x:185.5,y:258.6},0).wait(1).to({scaleX:0.45,scaleY:0.41,rotation:74.9,x:185.6,y:257.6},0).wait(1).to({_off:true},1).wait(54));
	this.timeline.addTween(cjs.Tween.get(this.instance_50).wait(258).to({_off:false},0).wait(1).to({regX:18.9,regY:9.4,scaleX:0.54,scaleY:0.53,rotation:4.5,x:176.1,y:228.2},0).wait(1).to({scaleX:0.57,scaleY:0.54,rotation:9,x:175.4,y:227.3},0).wait(1).to({scaleX:0.59,scaleY:0.55,rotation:13.5,x:174.7,y:226.4},0).wait(1).to({scaleX:0.61,scaleY:0.56,rotation:18,x:174.1,y:225.4},0).wait(1).to({scaleX:0.64,scaleY:0.57,rotation:22.5,x:173.5,y:224.2},0).wait(1).to({scaleX:0.66,scaleY:0.59,rotation:27,x:173.1,y:222.9},0).wait(1).to({scaleX:0.69,scaleY:0.6,rotation:31.5,x:172.7,y:221.7},0).to({_off:true},1).wait(44));

	// mask conn
	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.lf(["#FFFFFF","#F0F8FD"],[0,1],53.1,-93,53.1,41.6).s().p("AlvmAILVAEIAKE5IraHEg");
	this.shape_191.setTransform(145.3,222.7,1.045,1.045);
	this.shape_191._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_191).wait(151).to({_off:false},0).to({_off:true},130).wait(29));

	// dbus con
	this.instance_51 = new lib.node("synched",0);
	this.instance_51.parent = this;
	this.instance_51.setTransform(270.2,253.2,0.909,0.909,0,0,0,7,7.5);
	this.instance_51._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_51).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:269.6,y:252.1},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7,regY:7.5,x:270.2,y:253.2},0).to({_off:true},90).wait(29));

	// drone3
	this.instance_52 = new lib.vball("synched",0);
	this.instance_52.parent = this;
	this.instance_52.setTransform(283.8,344.7,1.03,1.03,0,0,0,7.3,7.3);
	this.instance_52._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_52).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:282.9,y:343.7},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).to({_off:true},1).wait(119));

	// drone3 conn
	this.instance_53 = new lib.drone3("synched",0);
	this.instance_53.parent = this;
	this.instance_53.setTransform(283.8,524.4,1.441,1.441,0,0,0,13.6,9.7);
	this.instance_53._off = true;

	this.instance_54 = new lib.node("synched",0);
	this.instance_54.parent = this;
	this.instance_54.setTransform(290.4,181,0.996,0.996,0,0,0,14,9.9);
	this.instance_54._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_53).wait(151).to({_off:false},0).wait(1).to({regX:15,regY:3.8,x:285.8,y:515.8},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).to({_off:true},1).wait(119));
	this.timeline.addTween(cjs.Tween.get(this.instance_54).wait(191).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:282.9,y:177.8},0).wait(1).to({x:283.1,y:178.2},0).wait(1).to({x:283.2,y:178.5},0).wait(1).to({x:283.4,y:178.9},0).wait(1).to({x:283.5,y:179.2},0).wait(1).to({x:283.7,y:179.5},0).wait(1).to({x:283.8,y:179.9},0).wait(1).to({x:283.9,y:180.2},0).wait(1).to({x:284.1,y:180.6},0).wait(1).to({x:284.2,y:180.9},0).wait(1).to({x:284.4,y:181.2},0).wait(1).to({x:284.5,y:181.6},0).wait(1).to({x:284.6,y:181.9},0).wait(1).to({x:284.8,y:182.3},0).wait(1).to({x:284.9,y:182.6},0).wait(1).to({x:285.1,y:183},0).wait(1).to({x:285.2,y:183.3},0).wait(1).to({x:285.4,y:183.6},0).wait(1).to({x:285.5,y:184},0).wait(1).to({x:285.6,y:184.3},0).wait(1).to({x:285.8,y:184.7},0).wait(1).to({x:285.9,y:185},0).wait(1).to({x:286.1,y:185.3},0).wait(1).to({x:286.2,y:185.7},0).wait(1).to({x:286.3,y:186},0).wait(1).to({x:286.5,y:186.4},0).wait(1).to({x:286.6,y:186.7},0).wait(1).to({x:286.8,y:187},0).wait(1).to({x:286.9,y:187.4},0).wait(1).to({x:287.1,y:187.7},0).wait(1).to({x:287.2,y:188.1},0).wait(1).to({x:287.3,y:188.4},0).wait(1).to({x:287.5,y:188.7},0).wait(1).to({x:287.6,y:189.1},0).wait(1).to({x:287.8,y:189.4},0).wait(1).to({x:287.9,y:189.8},0).wait(1).to({x:288,y:190.1},0).wait(1).to({x:288.2,y:190.4},0).wait(1).to({x:288.3,y:190.8},0).wait(1).to({x:288.5,y:191.1},0).wait(1).to({x:288.6,y:191.5},0).wait(1).to({x:288.8,y:191.8},0).wait(1).to({x:288.9,y:192.1},0).wait(1).to({x:288.2},0).wait(1).to({x:287.5},0).wait(1).to({x:286.7},0).wait(1).to({x:286},0).wait(1).to({x:285.3},0).wait(1).to({x:284.6},0).wait(1).to({x:283.9},0).wait(1).to({x:283.2},0).wait(1).to({x:282.4},0).wait(1).to({x:281.7},0).wait(1).to({x:281},0).wait(1).to({x:280.3},0).wait(1).to({x:279.6},0).wait(1).to({x:278.9},0).wait(1).to({x:278.1},0).wait(1).to({x:279.2,y:191.9},0).wait(1).to({x:280.3,y:191.6},0).wait(1).to({x:281.4,y:191.3},0).wait(1).to({x:282.5,y:191},0).wait(1).to({x:283.6,y:190.7},0).wait(1).to({x:284.6,y:190.4},0).wait(1).to({x:285.7,y:190.1},0).wait(1).to({x:286.8,y:189.8},0).wait(1).to({x:287.9,y:189.5},0).wait(1).to({x:289,y:189.2},0).wait(1).to({x:290.1,y:188.9},0).wait(1).to({x:291.1,y:188.6},0).wait(1).to({x:290.7,y:187.9},0).wait(1).to({x:290.2,y:187.2},0).wait(1).to({x:289.8,y:186.5},0).wait(1).to({x:289.3,y:185.8},0).wait(1).to({x:288.8,y:185.1},0).wait(1).to({x:288.4,y:184.4},0).wait(1).to({x:287.9,y:183.7},0).wait(1).to({x:287.4,y:183},0).wait(1).to({x:287,y:182.3},0).wait(1).to({x:286.5,y:181.6},0).wait(1).to({x:286,y:180.9},0).wait(1).to({x:285.6,y:180.2},0).wait(1).to({x:285.1,y:179.4},0).wait(1).to({x:284.6,y:178.7},0).wait(1).to({x:284.2,y:178},0).wait(1).to({x:283.7,y:177.3},0).wait(1).to({x:283.2,y:176.6},0).wait(1).to({x:282.8,y:175.9},0).wait(1).to({x:282.3,y:175.2},0).to({_off:true},1).wait(29));

	// line 2
	this.instance_55 = new lib.Symbol17();
	this.instance_55.parent = this;
	this.instance_55.setTransform(248.3,185.9,0.518,0.518,0,0,0,4.2,16);
	this.instance_55._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_55).wait(151).to({_off:false},0).wait(1).to({regX:36,regY:8,x:264.7,y:181.7},0).wait(40).to({scaleX:0.52,scaleY:0.52,rotation:0.5,x:264.8,y:181.8},0).wait(1).to({scaleX:0.52,rotation:1,x:264.9,y:182},0).wait(1).to({scaleX:0.52,rotation:1.6,x:265,y:182.1},0).wait(1).to({scaleX:0.52,rotation:2.1,y:182.3},0).wait(1).to({scaleX:0.52,rotation:2.6,x:265.1,y:182.5},0).wait(1).to({scaleX:0.53,rotation:3.1,x:265.2,y:182.6},0).wait(1).to({scaleX:0.53,rotation:3.6,y:182.8},0).wait(1).to({scaleX:0.53,rotation:4.1,x:265.3,y:182.9},0).wait(1).to({scaleX:0.53,rotation:4.7,y:183.1},0).wait(1).to({scaleX:0.53,rotation:5.2,x:265.4,y:183.2},0).wait(1).to({scaleX:0.53,scaleY:0.52,rotation:5.7,x:265.5,y:183.4},0).wait(1).to({scaleX:0.53,rotation:6.2,y:183.5},0).wait(1).to({scaleX:0.53,rotation:6.7,y:183.7},0).wait(1).to({scaleX:0.53,rotation:7.2,x:265.7,y:183.9},0).wait(1).to({scaleX:0.53,rotation:7.8,y:184},0).wait(1).to({scaleX:0.54,rotation:8.3,y:184.1},0).wait(1).to({scaleX:0.54,rotation:8.8,y:184.3},0).wait(1).to({scaleX:0.54,rotation:9.3,x:265.8,y:184.5},0).wait(1).to({scaleX:0.54,rotation:9.8,x:265.9,y:184.7},0).wait(1).to({scaleX:0.54,rotation:10.3,y:184.9},0).wait(1).to({scaleX:0.54,scaleY:0.52,rotation:10.9,y:185},0).wait(1).to({scaleX:0.54,rotation:11.4,x:266,y:185.2},0).wait(1).to({scaleX:0.54,rotation:11.9,y:185.3},0).wait(1).to({scaleX:0.54,rotation:12.4,y:185.5},0).wait(1).to({scaleX:0.54,rotation:12.9,x:266.1,y:185.7},0).wait(1).to({scaleX:0.55,rotation:13.4,y:185.8},0).wait(1).to({scaleX:0.55,rotation:14,x:266.2,y:186},0).wait(1).to({scaleX:0.55,rotation:14.5,y:186.2},0).wait(1).to({scaleX:0.55,rotation:15,y:186.3},0).wait(1).to({scaleX:0.55,rotation:15.5,y:186.5},0).wait(1).to({scaleX:0.55,scaleY:0.52,rotation:16,x:266.3,y:186.6},0).wait(1).to({scaleX:0.55,rotation:16.5,y:186.8},0).wait(1).to({scaleX:0.55,rotation:17.1,y:187},0).wait(1).to({scaleX:0.55,rotation:17.6,y:187.2},0).wait(1).to({scaleX:0.56,rotation:18.1,y:187.3},0).wait(1).to({scaleX:0.56,rotation:18.6,y:187.5},0).wait(1).to({scaleX:0.56,rotation:19.1,x:266.4,y:187.7},0).wait(1).to({scaleX:0.56,rotation:19.6,y:187.9},0).wait(1).to({scaleX:0.56,rotation:20.2,y:188.1},0).wait(1).to({scaleX:0.56,rotation:20.7,y:188.2},0).wait(1).to({scaleX:0.56,scaleY:0.52,rotation:21.2,y:188.4},0).wait(1).to({scaleX:0.56,rotation:21.7,y:188.6},0).wait(1).to({scaleX:0.56,rotation:22.2,y:188.7},0).wait(1).to({scaleX:0.54,rotation:22.7,x:265.8},0).wait(1).to({scaleX:0.52,scaleY:0.52,rotation:23.2,x:265.2,y:188.6},0).wait(1).to({scaleX:0.51,rotation:23.6,x:264.7,y:188.5},0).wait(1).to({scaleX:0.49,rotation:24.1,x:264.1,y:188.3},0).wait(1).to({scaleX:0.47,rotation:24.5,x:263.5,y:188.2},0).wait(1).to({scaleX:0.45,scaleY:0.5,rotation:24.4,x:263,y:188.1},0).wait(1).to({scaleX:0.44,scaleY:0.48,rotation:24.2,x:262.6},0).wait(1).to({scaleX:0.42,scaleY:0.45,rotation:24,x:262,y:188},0).wait(1).to({scaleX:0.41,scaleY:0.43,rotation:23.9,x:261.6},0).wait(1).to({scaleX:0.4,scaleY:0.41,rotation:23.7,x:261.1},0).wait(1).to({scaleX:0.38,scaleY:0.38,rotation:23.6,x:260.6,y:187.9},0).wait(1).to({scaleX:0.39,scaleY:0.39,rotation:23.4,x:261,y:188},0).wait(1).to({scaleX:0.41,scaleY:0.41,rotation:23.2,x:261.4},0).wait(1).to({scaleX:0.42,scaleY:0.42,rotation:23.1,x:261.8,y:187.9},0).wait(1).to({scaleX:0.43,scaleY:0.43,rotation:22.9,x:262.1,y:188},0).wait(1).to({scaleX:0.44,scaleY:0.44,rotation:22.7,x:262.5},0).wait(1).to({scaleX:0.45,scaleY:0.45,rotation:22.6,x:262.8},0).wait(1).to({scaleX:0.46,scaleY:0.46,rotation:22.4,x:263.2,y:188.1},0).wait(1).to({scaleX:0.47,scaleY:0.47,rotation:22.3,x:263.6},0).wait(1).to({scaleX:0.48,scaleY:0.48,rotation:22.1,x:264},0).wait(1).to({scaleX:0.5,scaleY:0.49,rotation:21,x:264.4,y:187.9},0).wait(1).to({scaleX:0.51,scaleY:0.5,rotation:20,x:264.8,y:187.6},0).wait(1).to({scaleX:0.52,scaleY:0.51,rotation:18.9,x:265.2,y:187.3},0).wait(1).to({scaleX:0.53,scaleY:0.53,rotation:17.8,x:265.6,y:187},0).wait(1).to({scaleX:0.53,scaleY:0.52,rotation:17.2,x:265.5,y:186.8},0).wait(1).to({scaleX:0.52,scaleY:0.52,rotation:16.5,x:265.3,y:186.6},0).wait(1).to({scaleX:0.52,scaleY:0.51,rotation:15.9,x:265.2,y:186.4},0).wait(1).to({scaleX:0.51,scaleY:0.51,rotation:15.2,x:265.1,y:186.2},0).wait(1).to({scaleX:0.51,scaleY:0.51,rotation:14.6,x:265,y:186},0).wait(1).to({scaleX:0.51,scaleY:0.5,rotation:13.9,x:264.8,y:185.8},0).wait(1).to({scaleX:0.5,scaleY:0.5,rotation:13.2,x:264.7,y:185.6},0).wait(1).to({scaleX:0.5,scaleY:0.49,rotation:12.6,x:264.6,y:185.4},0).wait(1).to({rotation:11.5,x:264.5,y:185.1},0).wait(1).to({rotation:10.5,x:264.6,y:184.9},0).wait(1).to({rotation:9.4,x:264.5,y:184.5},0).wait(1).to({rotation:8.3,y:184.2},0).wait(1).to({rotation:7.3,y:183.9},0).wait(1).to({rotation:6.2,x:264.4,y:183.6},0).wait(1).to({rotation:5.1,y:183.3},0).wait(1).to({rotation:4.1,x:264.3,y:183},0).wait(1).to({rotation:2.8,x:264.2,y:182.7},0).wait(1).to({rotation:1.5,y:182.3},0).wait(1).to({rotation:0.2,x:264.1,y:181.9},0).wait(1).to({rotation:-1.1,x:264,y:181.6},0).wait(1).to({rotation:-2.4,x:263.9,y:181.2},0).wait(1).to({rotation:-3.7,x:263.8,y:180.9},0).to({_off:true},1).wait(29));

	// drone3 virt
	this.instance_56 = new lib.drone3("synched",0);
	this.instance_56.parent = this;
	this.instance_56.setTransform(283.8,524.4,1.441,1.441,0,0,0,13.6,9.7);
	this.instance_56._off = true;

	this.instance_57 = new lib.ballai("synched",0);
	this.instance_57.parent = this;
	this.instance_57.setTransform(290.3,347.5,0.996,0.996,0,0,0,13.8,9.7);
	this.instance_57._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_56).wait(151).to({_off:false},0).wait(1).to({regX:15,regY:3.8,x:285.8,y:515.8},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).to({_off:true},1).wait(119));
	this.timeline.addTween(cjs.Tween.get(this.instance_57).wait(191).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:283,y:344.4},0).wait(1).to({x:283.2,y:344.8},0).wait(1).to({x:283.3,y:345.1},0).wait(1).to({x:283.5,y:345.5},0).wait(1).to({x:283.6,y:345.8},0).wait(1).to({x:283.8,y:346.2},0).wait(1).to({x:283.9,y:346.5},0).wait(1).to({x:284,y:346.8},0).wait(1).to({x:284.2,y:347.2},0).wait(1).to({x:284.3,y:347.5},0).wait(1).to({x:284.5,y:347.9},0).wait(1).to({x:284.6,y:348.2},0).wait(1).to({x:284.7,y:348.5},0).wait(1).to({x:284.9,y:348.9},0).wait(1).to({x:285,y:349.2},0).wait(1).to({x:285.2,y:349.6},0).wait(1).to({x:285.3,y:349.9},0).wait(1).to({x:285.5,y:350.3},0).wait(1).to({x:285.6,y:350.6},0).wait(1).to({x:285.7,y:350.9},0).wait(1).to({x:285.9,y:351.3},0).wait(1).to({x:286,y:351.6},0).wait(1).to({x:286.2,y:352},0).wait(1).to({x:286.3,y:352.3},0).wait(1).to({x:286.4,y:352.6},0).wait(1).to({x:286.6,y:353},0).wait(1).to({x:286.7,y:353.3},0).wait(1).to({x:286.9,y:353.7},0).wait(1).to({x:287,y:354},0).wait(1).to({x:287.2,y:354.4},0).wait(1).to({x:287.3,y:354.7},0).wait(1).to({x:287.4,y:355},0).wait(1).to({x:287.6,y:355.4},0).wait(1).to({x:287.7,y:355.7},0).wait(1).to({x:287.9,y:356.1},0).wait(1).to({x:288,y:356.4},0).wait(1).to({x:288.1,y:356.7},0).wait(1).to({x:288.3,y:357.1},0).wait(1).to({x:288.4,y:357.4},0).wait(1).to({x:288.6,y:357.8},0).wait(1).to({x:288.7,y:358.1},0).wait(1).to({x:288.9,y:358.5},0).wait(1).to({x:289,y:358.8},0).wait(1).to({x:288.3},0).wait(1).to({x:287.6},0).wait(1).to({x:286.8},0).wait(1).to({x:286.1},0).wait(1).to({x:285.4},0).wait(1).to({x:284.7},0).wait(1).to({x:284},0).wait(1).to({x:283.2},0).wait(1).to({x:282.5},0).wait(1).to({x:281.8},0).wait(1).to({x:281.1},0).wait(1).to({x:280.4},0).wait(1).to({x:279.6},0).wait(1).to({x:278.9},0).wait(1).to({x:278.2},0).wait(1).to({x:279.3,y:358.5},0).wait(1).to({x:280.4,y:358.2},0).wait(1).to({x:281.5,y:357.9},0).wait(1).to({x:282.5,y:357.6},0).wait(1).to({x:283.6,y:357.3},0).wait(1).to({x:284.7,y:357},0).wait(1).to({x:285.8,y:356.7},0).wait(1).to({x:286.9,y:356.4},0).wait(1).to({x:288,y:356.1},0).wait(1).to({x:289.1,y:355.8},0).wait(1).to({x:290.2,y:355.5},0).wait(1).to({x:291.2,y:355.2},0).wait(1).to({x:290.8,y:354.5},0).wait(1).to({x:290.3,y:353.8},0).wait(1).to({x:289.8,y:353.1},0).wait(1).to({x:289.4,y:352.4},0).wait(1).to({x:288.9,y:351.7},0).wait(1).to({x:288.4,y:351},0).wait(1).to({x:288,y:350.3},0).wait(1).to({x:287.5,y:349.6},0).wait(1).to({x:287,y:348.9},0).wait(1).to({x:286.6,y:348.2},0).wait(1).to({x:286.1,y:347.5},0).wait(1).to({x:285.6,y:346.8},0).wait(1).to({x:285.2,y:346},0).wait(1).to({x:284.7,y:345.3},0).wait(1).to({x:284.2,y:344.6},0).wait(1).to({x:283.8,y:343.9},0).wait(1).to({x:283.3,y:343.2},0).wait(1).to({x:282.8,y:342.5},0).wait(1).to({x:282.3,y:341.8},0).to({_off:true},1).wait(29));

	// v-l-and-b
	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.lf(["#FFFFFF","#FEFBE4"],[0,1],-70.7,-18.8,-70.7,115.8).s().p("AjAGSIAApOIF4jVIAJMjg");
	this.shape_192.setTransform(275.4,309.8,1.064,1.064);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#EA913D").s().p("AAPAZQAAgIgGgGQgGgGgHAAIgVAAIgEAAQgEgCgBgDQgCgDACgEQAGgSASgEQAFgCAFAAQAOAAALALQALALAAAOQAAAOgJALQgCACgDAAQgHAAAAgHg");
	this.shape_193.setTransform(259.2,454.9,1.064,1.064);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#EA913D").s().p("AgUBKIgDgJIgRAAQgHAAgFgFQgFgFAAgHIAAgWIgEgBQgJgDABgIIABgFIALgYQABgQAHgOQAIgOANgIQARgLARAAQAZAAATARQASASACAZQABAWgPAUQAAABAAAAQgBABAAAAQAAABAAAAQAAABAAAAIAKAhQABADgBACQgCADgCABQgHACgCgHIgKgkQgBgDABgDIACgFQAOgQgCgTQgBgUgOgOQgPgNgUgBQgNAAgNAIQgXAPAAAcIgBADIgLAYIAHACQAFACAAAFIAAAaQAAABAAABQAAAAABABQAAAAABABQAAAAABAAIAWAAQAFAAACAFIAEANQACAGgHACIgDABQgEAAgBgFg");
	this.shape_194.setTransform(258.5,457,1.064,1.064);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f().s("#EA913D").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_195.setTransform(258.6,457,1.064,1.064);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#FFFFFF").s().p("AhTBUQgjgjAAgxQAAgwAjgjQAjgiAwgBQAxABAjAiQAjAjAAAwQAAAxgjAjQgjAjgxgBQgwABgjgjg");
	this.shape_196.setTransform(258.6,457,1.064,1.064);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#EA913D").s().p("AgtBQQgGABgFgFQgEgEAAgHIAAhMQAAgGAEgFQAFgEAGAAIAIAAIAAgPQAAgQALgLQALgLAPAAQAQAAALALQALALAAAQIAAAPIAIAAQAGAAAFAEQAEAFAAAGIAABMQAAAHgEAEQgFAFgGgBgAgKAQQgEAFAAAGQAAAGAEAFQAFAEAFAAQAGAAAFgEQAEgFAAgGQAAgGgEgFQgFgFgGABQgFgBgFAFgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgKgHgHQgHgHgKAAQgJAAgHAHg");
	this.shape_197.setTransform(140.3,456.3,1.064,1.064);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f().s("#EA913D").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_198.setTransform(140.3,456.9,1.064,1.064);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_199.setTransform(140.3,456.9,1.064,1.064);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f().s("#FFFFFF").ss(1,1,1).p("Aj3lYIHvAAIAAKxInvAAg");
	this.shape_200.setTransform(320,310.3);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#FFFFFF").s().p("Aj3FZIAAqxIHvAAIAAKxg");
	this.shape_201.setTransform(320,310.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192}]},151).to({state:[{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192}]},40).to({state:[]},90).wait(29));

	// drone3 phy
	this.instance_58 = new lib.drone3("synched",0);
	this.instance_58.parent = this;
	this.instance_58.setTransform(283.8,524.4,1.441,1.441,0,0,0,13.6,9.7);
	this.instance_58._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_58).wait(151).to({_off:false},0).wait(1).to({regX:15,regY:3.8,x:285.8,y:515.8},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:13.6,regY:9.7,x:283.8,y:524.4},0).wait(1).to({regX:15,regY:3.8,x:285.9,y:516.2},0).wait(1).to({x:286.1,y:516.5},0).wait(1).to({x:286.2,y:516.9},0).wait(1).to({x:286.4,y:517.2},0).wait(1).to({x:286.5,y:517.6},0).wait(1).to({x:286.7,y:517.9},0).wait(1).to({x:286.8,y:518.2},0).wait(1).to({x:286.9,y:518.6},0).wait(1).to({x:287.1,y:518.9},0).wait(1).to({x:287.2,y:519.3},0).wait(1).to({x:287.4,y:519.6},0).wait(1).to({x:287.5,y:520},0).wait(1).to({x:287.6,y:520.3},0).wait(1).to({x:287.8,y:520.6},0).wait(1).to({x:287.9,y:521},0).wait(1).to({x:288.1,y:521.3},0).wait(1).to({x:288.2,y:521.7},0).wait(1).to({x:288.4,y:522},0).wait(1).to({x:288.5,y:522.3},0).wait(1).to({x:288.6,y:522.7},0).wait(1).to({x:288.8,y:523},0).wait(1).to({x:288.9,y:523.4},0).wait(1).to({x:289.1,y:523.7},0).wait(1).to({x:289.2,y:524.1},0).wait(1).to({x:289.3,y:524.4},0).wait(1).to({x:289.5,y:524.7},0).wait(1).to({x:289.6,y:525.1},0).wait(1).to({x:289.8,y:525.4},0).wait(1).to({x:289.9,y:525.8},0).wait(1).to({x:290.1,y:526.1},0).wait(1).to({x:290.2,y:526.4},0).wait(1).to({x:290.3,y:526.8},0).wait(1).to({x:290.5,y:527.1},0).wait(1).to({x:290.6,y:527.5},0).wait(1).to({x:290.8,y:527.8},0).wait(1).to({x:290.9,y:528.2},0).wait(1).to({x:291,y:528.5},0).wait(1).to({x:291.2,y:528.8},0).wait(1).to({x:291.3,y:529.2},0).wait(1).to({x:291.5,y:529.5},0).wait(1).to({x:291.6,y:529.9},0).wait(1).to({x:291.8,y:530.2},0).wait(1).to({x:291.9,y:530.5},0).wait(1).to({x:291.2},0).wait(1).to({x:290.5},0).wait(1).to({x:289.7},0).wait(1).to({x:289},0).wait(1).to({x:288.3},0).wait(1).to({x:287.6},0).wait(1).to({x:286.9},0).wait(1).to({x:286.2},0).wait(1).to({x:285.4},0).wait(1).to({x:284.7},0).wait(1).to({x:284},0).wait(1).to({x:283.3},0).wait(1).to({x:282.6},0).wait(1).to({x:281.9},0).wait(1).to({x:281.1},0).wait(1).to({x:282.2,y:530.3},0).wait(1).to({x:283.3,y:530},0).wait(1).to({x:284.4,y:529.7},0).wait(1).to({x:285.5,y:529.4},0).wait(1).to({x:286.5,y:529.1},0).wait(1).to({x:287.6,y:528.8},0).wait(1).to({x:288.7,y:528.5},0).wait(1).to({x:289.8,y:528.2},0).wait(1).to({x:290.9,y:527.9},0).wait(1).to({x:291.9,y:527.6},0).wait(1).to({x:293,y:527.3},0).wait(1).to({x:294.1,y:527},0).wait(1).to({x:293.6,y:526.3},0).wait(1).to({x:293.2,y:525.6},0).wait(1).to({x:292.7,y:524.9},0).wait(1).to({x:292.2,y:524.2},0).wait(1).to({x:291.8,y:523.5},0).wait(1).to({x:291.3,y:522.8},0).wait(1).to({x:290.8,y:522},0).wait(1).to({x:290.4,y:521.3},0).wait(1).to({x:289.9,y:520.6},0).wait(1).to({x:289.4,y:519.9},0).wait(1).to({x:289,y:519.2},0).wait(1).to({x:288.5,y:518.5},0).wait(1).to({x:288,y:517.8},0).wait(1).to({x:287.6,y:517.1},0).wait(1).to({x:287.1,y:516.4},0).wait(1).to({x:286.6,y:515.7},0).wait(1).to({x:286.2,y:515},0).wait(1).to({x:285.7,y:514.3},0).wait(1).to({x:285.2,y:513.5},0).to({_off:true},1).wait(29));

	// dbus phy
	this.instance_59 = new lib.car1("synched",0);
	this.instance_59.parent = this;
	this.instance_59.setTransform(280.7,605.7,1.084,1.084,0,0,0,8.2,8.4);
	this.instance_59._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_59).wait(151).to({_off:false},0).wait(1).to({regX:7.1,regY:5.7,x:279.4,y:602.7},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.2,regY:7.8,x:280.3,y:605.6},0).to({_off:true},90).wait(29));

	// dbus
	this.instance_60 = new lib.dbus("synched",0);
	this.instance_60.parent = this;
	this.instance_60.setTransform(270.2,420.5,0.909,0.909,0,0,0,7,7.5);
	this.instance_60._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_60).wait(151).to({_off:false},0).wait(1).to({regX:6.8,regY:7.4,x:270,y:420.4},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7,regY:7.5,x:270.2,y:420.5},0).to({_off:true},90).wait(29));

	// drone2 virtual
	this.instance_61 = new lib.ballai("synched",0);
	this.instance_61.parent = this;
	this.instance_61.setTransform(116.9,392.2,1.144,1.144,0,0,0,8.2,9.3);
	this.instance_61._off = true;

	this.instance_62 = new lib.drone2("synched",0);
	this.instance_62.parent = this;
	this.instance_62.setTransform(105.9,575.1,1.443,1.443,0,0,0,7.7,9.2);
	this.instance_62._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_61).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:113.4,y:392.5},0).wait(1).to({x:112.2,y:396.3},0).wait(1).to({x:111.3,y:400.3},0).wait(1).to({x:110.9,y:404.2},0).wait(1).to({y:408.2},0).wait(1).to({x:111.6,y:412.2},0).wait(1).to({x:113.1,y:415.9},0).wait(1).to({x:115.3,y:419.2},0).wait(1).to({x:118,y:422.1},0).wait(1).to({x:121.1,y:424.6},0).wait(1).to({x:124.5,y:426.8},0).wait(1).to({x:128.1,y:428.6},0).wait(1).to({x:131.8,y:430.2},0).wait(1).to({x:134.9,y:431.4},0).wait(1).to({x:138,y:432.3},0).wait(1).to({x:141.2,y:432.8},0).wait(1).to({x:144.5},0).wait(1).to({x:147.7,y:432.3},0).wait(1).to({x:150.6,y:430.9},0).wait(1).to({x:153,y:428.7},0).wait(1).to({x:154.9,y:426.1},0).wait(1).to({x:156.3,y:423.2},0).wait(1).to({x:157.2,y:420},0).wait(1).to({x:157.8,y:416.8},0).wait(1).to({y:411.8},0).wait(1).to({x:157.3,y:406.8},0).wait(1).to({x:156.1,y:401.9},0).wait(1).to({x:154.1,y:397.3},0).wait(1).to({x:151.3,y:393.2},0).wait(1).to({x:147.7,y:389.8},0).wait(1).to({x:143.4,y:387.1},0).wait(1).to({x:138.8,y:385.2},0).wait(1).to({x:135.4,y:384.4},0).wait(1).to({x:132,y:384.1},0).wait(1).to({x:128.6,y:384.4},0).wait(1).to({x:125.3,y:385.2},0).wait(1).to({x:122,y:386.2},0).wait(1).to({x:118.8,y:387.4},0).wait(1).to({x:115.5,y:388.6},0).to({_off:true},1).wait(119));
	this.timeline.addTween(cjs.Tween.get(this.instance_62).wait(191).to({_off:false},0).wait(1).to({regX:15,regY:3.7,x:116,y:569.1},0).wait(1).to({x:115.6,y:571.1},0).wait(1).to({x:115.2,y:573},0).wait(1).to({x:114.9,y:575},0).wait(1).to({x:114.7,y:577},0).wait(1).to({x:114.5,y:579},0).wait(1).to({x:114.3,y:581},0).wait(1).to({y:583},0).wait(1).to({x:114.2,y:585},0).wait(1).to({x:114.3,y:587},0).wait(1).to({x:114.4,y:589},0).wait(1).to({x:114.6,y:591},0).wait(1).to({x:114.8,y:593},0).wait(1).to({x:115.2,y:594.9},0).wait(1).to({x:115.6,y:596.9},0).wait(1).to({x:116.1,y:598.8},0).wait(1).to({x:116.8,y:600.7},0).wait(1).to({x:117.5,y:602.6},0).wait(1).to({x:118.3,y:604.4},0).wait(1).to({x:119.2,y:606.2},0).wait(1).to({x:120.2,y:607.9},0).wait(1).to({x:121.3,y:609.6},0).wait(1).to({x:122.4,y:611.2},0).wait(1).to({x:123.7,y:612.8},0).wait(1).to({x:125.1,y:614.3},0).wait(1).to({x:126.5,y:615.7},0).wait(1).to({x:127.9,y:617},0).wait(1).to({x:129.5,y:618.3},0).wait(1).to({x:131.1,y:619.5},0).wait(1).to({x:132.7,y:620.6},0).wait(1).to({x:134.4,y:621.7},0).wait(1).to({x:136.2,y:622.7},0).wait(1).to({x:138,y:623.6},0).wait(1).to({x:139.8,y:624.5},0).wait(1).to({x:141.6,y:625.3},0).wait(1).to({x:143.4,y:626.1},0).wait(1).to({x:145.3,y:626.8},0).wait(1).to({x:147.2,y:627.4},0).wait(1).to({x:149.1,y:628},0).wait(1).to({x:151,y:628.6},0).wait(1).to({x:152.9,y:629.1},0).wait(1).to({x:154.9,y:629.6},0).wait(1).to({x:156.8,y:630},0).wait(1).to({x:159.4,y:629},0).wait(1).to({x:161.8,y:627.8},0).wait(1).to({x:164.2,y:626.5},0).wait(1).to({x:166.6,y:625},0).wait(1).to({x:168.8,y:623.4},0).wait(1).to({x:170.8,y:621.6},0).wait(1).to({x:172.7,y:619.7},0).wait(1).to({x:174.4,y:617.5},0).wait(1).to({x:175.8,y:615.2},0).wait(1).to({x:177,y:612.7},0).wait(1).to({x:177.8,y:610.1},0).wait(1).to({x:178.3,y:607.4},0).wait(1).to({x:178.4,y:604.7},0).wait(1).to({x:178.3,y:601.9},0).wait(1).to({x:177.9,y:599.2},0).wait(1).to({x:177.4,y:596.6},0).wait(1).to({x:176.6,y:593.9},0).wait(1).to({x:175.6,y:591.4},0).wait(1).to({x:174.6,y:588.9},0).wait(1).to({x:173.4,y:586.4},0).wait(1).to({x:172.1,y:584},0).wait(1).to({x:170.8,y:581.6},0).wait(1).to({x:169.3,y:579.2},0).wait(1).to({x:167.9,y:577},0).wait(1).to({x:166.3,y:574.8},0).wait(1).to({x:164.6,y:572.6},0).wait(1).to({x:162.9,y:570.5},0).wait(1).to({x:161,y:568.5},0).wait(1).to({x:159.1,y:566.7},0).wait(1).to({x:157,y:564.9},0).wait(1).to({x:154.8,y:563.3},0).wait(1).to({x:152.5,y:561.9},0).wait(1).to({x:150,y:560.7},0).wait(1).to({x:147.5,y:559.8},0).wait(1).to({x:144.9,y:559.1},0).wait(1).to({x:142.2,y:558.6},0).wait(1).to({x:139.5,y:558.5},0).wait(1).to({x:136.8,y:558.6},0).wait(1).to({x:134.1,y:559},0).wait(1).to({x:131.5,y:559.6},0).wait(1).to({x:128.9,y:560.4},0).wait(1).to({x:126.3,y:561.4},0).wait(1).to({x:123.9,y:562.6},0).wait(1).to({x:121.5,y:563.9},0).wait(1).to({x:119.2,y:565.3},0).wait(1).to({x:116.9,y:566.8},0).to({_off:true},1).wait(29));

	// drone2 phy
	this.instance_63 = new lib.drone2("synched",0);
	this.instance_63.parent = this;
	this.instance_63.setTransform(105.9,575.1,1.443,1.443,0,0,0,7.7,9.2);
	this.instance_63._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_63).wait(151).to({_off:false},0).wait(1).to({regX:15,regY:3.7,x:115,y:571.2},0).wait(1).to({x:113.9,y:575.3},0).wait(1).to({x:113.1,y:579.4},0).wait(1).to({x:112.9,y:583.7},0).wait(1).to({x:113.3,y:587.9},0).wait(1).to({x:114.3,y:592},0).wait(1).to({x:116,y:595.8},0).wait(1).to({x:118.3,y:599.4},0).wait(1).to({x:121.1,y:602.5},0).wait(1).to({x:124.4,y:605.2},0).wait(1).to({x:127.9,y:607.6},0).wait(1).to({x:131.7,y:609.6},0).wait(1).to({x:135.5,y:611.3},0).wait(1).to({x:138.6,y:612.4},0).wait(1).to({x:141.8,y:613.3},0).wait(1).to({x:145,y:613.9},0).wait(1).to({x:148.2},0).wait(1).to({x:151.4,y:613.3},0).wait(1).to({x:154.4,y:612},0).wait(1).to({x:156.8,y:609.8},0).wait(1).to({x:158.7,y:607.2},0).wait(1).to({x:160,y:604.2},0).wait(1).to({x:161,y:601.1},0).wait(1).to({x:161.6,y:597.9},0).wait(1).to({y:592.8},0).wait(1).to({x:161.1,y:587.9},0).wait(1).to({x:159.9,y:583},0).wait(1).to({x:157.9,y:578.4},0).wait(1).to({x:155.1,y:574.3},0).wait(1).to({x:151.5,y:570.8},0).wait(1).to({x:147.2,y:568.2},0).wait(1).to({x:142.5,y:566.3},0).wait(1).to({x:138.9,y:565.3},0).wait(1).to({x:135.2,y:564.6},0).wait(1).to({x:131.4,y:564.3},0).wait(1).to({x:127.7},0).wait(1).to({x:123.9,y:564.6},0).wait(1).to({x:120.2,y:565.4},0).wait(1).to({x:116.6,y:566.5},0).wait(1).to({regX:7.7,regY:9.2,x:105.9,y:575.1},0).wait(1).to({regX:15,regY:3.7,x:116,y:569.1},0).wait(1).to({x:115.6,y:571.1},0).wait(1).to({x:115.2,y:573},0).wait(1).to({x:114.9,y:575},0).wait(1).to({x:114.7,y:577},0).wait(1).to({x:114.5,y:579},0).wait(1).to({x:114.3,y:581},0).wait(1).to({y:583},0).wait(1).to({x:114.2,y:585},0).wait(1).to({x:114.3,y:587},0).wait(1).to({x:114.4,y:589},0).wait(1).to({x:114.6,y:591},0).wait(1).to({x:114.8,y:593},0).wait(1).to({x:115.2,y:594.9},0).wait(1).to({x:115.6,y:596.9},0).wait(1).to({x:116.1,y:598.8},0).wait(1).to({x:116.8,y:600.7},0).wait(1).to({x:117.5,y:602.6},0).wait(1).to({x:118.3,y:604.4},0).wait(1).to({x:119.2,y:606.2},0).wait(1).to({x:120.2,y:607.9},0).wait(1).to({x:121.3,y:609.6},0).wait(1).to({x:122.4,y:611.2},0).wait(1).to({x:123.7,y:612.8},0).wait(1).to({x:125.1,y:614.3},0).wait(1).to({x:126.5,y:615.7},0).wait(1).to({x:127.9,y:617},0).wait(1).to({x:129.5,y:618.3},0).wait(1).to({x:131.1,y:619.5},0).wait(1).to({x:132.7,y:620.6},0).wait(1).to({x:134.4,y:621.7},0).wait(1).to({x:136.2,y:622.7},0).wait(1).to({x:138,y:623.6},0).wait(1).to({x:139.8,y:624.5},0).wait(1).to({x:141.6,y:625.3},0).wait(1).to({x:143.4,y:626.1},0).wait(1).to({x:145.3,y:626.8},0).wait(1).to({x:147.2,y:627.4},0).wait(1).to({x:149.1,y:628},0).wait(1).to({x:151,y:628.6},0).wait(1).to({x:152.9,y:629.1},0).wait(1).to({x:154.9,y:629.6},0).wait(1).to({x:156.8,y:630},0).wait(1).to({x:159.4,y:629},0).wait(1).to({x:161.8,y:627.8},0).wait(1).to({x:164.2,y:626.5},0).wait(1).to({x:166.6,y:625},0).wait(1).to({x:168.8,y:623.4},0).wait(1).to({x:170.8,y:621.6},0).wait(1).to({x:172.7,y:619.7},0).wait(1).to({x:174.4,y:617.5},0).wait(1).to({x:175.8,y:615.2},0).wait(1).to({x:177,y:612.7},0).wait(1).to({x:177.8,y:610.1},0).wait(1).to({x:178.3,y:607.4},0).wait(1).to({x:178.4,y:604.7},0).wait(1).to({x:178.3,y:601.9},0).wait(1).to({x:177.9,y:599.2},0).wait(1).to({x:177.4,y:596.6},0).wait(1).to({x:176.6,y:593.9},0).wait(1).to({x:175.6,y:591.4},0).wait(1).to({x:174.6,y:588.9},0).wait(1).to({x:173.4,y:586.4},0).wait(1).to({x:172.1,y:584},0).wait(1).to({x:170.8,y:581.6},0).wait(1).to({x:169.3,y:579.2},0).wait(1).to({x:167.9,y:577},0).wait(1).to({x:166.3,y:574.8},0).wait(1).to({x:164.6,y:572.6},0).wait(1).to({x:162.9,y:570.5},0).wait(1).to({x:161,y:568.5},0).wait(1).to({x:159.1,y:566.7},0).wait(1).to({x:157,y:564.9},0).wait(1).to({x:154.8,y:563.3},0).wait(1).to({x:152.5,y:561.9},0).wait(1).to({x:150,y:560.7},0).wait(1).to({x:147.5,y:559.8},0).wait(1).to({x:144.9,y:559.1},0).wait(1).to({x:142.2,y:558.6},0).wait(1).to({x:139.5,y:558.5},0).wait(1).to({x:136.8,y:558.6},0).wait(1).to({x:134.1,y:559},0).wait(1).to({x:131.5,y:559.6},0).wait(1).to({x:128.9,y:560.4},0).wait(1).to({x:126.3,y:561.4},0).wait(1).to({x:123.9,y:562.6},0).wait(1).to({x:121.5,y:563.9},0).wait(1).to({x:119.2,y:565.3},0).wait(1).to({x:116.9,y:566.8},0).to({_off:true},1).wait(29));

	// drone1 virt
	this.instance_64 = new lib.drone1("synched",0);
	this.instance_64.parent = this;
	this.instance_64.setTransform(135.3,520.9,1.42,1.42,0,0,0,7.3,7.5);
	this.instance_64._off = true;

	this.instance_65 = new lib.ballai("synched",0);
	this.instance_65.parent = this;
	this.instance_65.setTransform(141.8,337.8,1.027,1.027,0,0,0,7.9,7.9);
	this.instance_65._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_64).wait(151).to({_off:false},0).wait(1).to({regX:15,regY:3.8,x:146.2,y:515.6},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).to({_off:true},1).wait(119));
	this.timeline.addTween(cjs.Tween.get(this.instance_65).wait(191).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:139.5,y:336.2},0).wait(1).to({x:138.9,y:336.3},0).wait(1).to({x:138.2,y:336.4},0).wait(1).to({x:137.5,y:336.5},0).wait(1).to({x:136.9,y:336.6},0).wait(1).to({x:136.2,y:336.7},0).wait(1).to({x:135.6,y:336.9},0).wait(1).to({x:134.9,y:337.1},0).wait(1).to({x:134.3,y:337.3},0).wait(1).to({x:133.6,y:337.5},0).wait(1).to({x:133,y:337.7},0).wait(1).to({x:132.4,y:338},0).wait(1).to({x:131.8,y:338.3},0).wait(1).to({x:131.2,y:338.7},0).wait(1).to({x:130.7,y:339.1},0).wait(1).to({x:130.2,y:339.6},0).wait(1).to({x:129.8,y:340.1},0).wait(1).to({x:129.4,y:340.7},0).wait(1).to({x:129.2,y:341.3},0).wait(1).to({x:129.1,y:341.9},0).wait(1).to({x:129,y:342.6},0).wait(1).to({x:129.1,y:343.3},0).wait(1).to({x:129.2,y:343.9},0).wait(1).to({x:128.7,y:345.1},0).wait(1).to({x:128.3,y:346.2},0).wait(1).to({x:127.9,y:347.3},0).wait(1).to({x:127.6,y:348.5},0).wait(1).to({y:349.7},0).wait(1).to({x:127.8,y:350.9},0).wait(1).to({x:128.5,y:351.9},0).wait(1).to({x:129.5,y:352.6},0).wait(1).to({x:130.7,y:353},0).wait(1).to({x:131.9,y:353.1},0).wait(1).to({x:133.1},0).wait(1).to({x:134.3},0).wait(1).to({x:135.5,y:352.9},0).wait(1).to({x:136.7,y:352.7},0).wait(1).to({x:137.4,y:352.8},0).wait(1).to({x:138.1},0).wait(1).to({x:138.8},0).wait(1).to({x:139.5},0).wait(1).to({x:140.2},0).wait(1).to({x:140.9,y:352.7},0).wait(1).to({x:141.6},0).wait(1).to({x:142.3,y:352.6},0).wait(1).to({x:143,y:352.5},0).wait(1).to({x:143.7,y:352.4},0).wait(1).to({x:144.4,y:352.2},0).wait(1).to({x:145,y:352},0).wait(1).to({x:145.7,y:351.8},0).wait(1).to({x:146.3,y:351.5},0).wait(1).to({x:147,y:351.2},0).wait(1).to({x:147.5,y:350.8},0).wait(1).to({x:148.5,y:349.1},0).wait(1).to({x:149.2,y:347.3},0).wait(1).to({x:149.6,y:345.4},0).wait(1).to({y:343.5},0).wait(1).to({x:149,y:341.7},0).wait(1).to({x:148,y:340.1},0).wait(1).to({x:146.5,y:338.8},0).wait(1).to({x:144.9,y:337.7},0).wait(1).to({x:143.2,y:336.8},0).wait(1).to({x:141.4,y:336},0).wait(1).to({x:139.9,y:335.1},0).wait(1).to({x:138.3,y:334.2},0).wait(1).to({x:136.6,y:333.6},0).wait(1).to({x:134.8,y:333.2},0).wait(1).to({x:133},0).wait(1).to({x:131.2,y:333.4},0).wait(1).to({x:129.5,y:333.9},0).wait(1).to({x:127.9,y:334.7},0).wait(1).to({x:126.3,y:335.7},0).wait(1).to({x:127.1,y:336.5},0).wait(1).to({x:127.9,y:337.2},0).wait(1).to({x:128.7,y:337.8},0).wait(1).to({x:129.5,y:338.4},0).wait(1).to({x:130.4,y:338.9},0).wait(1).to({x:131.4,y:339.3},0).wait(1).to({x:132.4,y:339.6},0).wait(1).to({x:133.4,y:339.8},0).wait(1).to({x:134.4},0).wait(1).to({x:135.5,y:339.7},0).wait(1).to({x:136.5,y:339.4},0).wait(1).to({x:137.4,y:339},0).wait(1).to({x:138.3,y:338.5},0).wait(1).to({x:139.2,y:337.9},0).wait(1).to({x:139.9,y:337.2},0).wait(1).to({x:140.7,y:336.5},0).wait(1).to({x:141.4,y:335.7},0).to({_off:true},1).wait(29));

	// drone1 phy
	this.instance_66 = new lib.drone1("synched",0);
	this.instance_66.parent = this;
	this.instance_66.setTransform(135.3,520.9,1.42,1.42,0,0,0,7.3,7.5);
	this.instance_66._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_66).wait(151).to({_off:false},0).wait(1).to({regX:15,regY:3.8,x:146.2,y:515.6},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.5,regY:7.5,x:135.9,y:521.2},0).wait(1).to({regX:15,regY:3.8,x:145.8,y:516},0).wait(1).to({x:145.2,y:516.1},0).wait(1).to({x:144.5,y:516.2},0).wait(1).to({x:143.8,y:516.3},0).wait(1).to({x:143.2,y:516.4},0).wait(1).to({x:142.5,y:516.5},0).wait(1).to({x:141.9,y:516.7},0).wait(1).to({x:141.2,y:516.9},0).wait(1).to({x:140.6,y:517.1},0).wait(1).to({x:139.9,y:517.3},0).wait(1).to({x:139.3,y:517.5},0).wait(1).to({x:138.7,y:517.8},0).wait(1).to({x:138.1,y:518.1},0).wait(1).to({x:137.5,y:518.5},0).wait(1).to({x:137,y:518.9},0).wait(1).to({x:136.5,y:519.4},0).wait(1).to({x:136.1,y:519.9},0).wait(1).to({x:135.8,y:520.5},0).wait(1).to({x:135.5,y:521.1},0).wait(1).to({x:135.4,y:521.8},0).wait(1).to({y:522.5},0).wait(1).to({x:135.5,y:523.1},0).wait(1).to({x:135.6,y:523.8},0).wait(1).to({x:135.1,y:524.9},0).wait(1).to({x:134.6,y:526},0).wait(1).to({x:134.2,y:527.2},0).wait(1).to({x:134,y:528.4},0).wait(1).to({x:133.9,y:529.6},0).wait(1).to({x:134.2,y:530.8},0).wait(1).to({x:134.9,y:531.8},0).wait(1).to({x:135.8,y:532.5},0).wait(1).to({x:137,y:532.8},0).wait(1).to({x:138.2,y:533},0).wait(1).to({x:139.4},0).wait(1).to({x:140.6},0).wait(1).to({x:141.8,y:532.8},0).wait(1).to({x:143,y:532.6},0).wait(1).to({x:143.8,y:532.7},0).wait(1).to({x:144.5},0).wait(1).to({x:145.2},0).wait(1).to({x:145.9},0).wait(1).to({x:146.6,y:532.6},0).wait(1).to({x:147.3},0).wait(1).to({x:148,y:532.5},0).wait(1).to({x:148.7,y:532.4},0).wait(1).to({x:149.4,y:532.3},0).wait(1).to({x:150,y:532.2},0).wait(1).to({x:150.7,y:532},0).wait(1).to({x:151.4,y:531.8},0).wait(1).to({x:152.1,y:531.6},0).wait(1).to({x:152.7,y:531.3},0).wait(1).to({x:153.4,y:531},0).wait(1).to({x:153.9,y:530.6},0).wait(1).to({x:154.9,y:528.9},0).wait(1).to({x:155.6,y:527.1},0).wait(1).to({x:156,y:525.3},0).wait(1).to({y:523.3},0).wait(1).to({x:155.4,y:521.5},0).wait(1).to({x:154.3,y:519.9},0).wait(1).to({x:152.9,y:518.6},0).wait(1).to({x:151.3,y:517.5},0).wait(1).to({x:149.6,y:516.6},0).wait(1).to({x:147.7,y:515.9},0).wait(1).to({x:146.2,y:514.9},0).wait(1).to({x:144.6,y:514.1},0).wait(1).to({x:142.9,y:513.5},0).wait(1).to({x:141.1,y:513.1},0).wait(1).to({x:139.3,y:513},0).wait(1).to({x:137.6,y:513.2},0).wait(1).to({x:135.8,y:513.8},0).wait(1).to({x:134.2,y:514.6},0).wait(1).to({x:132.7,y:515.6},0).wait(1).to({x:133.4,y:516.3},0).wait(1).to({x:134.2,y:517},0).wait(1).to({x:135,y:517.6},0).wait(1).to({x:135.9,y:518.2},0).wait(1).to({x:136.8,y:518.7},0).wait(1).to({x:137.7,y:519.1},0).wait(1).to({x:138.7,y:519.4},0).wait(1).to({x:139.7,y:519.6},0).wait(1).to({x:140.8},0).wait(1).to({x:141.8,y:519.5},0).wait(1).to({x:142.8,y:519.2},0).wait(1).to({x:143.8,y:518.8},0).wait(1).to({x:144.7,y:518.3},0).wait(1).to({x:145.5,y:517.7},0).wait(1).to({x:146.3,y:517.1},0).wait(1).to({x:147,y:516.4},0).wait(1).to({x:147.7,y:515.6},0).to({_off:true},1).wait(29));

	// ped1 phy
	this.instance_67 = new lib.ped1("synched",0);
	this.instance_67.parent = this;
	this.instance_67.setTransform(232.4,646.2,1.03,1.03,0,0,0,7.2,7);
	this.instance_67._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_67).wait(151).to({_off:false},0).wait(1).to({regX:2,regY:6.2,x:227,y:645.3},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.3,regY:7,x:232.5,y:646.2},0).wait(1).to({regX:2,regY:6.2,x:225.6},0).wait(1).to({x:224.2,y:647},0).wait(1).to({x:222.7,y:647.8},0).wait(1).to({x:221.3,y:648.6},0).wait(1).to({x:219.9,y:649.5},0).wait(1).to({x:218.5,y:650.3},0).wait(1).to({x:217.1,y:651.1},0).wait(1).to({x:215.6,y:651.9},0).wait(1).to({x:214.2,y:652.8},0).wait(1).to({x:212.8,y:653.6},0).wait(1).to({x:211.4,y:654.4},0).wait(1).to({x:209.9,y:655.2},0).wait(1).to({x:208.7},0).wait(1).to({x:207.5},0).wait(1).to({x:206.2},0).wait(1).to({x:205},0).wait(1).to({x:203.8},0).wait(1).to({x:202.5},0).wait(1).to({x:201.3},0).wait(1).to({x:200.1},0).wait(1).to({x:198.8},0).wait(1).to({x:197.6},0).wait(1).to({x:196.4},0).wait(1).to({x:195.1},0).wait(1).to({x:193.9},0).wait(1).to({x:192.7},0).wait(1).to({x:191.4},0).wait(1).to({x:190.2},0).wait(1).to({x:189},0).wait(1).to({x:187.7},0).wait(1).to({x:186.5},0).wait(1).to({x:185.3},0).wait(1).to({x:184},0).wait(1).to({x:182.8},0).wait(1).to({x:181.6},0).wait(1).to({x:180.3},0).wait(1).to({y:654.1},0).wait(1).to({y:652.9},0).wait(1).to({y:651.8},0).wait(1).to({y:650.6},0).wait(1).to({y:649.5},0).wait(1).to({y:648.3},0).wait(1).to({y:647.2},0).wait(1).to({y:646},0).wait(1).to({y:644.9},0).wait(1).to({y:643.7},0).wait(1).to({y:642.6},0).wait(1).to({y:641.4},0).wait(1).to({y:640.3},0).wait(1).to({y:639.2},0).wait(1).to({y:638},0).wait(1).to({y:636.8},0).wait(1).to({x:181.8,y:636.9},0).wait(1).to({x:183.3,y:637},0).wait(1).to({x:184.8,y:637.1},0).wait(1).to({x:186.3,y:637.2},0).wait(1).to({x:187.8,y:637.3},0).wait(1).to({x:189.3,y:637.4},0).wait(1).to({x:190.8,y:637.5},0).wait(1).to({x:192.3},0).wait(1).to({x:193.8,y:637.6},0).wait(1).to({x:195.3,y:637.7},0).wait(1).to({x:196.8,y:637.8},0).wait(1).to({x:198.3,y:637.9},0).wait(1).to({x:199.8,y:638},0).wait(1).to({x:201.3,y:638.1},0).wait(1).to({x:202.8,y:638.2},0).wait(1).to({x:204.2},0).wait(1).to({x:205.3,y:638.6},0).wait(1).to({x:206.4,y:638.9},0).wait(1).to({x:207.5,y:639.3},0).wait(1).to({x:208.6,y:639.6},0).wait(1).to({x:209.7,y:639.9},0).wait(1).to({x:210.8,y:640.3},0).wait(1).to({x:211.9,y:640.6},0).wait(1).to({x:213,y:640.9},0).wait(1).to({x:214.1,y:641.3},0).wait(1).to({x:215.2,y:641.6},0).wait(1).to({x:216.2,y:641.9},0).wait(1).to({x:217.3,y:642.3},0).wait(1).to({x:218.4,y:642.6},0).wait(1).to({x:219.5,y:642.9},0).wait(1).to({x:220.6,y:643.3},0).wait(1).to({x:221.7,y:643.6},0).wait(1).to({x:222.8,y:644},0).wait(1).to({x:223.9,y:644.3},0).wait(1).to({x:225,y:644.6},0).wait(1).to({x:226.1,y:645},0).wait(1).to({x:227.1,y:645.3},0).to({_off:true},1).wait(29));

	// ped3 phy
	this.instance_68 = new lib.ped3("synched",0);
	this.instance_68.parent = this;
	this.instance_68.setTransform(198.3,649.5,1.03,1.03,0,0,0,7.7,7);
	this.instance_68._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_68).wait(151).to({_off:false},0).wait(1).to({regX:2.1,regY:6.2,x:192.5,y:648.7},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.5,regY:7.2,x:198,y:649.6},0).to({_off:true},90).wait(29));

	// ped3
	this.instance_69 = new lib.vball("synched",0);
	this.instance_69.parent = this;
	this.instance_69.setTransform(196,466.4,1.03,1.03,0,0,0,7.7,7.2);
	this.instance_69._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_69).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:194.6,y:465.4},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.5,regY:7.2,x:195.8,y:466.4},0).to({_off:true},90).wait(29));

	// ped2 phy
	this.instance_70 = new lib.ped2("synched",0);
	this.instance_70.parent = this;
	this.instance_70.setTransform(193.8,628,1.03,1.03,0,0,0,7.6,7.2);
	this.instance_70._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_70).wait(151).to({_off:false},0).wait(1).to({regX:2.1,regY:6.2,x:188,y:627},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.5,regY:7.2,x:193.7,y:628},0).to({_off:true},90).wait(29));

	// ped2
	this.instance_71 = new lib.vball("synched",0);
	this.instance_71.parent = this;
	this.instance_71.setTransform(192.9,440.5,1.03,1.03,0,0,0,7.5,7.2);
	this.instance_71._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_71).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:191.7,y:439.6},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.5,regY:7.2,x:192.7,y:440.5},0).to({_off:true},90).wait(29));

	// ped1
	this.instance_72 = new lib.vball("synched",0);
	this.instance_72.parent = this;
	this.instance_72.setTransform(226,459,1.03,1.03,0,0,0,7.3,7.2);
	this.instance_72._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_72).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:225,y:458},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:7.2,regY:7.3,x:226,y:459},0).wait(1).to({regX:6.4,regY:6.3,x:223.7,y:458.8},0).wait(1).to({x:222.3,y:459.6},0).wait(1).to({x:220.9,y:460.5},0).wait(1).to({x:219.5,y:461.3},0).wait(1).to({x:218.1,y:462.1},0).wait(1).to({x:216.6,y:462.9},0).wait(1).to({x:215.2,y:463.8},0).wait(1).to({x:213.8,y:464.6},0).wait(1).to({x:212.4,y:465.4},0).wait(1).to({x:211,y:466.2},0).wait(1).to({x:209.6,y:467.1},0).wait(1).to({x:208.1,y:467.9},0).wait(1).to({x:206.9},0).wait(1).to({x:205.7},0).wait(1).to({x:204.4},0).wait(1).to({x:203.2},0).wait(1).to({x:202},0).wait(1).to({x:200.7},0).wait(1).to({x:199.5},0).wait(1).to({x:198.3},0).wait(1).to({x:197},0).wait(1).to({x:195.8},0).wait(1).to({x:194.6},0).wait(1).to({x:193.3},0).wait(1).to({x:192.1},0).wait(1).to({x:190.9},0).wait(1).to({x:189.6},0).wait(1).to({x:188.4},0).wait(1).to({x:187.2},0).wait(1).to({x:185.9},0).wait(1).to({x:184.7},0).wait(1).to({x:183.5},0).wait(1).to({x:182.2},0).wait(1).to({x:181},0).wait(1).to({x:179.8},0).wait(1).to({x:178.5},0).wait(1).to({y:466.7},0).wait(1).to({y:465.6},0).wait(1).to({y:464.4},0).wait(1).to({y:463.3},0).wait(1).to({y:462.1},0).wait(1).to({y:461},0).wait(1).to({y:459.8},0).wait(1).to({y:458.7},0).wait(1).to({y:457.5},0).wait(1).to({y:456.4},0).wait(1).to({y:455.2},0).wait(1).to({y:454.1},0).wait(1).to({y:452.9},0).wait(1).to({y:451.8},0).wait(1).to({y:450.6},0).wait(1).to({y:449.4},0).wait(1).to({x:180,y:449.5},0).wait(1).to({x:181.5,y:449.6},0).wait(1).to({x:183,y:449.7},0).wait(1).to({x:184.5,y:449.8},0).wait(1).to({x:186,y:449.9},0).wait(1).to({x:187.5,y:450},0).wait(1).to({x:189,y:450.1},0).wait(1).to({x:190.5,y:450.2},0).wait(1).to({x:192,y:450.3},0).wait(1).to({x:193.5,y:450.4},0).wait(1).to({x:194.9},0).wait(1).to({x:196.4,y:450.5},0).wait(1).to({x:197.9,y:450.6},0).wait(1).to({x:199.4,y:450.7},0).wait(1).to({x:200.9,y:450.8},0).wait(1).to({x:202.4,y:450.9},0).wait(1).to({x:203.5,y:451.2},0).wait(1).to({x:204.6,y:451.6},0).wait(1).to({x:205.7,y:451.9},0).wait(1).to({x:206.8,y:452.2},0).wait(1).to({x:207.9,y:452.6},0).wait(1).to({x:208.9,y:452.9},0).wait(1).to({x:210,y:453.2},0).wait(1).to({x:211.1,y:453.6},0).wait(1).to({x:212.2,y:453.9},0).wait(1).to({x:213.3,y:454.3},0).wait(1).to({x:214.4,y:454.6},0).wait(1).to({x:215.5,y:454.9},0).wait(1).to({x:216.6,y:455.3},0).wait(1).to({x:217.7,y:455.6},0).wait(1).to({x:218.8,y:455.9},0).wait(1).to({x:219.8,y:456.3},0).wait(1).to({x:220.9,y:456.6},0).wait(1).to({x:222,y:456.9},0).wait(1).to({x:223.1,y:457.3},0).wait(1).to({x:224.2,y:457.6},0).wait(1).to({x:225.3,y:457.9},0).to({_off:true},1).wait(29));

	// drone2
	this.instance_73 = new lib.vball("synched",0);
	this.instance_73.parent = this;
	this.instance_73.setTransform(116.7,389.4,1.03,1.03,0,0,0,7.5,7.5);
	this.instance_73._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_73).wait(191).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:115.1,y:390.2},0).wait(1).to({x:114.7,y:392.1},0).wait(1).to({x:114.4,y:394.1},0).wait(1).to({x:114.1,y:396.1},0).wait(1).to({x:113.8,y:398.1},0).wait(1).to({x:113.6,y:400},0).wait(1).to({x:113.5,y:402},0).wait(1).to({x:113.4,y:404},0).wait(1).to({y:406},0).wait(1).to({y:408},0).wait(1).to({x:113.5,y:410},0).wait(1).to({x:113.7,y:412},0).wait(1).to({x:114,y:414},0).wait(1).to({x:114.3,y:416},0).wait(1).to({x:114.8,y:417.9},0).wait(1).to({x:115.3,y:419.9},0).wait(1).to({x:115.9,y:421.8},0).wait(1).to({x:116.6,y:423.6},0).wait(1).to({x:117.4,y:425.5},0).wait(1).to({x:118.3,y:427.3},0).wait(1).to({x:119.3,y:429},0).wait(1).to({x:120.4,y:430.7},0).wait(1).to({x:121.6,y:432.3},0).wait(1).to({x:122.9,y:433.8},0).wait(1).to({x:124.2,y:435.3},0).wait(1).to({x:125.6,y:436.7},0).wait(1).to({x:127.1,y:438.1},0).wait(1).to({x:128.6,y:439.3},0).wait(1).to({x:130.2,y:440.5},0).wait(1).to({x:131.9,y:441.7},0).wait(1).to({x:133.6,y:442.7},0).wait(1).to({x:135.3,y:443.7},0).wait(1).to({x:137.1,y:444.7},0).wait(1).to({x:138.9,y:445.5},0).wait(1).to({x:140.7,y:446.4},0).wait(1).to({x:142.6,y:447.1},0).wait(1).to({x:144.5,y:447.8},0).wait(1).to({x:146.3,y:448.5},0).wait(1).to({x:148.2,y:449.1},0).wait(1).to({x:150.2,y:449.6},0).wait(1).to({x:152.1,y:450.2},0).wait(1).to({x:154,y:450.7},0).wait(1).to({x:156,y:451.1},0).wait(1).to({x:158.5,y:450},0).wait(1).to({x:161,y:448.8},0).wait(1).to({x:163.4,y:447.5},0).wait(1).to({x:165.7,y:446.1},0).wait(1).to({x:167.9,y:444.4},0).wait(1).to({x:170,y:442.7},0).wait(1).to({x:171.9,y:440.7},0).wait(1).to({x:173.6,y:438.5},0).wait(1).to({x:175,y:436.2},0).wait(1).to({x:176.1,y:433.7},0).wait(1).to({x:176.9,y:431.1},0).wait(1).to({x:177.4,y:428.4},0).wait(1).to({x:177.5,y:425.7},0).wait(1).to({x:177.4,y:423},0).wait(1).to({x:177,y:420.2},0).wait(1).to({x:176.5,y:417.6},0).wait(1).to({x:175.7,y:415},0).wait(1).to({x:174.7,y:412.4},0).wait(1).to({x:173.7,y:409.9},0).wait(1).to({x:172.5,y:407.4},0).wait(1).to({x:171.2,y:405},0).wait(1).to({x:169.9,y:402.6},0).wait(1).to({x:168.4,y:400.2},0).wait(1).to({x:167,y:398},0).wait(1).to({x:165.4,y:395.8},0).wait(1).to({x:163.7,y:393.6},0).wait(1).to({x:162,y:391.5},0).wait(1).to({x:160.1,y:389.6},0).wait(1).to({x:158.2,y:387.7},0).wait(1).to({x:156.1,y:385.9},0).wait(1).to({x:153.9,y:384.4},0).wait(1).to({x:151.6,y:382.9},0).wait(1).to({x:149.2,y:381.7},0).wait(1).to({x:146.6,y:380.8},0).wait(1).to({x:144,y:380.1},0).wait(1).to({x:141.3,y:379.7},0).wait(1).to({x:138.6,y:379.5},0).wait(1).to({x:135.9,y:379.7},0).wait(1).to({x:133.2,y:380},0).wait(1).to({x:130.6,y:380.7},0).wait(1).to({x:128,y:381.5},0).wait(1).to({x:125.5,y:382.5},0).wait(1).to({x:123,y:383.6},0).wait(1).to({x:120.6,y:384.9},0).wait(1).to({x:118.3,y:386.3},0).wait(1).to({x:116,y:387.8},0).to({_off:true},1).wait(29));

	// v-boundary
	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f().s("#FFFFFF").ss(1,1,1).p("ADcAAIm3AA");
	this.shape_202.setTransform(81.7,452.7);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#FFFFFF").s().p("AjbMXIAA4tIG3AAIAAYtg");
	this.shape_203.setTransform(81.7,373.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_203},{t:this.shape_202}]},151).to({state:[{t:this.shape_203},{t:this.shape_202}]},40).to({state:[]},90).wait(29));

	// phy mask
	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.lf(["#FFFFFF","#E4F3FC"],[0,1],-67.3,-19.1,-67.3,115.6).s().p("AjeC1IgGlpIHDAAIAGFpg");
	this.shape_204.setTransform(276.6,478.9,1.155,1.155);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.lf(["#FFFFFF","#E4F3FC"],[0,1],30.5,-70.8,30.5,63.9).s().p("AlPobIKfAEIAAL8IqeE3g");
	this.shape_205.setTransform(130.5,537.6,1.155,1.155);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.lf(["#FFFFFF","#E4F3FC"],[0,1],62.8,-67.3,62.8,67.4).s().p("AkOqgIIdACIgNP2IoQFJg");
	this.shape_206.setTransform(122.7,534.6,1.155,1.155);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.lf(["#FFFFFF","#E4F3FC"],[0,1],27.8,-69.2,27.8,65.4).s().p("Ak1oIIJrABIAAL8IpiEUg");
	this.shape_207.setTransform(126,530,1.155,1.155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_206},{t:this.shape_205},{t:this.shape_204}]},151).to({state:[{t:this.shape_206},{t:this.shape_207},{t:this.shape_204}]},40).to({state:[]},90).wait(29));

	// car1 con
	this.instance_74 = new lib.node("synched",0);
	this.instance_74.parent = this;
	this.instance_74.setTransform(140.9,207.7,1.008,1.008,0,0,0,9.6,8.3);
	this.instance_74._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_74).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,x:137.6,y:205.7},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:10,regY:8.3,x:138,y:207.6},0).wait(1).to({regX:6.4,regY:6.4,x:136.2,y:206.8},0).wait(1).to({x:138,y:207.9},0).wait(1).to({x:139.9,y:209},0).wait(1).to({x:141.7,y:210.1},0).wait(1).to({x:143.6,y:211.1},0).wait(1).to({x:145.4,y:212.2},0).wait(1).to({x:147.2,y:213.3},0).wait(1).to({x:149.1,y:214.4},0).wait(1).to({x:150.9,y:215.5},0).wait(1).to({x:152.8,y:216.6},0).wait(1).to({x:154.6,y:217.7},0).wait(1).to({x:156.4,y:218.8},0).wait(1).to({x:158.3,y:219.8},0).wait(1).to({x:160.1,y:220.9},0).wait(1).to({x:162,y:222},0).wait(1).to({x:163.8,y:223.1},0).wait(1).to({x:165.7,y:224.2},0).wait(1).to({x:167.5,y:225.3},0).wait(1).to({x:169.3,y:226.4},0).wait(1).to({x:171.2,y:227.5},0).wait(1).to({x:173,y:228.6},0).wait(1).to({x:174.9,y:229.6},0).wait(1).to({x:176.7,y:230.7},0).wait(1).to({x:178.5,y:231.8},0).wait(1).to({x:180.4,y:232.9},0).wait(1).to({x:182.2,y:234},0).wait(1).to({x:184.1,y:235.1},0).wait(1).to({x:185.9,y:236.2},0).wait(1).to({x:187.8,y:237.3},0).wait(1).to({x:189.6,y:238.3},0).wait(1).to({x:191.4,y:239.4},0).wait(1).to({x:193.3,y:240.5},0).wait(1).to({x:195.1,y:241.6},0).wait(1).to({x:197,y:242.7},0).wait(1).to({x:198.8,y:243.8},0).wait(1).to({x:200.6,y:244.9},0).wait(1).to({x:202.5,y:246},0).wait(1).to({x:204.3,y:247.1},0).wait(1).to({x:206.2,y:248.1},0).wait(1).to({x:208,y:249.2},0).wait(1).to({x:209.9,y:250.3},0).wait(1).to({x:211.7,y:251.4},0).wait(1).to({x:213.5,y:252.5},0).wait(1).to({x:215.4,y:253.6},0).wait(1).to({x:217.2,y:254.7},0).wait(1).to({x:219.1,y:255.8},0).wait(1).to({x:220.9,y:256.8},0).wait(1).to({x:222.7,y:257.9},0).wait(1).to({x:224.6,y:259},0).wait(1).to({x:226.4,y:260.1},0).wait(1).to({x:228.3,y:261.2},0).wait(1).to({x:230.1,y:262.3},0).wait(1).to({x:232,y:263.4},0).wait(1).to({x:233.8,y:264.5},0).wait(1).to({x:235.6,y:265.6},0).wait(1).to({x:237.5,y:266.6},0).wait(1).to({x:239.3,y:267.7},0).wait(1).to({x:241.2,y:268.8},0).wait(1).to({x:243,y:269.9},0).wait(1).to({x:244.8,y:271},0).wait(1).to({x:246.7,y:272.1},0).wait(1).to({x:248.5,y:273.2},0).wait(1).to({x:250.4,y:274.3},0).wait(1).to({x:252.2,y:275.3},0).wait(1).to({x:254.1,y:276.4},0).wait(1).to({x:255.9,y:277.5},0).wait(1).to({x:257.7,y:278.6},0).wait(1).to({x:259.6,y:279.7},0).wait(1).to({x:261.4,y:280.8},0).wait(1).to({x:263.3,y:281.9},0).wait(1).to({x:265.1,y:283},0).wait(1).to({x:266.9,y:284.1},0).wait(1).to({x:268.8,y:285.1},0).wait(1).to({x:270.6,y:286.2},0).wait(1).to({x:272.5,y:287.3},0).wait(1).to({x:274.3,y:288.4},0).wait(1).to({x:276.2,y:289.5},0).wait(1).to({x:278,y:290.6},0).wait(1).to({x:279.8,y:291.7},0).wait(1).to({x:281.7,y:292.8},0).wait(1).to({x:283.5,y:293.8},0).wait(1).to({x:285.4,y:294.9},0).wait(1).to({x:287.2,y:296},0).wait(1).to({x:289,y:297.1},0).wait(1).to({x:290.9,y:298.2},0).wait(1).to({x:292.7,y:299.3},0).wait(1).to({x:294.6,y:300.4},0).wait(1).to({x:296.4,y:301.5},0).wait(1).to({x:298.2,y:302.5},0).to({_off:true},1).wait(29));

	// bus1 phy con
	this.instance_75 = new lib.node("synched",0);
	this.instance_75.parent = this;
	this.instance_75.setTransform(124.6,197.1,1.133,0.997,2.8,0,0,13.8,11.2);
	this.instance_75._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_75).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.4,rotation:3,x:116.4,y:191.9},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:14,regY:10.6,rotation:2.8,x:124.7,y:197},0).wait(1).to({regX:6.4,regY:6.4,rotation:3,x:118,y:193.4},0).wait(1).to({x:119.8,y:194.5},0).wait(1).to({x:121.5,y:195.5},0).wait(1).to({x:123.2,y:196.6},0).wait(1).to({x:125,y:197.6},0).wait(1).to({x:126.7,y:198.7},0).wait(1).to({x:128.5,y:199.8},0).wait(1).to({x:130.2,y:200.8},0).wait(1).to({x:132,y:201.9},0).wait(1).to({x:133.7,y:202.9},0).wait(1).to({x:135.4,y:204},0).wait(1).to({x:137.2,y:205},0).wait(1).to({x:138.9,y:206.1},0).wait(1).to({x:140.7,y:207.1},0).wait(1).to({x:142.4,y:208.2},0).wait(1).to({x:144.2,y:209.3},0).wait(1).to({x:145.9,y:210.3},0).wait(1).to({x:147.6,y:211.4},0).wait(1).to({x:149.4,y:212.4},0).wait(1).to({x:151.1,y:213.5},0).wait(1).to({x:152.9,y:214.5},0).wait(1).to({x:154.6,y:215.6},0).wait(1).to({x:156.4,y:216.6},0).wait(1).to({x:158.1,y:217.7},0).wait(1).to({x:159.8,y:218.8},0).wait(1).to({x:161.6,y:219.8},0).wait(1).to({x:163.3,y:220.9},0).wait(1).to({x:165.1,y:221.9},0).wait(1).to({x:166.8,y:223},0).wait(1).to({x:168.6,y:224},0).wait(1).to({x:170.3,y:225.1},0).wait(1).to({x:172,y:226.2},0).wait(1).to({x:173.8,y:227.2},0).wait(1).to({x:175.5,y:228.3},0).wait(1).to({x:177.3,y:229.3},0).wait(1).to({x:179,y:230.4},0).wait(1).to({x:180.8,y:231.4},0).wait(1).to({x:182.5,y:232.5},0).wait(1).to({x:184.2,y:233.5},0).wait(1).to({x:186,y:234.6},0).wait(1).to({x:187.7,y:235.7},0).wait(1).to({x:189.5,y:236.7},0).wait(1).to({x:191.2,y:237.8},0).wait(1).to({x:193,y:238.8},0).wait(1).to({x:194.7,y:239.9},0).wait(1).to({x:196.4,y:240.9},0).wait(1).to({x:198.2,y:242},0).wait(1).to({x:199.9,y:243.1},0).wait(1).to({x:201.7,y:244.1},0).wait(1).to({x:203.4,y:245.2},0).wait(1).to({x:205.2,y:246.2},0).wait(1).to({x:206.9,y:247.3},0).wait(1).to({x:208.6,y:248.3},0).wait(1).to({x:210.4,y:249.4},0).wait(1).to({x:212.1,y:250.4},0).wait(1).to({x:213.9,y:251.5},0).wait(1).to({x:215.6,y:252.6},0).wait(1).to({x:217.4,y:253.6},0).wait(1).to({x:219.1,y:254.7},0).wait(1).to({x:220.8,y:255.7},0).wait(1).to({x:222.6,y:256.8},0).wait(1).to({x:224.3,y:257.8},0).wait(1).to({x:226.1,y:258.9},0).wait(1).to({x:227.8,y:260},0).wait(1).to({x:229.6,y:261},0).wait(1).to({x:231.3,y:262.1},0).wait(1).to({x:233,y:263.1},0).wait(1).to({x:234.8,y:264.2},0).wait(1).to({x:236.5,y:265.2},0).wait(1).to({x:238.3,y:266.3},0).wait(1).to({x:240,y:267.3},0).wait(1).to({x:241.8,y:268.4},0).wait(1).to({x:243.5,y:269.5},0).wait(1).to({x:245.2,y:270.5},0).wait(1).to({x:247,y:271.6},0).wait(1).to({x:248.7,y:272.6},0).wait(1).to({x:250.5,y:273.7},0).wait(1).to({x:252.2,y:274.7},0).wait(1).to({x:254,y:275.8},0).wait(1).to({x:255.7,y:276.9},0).wait(1).to({x:257.4,y:277.9},0).wait(1).to({x:259.2,y:279},0).wait(1).to({x:260.9,y:280},0).wait(1).to({x:262.7,y:281.1},0).wait(1).to({x:264.4,y:282.1},0).wait(1).to({x:266.1,y:283.2},0).wait(1).to({x:267.9,y:284.2},0).wait(1).to({x:269.6,y:285.3},0).wait(1).to({x:271.4,y:286.4},0).to({_off:true},1).wait(29));

	// Layer 31
	this.instance_76 = new lib.Symbol23();
	this.instance_76.parent = this;
	this.instance_76.setTransform(269.7,253.1,0.518,0.518,5.1,0,0,73.5,0);
	this.instance_76._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_76).wait(242).to({_off:false},0).wait(1).to({regX:36.3,regY:10.3,scaleX:0.5,scaleY:0.51,rotation:2.4,x:250.7,y:257.4},0).wait(1).to({scaleX:0.49,scaleY:0.5,rotation:-0.4,x:251.4,y:258.3},0).wait(1).to({scaleX:0.48,scaleY:0.48,rotation:-3.2,x:252.2,y:259},0).wait(1).to({scaleX:0.46,scaleY:0.47,rotation:-6,x:253,y:259.7},0).wait(1).to({scaleX:0.45,scaleY:0.46,rotation:-8.8,x:253.8,y:260.3},0).wait(1).to({scaleX:0.44,scaleY:0.45,rotation:-11.6,x:254.7,y:260.8},0).wait(1).to({scaleX:0.42,scaleY:0.44,rotation:-14.4,x:255.5,y:261.3},0).wait(1).to({scaleX:0.41,scaleY:0.42,rotation:-18.2,x:256.5,y:261.9},0).wait(1).to({scaleX:0.4,scaleY:0.4,rotation:-22.1,x:257.4,y:262.4},0).wait(1).to({scaleX:0.39,scaleY:0.38,rotation:-25.9,x:258.3,y:262.9},0).wait(1).to({scaleX:0.38,scaleY:0.36,rotation:-29.8,x:259.3,y:263.2},0).wait(1).to({scaleX:0.37,scaleY:0.34,rotation:-33.6,x:260.2,y:263.5},0).wait(1).to({scaleX:0.36,scaleY:0.32,rotation:-37.5,x:261.1,y:263.7},0).wait(1).to({rotation:-42.5,x:262,y:264.4},0).wait(1).to({rotation:-47.4,x:263,y:265},0).wait(1).to({rotation:-52.4,x:264.1,y:265.5},0).wait(1).to({rotation:-57.4,x:265.2,y:265.9},0).wait(1).to({rotation:-62.3,x:266.3,y:266.3},0).wait(1).to({rotation:-65.7,x:267.1,y:266.5},0).wait(1).to({rotation:-69.1,x:267.9,y:266.6},0).wait(1).to({rotation:-72.5,x:268.8,y:266.7},0).wait(1).to({rotation:-75.9,x:269.6},0).to({_off:true},1).wait(45));

	// line 4
	this.instance_77 = new lib.Symbol22();
	this.instance_77.parent = this;
	this.instance_77.setTransform(212,218.3,0.518,0.518,0,0,0,45.4,0.1);
	this.instance_77._off = true;

	this.instance_78 = new lib.Symbol24();
	this.instance_78.parent = this;
	this.instance_78.setTransform(197.2,296.5,0.518,0.518,-2.8,0,0,0.3,62.9);
	this.instance_78._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_77).wait(220).to({_off:false},0).wait(1).to({regX:20.9,regY:19.5,scaleX:0.51,scaleY:0.51,rotation:-4.2,x:200.4,y:229},0).wait(1).to({scaleX:0.49,scaleY:0.5,rotation:-8.4,x:201.4,y:229.6},0).wait(1).to({scaleX:0.48,scaleY:0.49,rotation:-12.6,x:202.6,y:230.1},0).wait(1).to({scaleX:0.47,scaleY:0.48,rotation:-16.8,x:203.8,y:230.5},0).wait(1).to({scaleX:0.45,scaleY:0.47,rotation:-21,x:204.9,y:230.8},0).wait(1).to({scaleX:0.44,scaleY:0.46,rotation:-25.2,x:206.1,y:230.9},0).wait(1).to({scaleX:0.45,scaleY:0.48,rotation:-28.8,x:206.7,y:231.7},0).wait(1).to({scaleX:0.47,scaleY:0.49,rotation:-32.4,x:207.4,y:232.5},0).wait(1).to({scaleX:0.49,scaleY:0.51,rotation:-36,x:208.1,y:233.2},0).wait(1).to({scaleX:0.5,scaleY:0.52,rotation:-39.6,x:209,y:233.9},0).wait(1).to({scaleX:0.52,scaleY:0.54,rotation:-43.2,x:209.9,y:234.5},0).wait(1).to({scaleX:0.53,scaleY:0.55,rotation:-46.8,x:210.8,y:235},0).wait(1).to({scaleX:0.54,scaleY:0.57,rotation:-49.3,x:211.6,y:235.5},0).wait(1).to({scaleX:0.56,scaleY:0.58,rotation:-51.8,x:212.4,y:235.9},0).wait(1).to({scaleX:0.57,scaleY:0.6,rotation:-54.2,x:213.2,y:236.3},0).wait(1).to({scaleX:0.58,scaleY:0.61,rotation:-56.7,x:214.1,y:236.5},0).wait(1).to({scaleX:0.59,scaleY:0.62,rotation:-59.2,x:215,y:236.8},0).wait(1).to({scaleX:0.6,scaleY:0.64,rotation:-61.6,x:215.9,y:237},0).wait(1).to({scaleX:0.61,scaleY:0.65,rotation:-64.1,x:216.8,y:237.2},0).wait(1).to({scaleX:0.62,scaleY:0.67,rotation:-66.6,x:217.7,y:237.3},0).wait(1).to({scaleX:0.63,scaleY:0.68,rotation:-69.1,x:218.8,y:237.4},0).to({_off:true},1).wait(68));
	this.timeline.addTween(cjs.Tween.get(this.instance_78).wait(242).to({_off:false},0).wait(1).to({regX:34.3,regY:31.1,rotation:-0.9,x:214.6,y:279.7},0).wait(1).to({rotation:1.2,x:215.1,y:280.3},0).wait(1).to({rotation:3.3,x:215.8,y:281},0).wait(1).to({rotation:5.4,x:216.3,y:281.7},0).wait(1).to({rotation:7.5,x:216.8,y:282.4},0).wait(1).to({rotation:9.6,x:217.3,y:283.1},0).wait(1).to({rotation:11.7,x:217.8,y:283.9},0).to({_off:true},1).wait(60));

	// line 6
	this.instance_79 = new lib.Symbol27();
	this.instance_79.parent = this;
	this.instance_79.setTransform(231.9,262.5,0.518,0.518,0,0,0,61.6,0);
	this.instance_79._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_79).wait(256).to({_off:false},0).wait(1).to({regX:30.9,regY:15.5,scaleX:0.51,scaleY:0.49,rotation:0.2,x:216.9,y:271.1},0).wait(1).to({scaleX:0.5,scaleY:0.45,rotation:0.5,x:218,y:271.8},0).wait(1).to({scaleX:0.5,scaleY:0.42,rotation:0.7,x:218.9,y:272.4},0).wait(1).to({scaleX:0.51,rotation:1.4,x:220.4,y:272.8},0).wait(1).to({scaleX:0.53,rotation:2,x:221.7,y:273.1},0).wait(1).to({scaleX:0.54,rotation:2.7,x:223.1,y:273.4},0).wait(1).to({scaleX:0.54,scaleY:0.41,rotation:3.3,x:225,y:274.1},0).wait(1).to({scaleX:0.53,scaleY:0.41,rotation:4,x:226.7,y:274.7},0).wait(1).to({scaleX:0.52,scaleY:0.4,rotation:4.6,x:228.6,y:275.4},0).wait(1).to({scaleX:0.51,scaleY:0.39,rotation:5.3,x:230.5,y:276.1},0).wait(1).to({rotation:6.6,x:232,y:276.7},0).wait(1).to({rotation:7.9,x:233.5,y:277.4},0).wait(1).to({rotation:9.1,x:235.1,y:277.9},0).wait(1).to({rotation:10.4,x:236.7,y:278.6},0).wait(1).to({rotation:11.7,x:238.3,y:279.2},0).wait(1).to({rotation:12.4,x:239.1,y:279.7},0).wait(1).to({rotation:13.1,x:240,y:280.2},0).wait(1).to({rotation:13.7,x:240.8,y:280.7},0).wait(1).to({rotation:14.4,x:241.7,y:281.3},0).wait(1).to({rotation:15.1,x:242.6,y:281.8},0).wait(1).to({x:243.3,y:282.4},0).wait(1).to({x:244,y:282.9},0).wait(1).to({x:244.7,y:283.4},0).wait(1).to({x:245.4,y:284},0).to({_off:true},1).wait(29));

	// line 6
	this.instance_80 = new lib.Symbol28();
	this.instance_80.parent = this;
	this.instance_80.setTransform(226.6,287.6,0.518,0.518,0,0,0,60.5,4);
	this.instance_80._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_80).wait(191).to({_off:false},0).wait(1).to({regX:28.1,regY:11,scaleX:0.5,scaleY:0.49,rotation:1.4,x:209.1,y:291.4},0).wait(1).to({scaleX:0.47,scaleY:0.46,rotation:2.8,x:208.5,y:291.6},0).wait(1).to({scaleX:0.45,scaleY:0.43,rotation:4.2,x:207.9,y:291.7},0).wait(1).to({scaleX:0.43,scaleY:0.41,rotation:5.6,x:207.3,y:292},0).wait(1).to({scaleX:0.41,scaleY:0.38,rotation:6.9,x:206.7,y:292.3},0).wait(1).to({scaleX:0.38,scaleY:0.35,rotation:8.3,x:206.2,y:292.6},0).wait(1).to({scaleX:0.36,scaleY:0.32,rotation:9.7,x:205.6,y:293},0).wait(1).to({scaleX:0.34,scaleY:0.29,rotation:11.1,x:205.2,y:293.4},0).wait(1).to({scaleX:0.32,scaleY:0.27,rotation:12.5,x:204.6,y:293.8},0).wait(1).to({scaleX:0.3,rotation:13.9,x:203.8,y:294.2},0).wait(1).to({scaleX:0.28,rotation:15.3,x:203,y:294.6},0).wait(1).to({scaleX:0.27,rotation:16.7,x:202.2,y:295},0).wait(1).to({scaleX:0.26,rotation:18.1,x:201.4,y:295.5},0).wait(1).to({scaleX:0.24,rotation:19.4,x:200.6,y:295.9},0).wait(1).to({scaleX:0.23,rotation:20.8,x:199.7,y:296.5},0).wait(1).to({scaleX:0.21,rotation:22.2,x:198.9,y:297},0).wait(1).to({scaleX:0.19,scaleY:0.25,rotation:27.7,x:198.3,y:296.6},0).wait(1).to({scaleX:0.18,scaleY:0.24,rotation:33.2,x:197.7,y:296.4},0).wait(1).to({scaleX:0.16,scaleY:0.22,rotation:38.6,x:197.1,y:296.2},0).wait(1).to({scaleX:0.14,scaleY:0.21,rotation:44.1,x:196.5},0).wait(1).to({scaleX:0.13,scaleY:0.19,rotation:49.6,x:196,y:296.3},0).wait(1).to({scaleX:0.11,scaleY:0.18,rotation:55.1,x:195.3,y:296.4},0).wait(1).to({scaleX:0.1,scaleY:0.16,rotation:60.5,x:194.6,y:296.7},0).wait(1).to({scaleX:0.11,rotation:57.3,x:194.2,y:296.5},0).wait(1).to({scaleX:0.12,rotation:54.1,x:193.8,y:296.3},0).wait(1).to({scaleX:0.13,rotation:50.9,x:193.3,y:296.2},0).wait(1).to({scaleX:0.15,rotation:47.7,x:192.8,y:296},0).wait(1).to({scaleX:0.16,rotation:44.4,x:192.3,y:295.9},0).wait(1).to({scaleX:0.17,rotation:41.2,x:191.7},0).wait(1).to({scaleX:0.18,rotation:38,x:191.2},0).wait(1).to({scaleX:0.2,rotation:34.8,x:190.7},0).wait(1).to({scaleX:0.21,rotation:31.5,x:190.1,y:296.1},0).wait(1).to({scaleX:0.22,rotation:28.3,x:189.5,y:296.2},0).wait(1).to({scaleX:0.24,rotation:25.1,x:188.9,y:296.3},0).wait(1).to({scaleX:0.25,rotation:21.9,x:188.4,y:296.6},0).wait(1).to({scaleX:0.26,rotation:18.7,x:187.9,y:296.9},0).wait(1).to({scaleX:0.26,scaleY:0.19,rotation:24.8,x:188,y:296.1},0).wait(1).to({scaleX:0.25,scaleY:0.21,rotation:30.9,x:188.2,y:295.5},0).wait(1).to({scaleX:0.25,scaleY:0.23,rotation:37,x:188.5,y:294.9},0).wait(1).to({scaleX:0.24,scaleY:0.26,rotation:43.1,x:188.9,y:294.3},0).wait(1).to({scaleX:0.24,scaleY:0.28,rotation:49.3,x:189.3,y:293.7},0).wait(1).to({scaleX:0.26,scaleY:0.31,rotation:51.8,x:188.8,y:293.1},0).wait(1).to({scaleX:0.28,scaleY:0.35,rotation:54.4,x:188.5,y:292.4},0).wait(1).to({scaleX:0.29,scaleY:0.38,rotation:56.9,x:188.2,y:291.8},0).wait(1).to({scaleX:0.31,scaleY:0.42,rotation:59.5,x:187.9,y:291},0).wait(1).to({scaleX:0.33,scaleY:0.45,rotation:62.1,x:187.6,y:290.3},0).wait(1).to({scaleX:0.33,scaleY:0.46,rotation:64.3,x:187.8,y:289.9},0).wait(1).to({scaleX:0.33,scaleY:0.46,rotation:66.5,x:188,y:289.5},0).wait(1).to({scaleX:0.34,scaleY:0.47,rotation:68.7,x:188.2,y:289.1},0).wait(1).to({scaleX:0.34,scaleY:0.47,rotation:70.9,x:188.4,y:288.8},0).wait(1).to({scaleX:0.34,scaleY:0.48,rotation:73.2,x:188.6,y:288.4},0).wait(1).to({scaleX:0.34,scaleY:0.48,rotation:75.4,x:188.9,y:288.1},0).wait(1).to({scaleX:0.35,scaleY:0.48,rotation:77.6,x:189.2,y:287.8},0).wait(1).to({scaleX:0.35,scaleY:0.49,rotation:80.8,x:189.6,y:287.4},0).wait(1).to({scaleX:0.35,scaleY:0.49,rotation:83.9,x:190.1,y:287},0).wait(1).to({scaleX:0.35,scaleY:0.5,rotation:87,x:190.6,y:286.7},0).wait(1).to({scaleX:0.36,scaleY:0.5,rotation:90.2,x:191.1,y:286.3},0).wait(1).to({scaleX:0.36,scaleY:0.51,rotation:93.3,x:191.6,y:286},0).wait(1).to({scaleX:0.36,scaleY:0.51,rotation:96.4,x:192.2,y:285.7},0).wait(1).to({scaleX:0.36,scaleY:0.51,rotation:101.2,x:193.1,y:285.5},0).wait(1).to({scaleX:0.37,scaleY:0.52,rotation:106,x:194,y:285.3},0).wait(1).to({scaleX:0.37,scaleY:0.52,rotation:110.7,x:195,y:285.2},0).wait(1).to({scaleX:0.37,scaleY:0.53,rotation:115.5,x:195.9},0).wait(1).to({scaleX:0.37,scaleY:0.53,rotation:120.2,x:196.9,y:285.3},0).wait(1).to({scaleX:0.38,scaleY:0.54,rotation:125,x:197.9,y:285.4},0).wait(1).to({scaleX:0.38,scaleY:0.54,rotation:128.4,x:198.6,y:285.6},0).wait(1).to({scaleX:0.38,scaleY:0.54,rotation:131.8,x:199.3,y:285.8},0).wait(1).to({scaleX:0.38,scaleY:0.55,rotation:135.2,x:200.1,y:286.1},0).wait(1).to({scaleX:0.39,scaleY:0.55,rotation:138.5,x:200.8,y:286.4},0).wait(1).to({scaleX:0.39,scaleY:0.56,rotation:141.9,x:201.5,y:286.7},0).wait(1).to({scaleX:0.39,scaleY:0.56,rotation:145.3,x:202.1,y:287.2},0).wait(1).to({scaleX:0.39,scaleY:0.56,rotation:148.5,x:202.7,y:287.5},0).wait(1).to({scaleX:0.4,scaleY:0.57,rotation:151.7,x:203.4,y:288},0).wait(1).to({scaleX:0.4,scaleY:0.57,rotation:154.9,x:203.9,y:288.5},0).wait(1).to({scaleX:0.4,scaleY:0.58,rotation:158.1,x:204.5,y:288.9},0).wait(1).to({scaleX:0.4,scaleY:0.58,rotation:161.3,x:205,y:289.5},0).wait(1).to({scaleX:0.41,scaleY:0.59,rotation:164.4,x:205.5,y:290.1},0).wait(1).to({scaleX:0.41,scaleY:0.59,rotation:167.6,x:205.9,y:290.7},0).wait(1).to({scaleX:0.41,scaleY:0.6,rotation:169.4,x:206.3,y:291},0).wait(1).to({scaleX:0.41,scaleY:0.6,rotation:171.2,x:206.5,y:291.3},0).wait(1).to({scaleX:0.42,scaleY:0.6,rotation:173,x:206.8,y:291.7},0).wait(1).to({scaleX:0.42,scaleY:0.61,rotation:174.8,x:207,y:292.1},0).wait(1).to({scaleX:0.42,scaleY:0.61,rotation:176.6,x:207.3,y:292.5},0).to({_off:true},1).wait(35));

	// line 7
	this.instance_81 = new lib.Symbol29();
	this.instance_81.parent = this;
	this.instance_81.setTransform(178.3,291.6,0.518,0.518,0,0,0,51.4,8.6);
	this.instance_81._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_81).wait(232).to({_off:false},0).wait(1).to({regX:25.3,regY:4,scaleX:0.48,scaleY:0.49,rotation:-1.6,x:165.7,y:288.6},0).wait(1).to({scaleX:0.44,scaleY:0.46,rotation:-3.3,x:166.7,y:288},0).wait(1).to({scaleX:0.4,scaleY:0.42,rotation:-4.9,x:167.7,y:287.4},0).wait(1).to({scaleX:0.36,scaleY:0.39,rotation:-3.7,x:168.8,y:286.2},0).wait(1).to({scaleX:0.32,scaleY:0.36,rotation:-2.6,x:169.8,y:285.1},0).wait(1).to({scaleX:0.25,scaleY:0.33,rotation:-1.4,x:171.9,y:283.8},0).wait(1).to({scaleX:0.19,scaleY:0.3,rotation:25,x:174.9,y:280.7},0).wait(1).to({scaleX:0.2,scaleY:0.35,rotation:26.9,x:175.1,y:278.9},0).wait(1).to({scaleX:0.21,scaleY:0.4,rotation:28.8,x:175.2,y:277.2},0).wait(1).to({scaleX:0.23,scaleY:0.45,rotation:30.7,x:175.4,y:275.5},0).wait(1).to({scaleX:0.24,scaleY:0.5,rotation:32.6,x:175.6,y:273.8},0).wait(1).to({scaleX:0.26,scaleY:0.55,rotation:34.5,x:176.8,y:273.1},0).wait(1).to({scaleX:0.27,scaleY:0.6,rotation:36.5,x:177.9,y:272.6},0).wait(1).to({scaleX:0.28,scaleY:0.65,rotation:38.4,x:179.1,y:272},0).wait(1).to({scaleX:0.3,scaleY:0.7,rotation:40.3,x:180.3,y:271.4},0).wait(1).to({scaleX:0.31,scaleY:0.75,rotation:41.2,x:181.8,y:270.9},0).wait(1).to({scaleX:0.33,scaleY:0.8,rotation:42.1,x:183.2,y:270.4},0).wait(1).to({scaleX:0.38,scaleY:0.65,rotation:43,x:183.1,y:270.1},0).wait(1).to({scaleX:0.43,scaleY:0.7,rotation:42.5,x:183.5,y:269.1},0).wait(1).to({scaleX:0.48,scaleY:0.75,rotation:42.1,x:183.8,y:268.2},0).to({_off:true},1).wait(57));

	// line 8
	this.instance_82 = new lib.Symbol30();
	this.instance_82.parent = this;
	this.instance_82.setTransform(270.1,252.1,0.518,0.518,0,0,0,0.2,116.3);
	this.instance_82._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_82).wait(232).to({_off:false},0).wait(1).to({regX:18,regY:58.1,rotation:-0.6,x:279,y:221.8},0).wait(1).to({rotation:-1.1,x:278.7,y:221.7},0).wait(1).to({rotation:-1.7,x:278.4,y:221.6},0).wait(1).to({rotation:-2.3,x:278.1},0).wait(1).to({rotation:-2.8,x:277.8,y:221.5},0).wait(1).to({rotation:-3.4,x:277.5,y:221.4},0).wait(1).to({rotation:-4,x:277.2,y:221.3},0).wait(1).to({rotation:-4.8,x:276.7,y:221.2},0).wait(1).to({rotation:-5.6,x:276.3},0).wait(1).to({rotation:-6.4,x:275.8,y:221.1},0).wait(1).to({rotation:-7.2,x:275.4,y:221},0).wait(1).to({rotation:-8,x:275},0).wait(1).to({rotation:-8.5,x:274.8,y:220.9},0).wait(1).to({rotation:-8.9,x:274.5,y:220.8},0).wait(1).to({rotation:-9.3,x:274.3},0).wait(1).to({rotation:-9.8,x:274},0).wait(1).to({rotation:-10.2,x:273.8},0).wait(1).to({rotation:-9.2,x:274.3},0).wait(1).to({rotation:-8.1,x:274.9,y:220.9},0).wait(1).to({rotation:-7.1,x:275.5,y:221},0).wait(1).to({rotation:-6,x:276.1,y:221.1},0).wait(1).to({rotation:-4.8,x:276.7,y:221.2},0).to({_off:true},1).wait(55));

	// line 5
	this.instance_83 = new lib.Symbol26();
	this.instance_83.parent = this;
	this.instance_83.setTransform(227.7,260.4,0.518,0.518,0,0,0,21.3,14.6);
	this.instance_83._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_83).wait(248).to({_off:false},0).wait(1).to({regX:21.5,regY:14.5,x:229,y:260.9},0).wait(1).to({x:230.2,y:261.6},0).wait(1).to({x:231.4,y:262.2},0).wait(1).to({x:232.6,y:262.9},0).wait(1).to({x:233.7,y:263.5},0).wait(1).to({x:235.6,y:264.6},0).wait(1).to({x:237.4,y:265.6},0).wait(1).to({x:239.3,y:266.6},0).wait(1).to({x:241.1,y:267.6},0).wait(1).to({x:243,y:268.6},0).wait(1).to({x:244.3,y:269.3},0).wait(1).to({x:245.6,y:270.1},0).wait(1).to({x:246.8,y:270.8},0).wait(1).to({x:248.1,y:271.5},0).wait(1).to({x:249.4,y:272.2},0).wait(1).to({x:253.2,y:274.8},0).wait(1).to({x:257,y:277.4},0).wait(3).to({_off:true},1).wait(41));

	// con-bgn
	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#DF5F57").s().p("AAPAZQAAgIgGgGQgGgGgHAAIgVAAIgEAAQgEgCgBgDQgCgDACgEQAGgSASgEIAKgCQAOAAALALQALALAAAOQAAAOgJALQgCACgDAAQgHAAAAgHg");
	this.shape_208.setTransform(258.8,131.9,1.045,1.045);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#DF5F57").s().p("AgUBKIgDgIIgRAAQgHAAgFgFQgFgFAAgHIAAgWIgEgBQgIgDAAgJIABgEIALgYQABgQAHgOQAIgOANgJQAQgLASAAQAZABATARQASARACAZQABAYgPATIgBAEIALAhQACAHgHABQgGACgCgGIgLgkQgBgDABgEIACgFQAOgQgCgTQgBgUgOgNQgPgOgUAAQgNAAgNAIQgXAPAAAcIgBADIgLAXIAHADQAFABAAAFIAAAbQAAAAAAABQAAABABAAQAAABABAAQAAAAABAAIAWAAQAGAAABAFIAEAOQACAGgHACIgCAAQgEAAgCgFg");
	this.shape_209.setTransform(258.1,134,1.045,1.045);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f().s("#DF5F57").ss(0.6).p("Ah1AAQAAgwAigjQAjgjAwAAQAxAAAjAjQAjAjAAAwQAAAxgjAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_210.setTransform(258.2,134,1.045,1.045);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#FFFFFF").s().p("AhTBUQgjgjABgxQgBgwAjgjQAjgjAwABQAxgBAjAjQAiAjABAwQgBAxgiAjQgjAigxABQgwgBgjgig");
	this.shape_211.setTransform(258.2,134,1.045,1.045);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#DF5F57").s().p("AgtBRQgGgBgFgEQgEgEAAgHIAAhLQAAgHAEgFQAFgEAGAAIAIAAIAAgPQAAgQALgMQALgLAPABQAQgBALALQALAMAAAQIAAAPIAIAAQAGAAAFAEQAEAFAAAHIAABLQAAAHgEAEQgFAEgGABgAgKAQQgEAFAAAGQAAAGAEAEQAFAFAFAAQAGAAAFgFQAEgEAAgGQAAgGgEgFQgFgEgGgBQgFABgFAEgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgKgHgHQgHgHgKAAQgJAAgHAHg");
	this.shape_212.setTransform(142,133.3,1.045,1.045);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f().s("#DF5F57").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_213.setTransform(142,133.9,1.045,1.045);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_214.setTransform(142,133.9,1.045,1.045);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#FFFFFF").s().p("AgWAXQgLgJABgOQgBgNALgKQAJgJANAAQAOAAAJAJQALAKgBANQABANgLAKQgJAKgOAAQgNAAgJgKgAgGgGQgDADAAADQAAAEADADQADACADAAQAEAAADgCQADgDAAgEQAAgDgDgDQgDgDgEAAQgDAAgDADg");
	this.shape_215.setTransform(266.3,54.5,1.045,1.045);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#FFFFFF").s().p("AgWAXQgKgJAAgOQAAgNAKgKQAJgJANAAQAOAAAKAJQAJAKAAANQAAAOgJAJQgKAKgOAAQgNAAgJgKgAgGgGQgDADAAADQAAAEADADQADADADAAQAEAAADgDQADgDAAgEQAAgDgDgDQgDgDgEAAQgDAAgDADg");
	this.shape_216.setTransform(257.9,45.8,1.045,1.045);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#FFFFFF").s().p("AhnBBQgKgJAAgOQAAgOAKgKQAKgJANAAQAGAAAGACIAnglQgEgIAAgHQABgOAJgJQAKgKANAAQAKAAAJAGQAIAGAEAKIATAAQADgKAJgGQAIgGAKAAQAOAAAKAKQAKAJAAAOQAAAOgKAKQgKAKgOAAQgKAAgIgGQgJgGgDgKIgTAAQgDAKgJAGQgIAGgLAAQgGAAgGgDIgmAlQADAGABAJQAAAOgKAJQgKAKgOAAQgNAAgKgKgAhXAjQgDADABAEQgBAEADADQAEADADAAQAEAAAEgDQACgDAAgEQAAgEgCgDQgEgDgEAAQgDAAgEADgABJgvQgCADAAAEQAAAEACADQADADAEAAQAFAAADgDQACgDAAgEQAAgEgCgDQgDgDgFAAQgEAAgDADgAgGgvQgDADAAAEQAAAEADADQADADADAAQAEAAADgDQADgDAAgEQAAgEgDgDQgDgDgEAAQgDAAgDADg");
	this.shape_217.setTransform(257.9,41.4,1.045,1.045);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#FFFFFF").s().p("AgWAXQgKgKAAgNQAAgMAKgLQAJgKANABQAOgBAKAKQAJAKAAANQAAAOgJAJQgKAKgOAAQgNAAgJgKgAgGgGQgDADAAADQAAAEADADQADAEADAAQAEAAADgEQADgDAAgDQAAgEgDgCQgDgDgEAAQgDAAgDACg");
	this.shape_218.setTransform(249.5,37.1,1.045,1.045);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#FFFFFF").s().p("AgSBFQgJgGgDgKIgSAAQgFAKgIAGQgIAGgLAAQgNAAgKgKQgKgJAAgOQAAgOAKgKQAKgJANAAQALAAAIAGQAIAGAFAJIASAAQADgJAJgGQAJgGAJAAQALAAAIAGIAkgjQgIgIAAgNQAAgOAKgJQAKgKANAAQAOAAAKAKQAKAJAAAOQAAAOgJAKQgKAKgOgBIgFAAIgrArIAAAHQAAANgJAKQgKAKgOAAQgJAAgJgGgAgGAjQgDADAAAEQAAAEADADQADADADAAQAEAAADgDQADgDAAgEQAAgEgDgDQgDgDgEAAQgDAAgDADgAhXAjQgDADABAEQgBAEADADQAEADADAAQAEAAAEgDQACgDAAgEQAAgEgCgDQgEgDgEAAQgDAAgEADgABJgwQgCADAAAEQAAAEACADQADADAEAAQAFAAADgDQACgDAAgEQAAgEgCgDQgDgDgFAAQgEAAgDADg");
	this.shape_219.setTransform(257.9,50.2,1.045,1.045);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#FFFFFF").s().p("ABRBiQgGAAABgFIAAi5QAAAAAAgBQAAAAAAgBQAAAAABgBQAAAAABAAQAAgBAAAAQABAAAAgBQABAAAAAAQABAAAAAAIBNAAQAGAAAAAFIAAC5QAAAFgGAAgABvA1QgEAEAAAFQAAAFAEAEQADADAFABQAGgBADgDQAEgEgBgFQAAgFgDgEQgEgDgFgBQgFABgDADgABVgFIBFAAIAAgQIhFAAgABVgiIBFAAIAAgQIhFAAgABVg/IBFAAIAAgQIhFAAgAhmBiQgIAAAAgHQAAgHAIAAIAbAAIAAgZIhTAAQgFAAAAgEIAAiUQAAgEAFAAIDKAAQAFAAAAAEIAACUQAAAEgFAAIhTAAIAAAZIAcAAQAHAAAAAHQAAAHgHAAgAiaAyIDBAAIAAiKIjBAAg");
	this.shape_220.setTransform(256.8,101.5,1.045,1.045);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#FFFFFF").s().p("AgRCHQgHgGgCgKIhuAAQgEgBAAgEQAAgFAEABIBuAAQABgJAHgHQAGgFAIgCIAAgTIhxAAQgFABAAgFIAAg3QAAgEAFgBIBxAAIAAgIIhxAAQgFAAAAgEIAAg2QAAgFAFAAIBxAAIAAgKIhxAAQgFAAAAgEIAAg3QAAgEAFAAIDrAAQAFAAAAAEIAAA3QAAAEgFAAIhyAAIAAAKIByAAQAFAAAAAFIAAA2QAAAEgFAAIhyAAIAAAIIByAAQAFABAAAEIAAA3QAAAFgFgBIhyAAIAAATQAJACAGAFQAGAHACAJIBtAAQAFgBAAAFQAAAEgFABIhtAAQgCAJgHAHQgIAGgKAAQgJAAgIgGgAgMBlQgFAGAAAHQAAAHAFAGQAFAFAHAAQAHAAAGgFQAFgGAAgHQAAgHgFgGQgGgFgHgBQgHABgFAFgAhxA7IDjAAIAAguIjjAAgAhxgNIDjAAIAAgtIjjAAgAhxhWIDjAAIAAgtIjjAAgAgGB4QgCgCAAgEQAAgDACgDQADgDADAAQAEAAACADQADADAAADQAAAEgDACQgCADgEAAQgDAAgDgDgAgfApIAAgJIAjAAIAAAJgAhDApIAAgJIASAAIAAAJgAhfApIAAgJIATAAIAAAJgAgfgfIAAgJIAjAAIAAAJgAhDgfIAAgJIASAAIAAAJgAhfgfIAAgJIATAAIAAAJgAgfhoIAAgIIAjAAIAAAIgAhDhoIAAgIIASAAIAAAIgAhfhoIAAgIIATAAIAAAIg");
	this.shape_221.setTransform(197.9,101.5,1.045,1.045);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#FFFFFF").s().p("AhWCLQgRgGgMgKQgMgLAAgNIAAjFQAAgNAMgLQAMgJARgIQAjgNAzAAQA0AAAkANQASAIAKAJQAMALAAANIAADFQAAANgMALQgKAJgSAHQgmAPgyAAQgxAAglgPgAhuBjQAAAHAHAFQAHAGAQAGQAiANAuABQAvgBAigNQAQgGAHgGQAHgFAAgHIAAgoQgMAIgOAFQgkANgxAAQgwAAgkgNQgOgFgMgIgAhuAgQABAGAIAGQAJAHAOAFQAgAMAuAAQAvAAAggMQAOgEAKgIQAHgGABgGIAAgkQgJAGgRAHQglANgwAAQgvAAglgNQgRgHgJgGgAhugfQABAGAIAGQAGAGARAHQAiALAsgBQAtABAigLQAQgHAIgGQAHgHABgFIAAgpQgKAHgQAGQgjANgyAAQgwAAgkgNQgQgGgKgHgAhQh6QgQAFgHAHQgGAGgBAGQABAGAIAFQAHAGAQAGQAhAMAtAAQAuAAAhgMQAQgGAHgGQAIgFABgGQAAgGgHgGQgHgHgQgFQgigOgvAAQguAAgiAOgAhUBiQAAgDACgDQADgCADAAQAEAAACACQADADAAADQAAAJgJgBQgIABAAgJgAhUAiQAAgDACgDQADgDADAAQAEAAACADQADADAAADQAAAJgJgBQgIABAAgJgAhSgbQgCgCAAgEQAAgDACgDQADgDADABQAEgBACADQADADAAADQAAAEgDACQgCACgEABQgDgBgDgCg");
	this.shape_222.setTransform(142.2,101.5,1.045,1.045);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAHgGAAQgFAAAAgHQAAgFAFAAQAGAAAAAFg");
	this.shape_223.setTransform(190.3,53.5,1.045,1.045);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#FFFFFF").s().p("AgFAAQAAgGAFAAQAGAAAAAGQAAAGgGABQgFgBAAgGg");
	this.shape_224.setTransform(190.3,53.5,1.045,1.045);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAGgGAAQgFAAAAgGQAAgFAFAAQAGAAAAAFg");
	this.shape_225.setTransform(190.3,49.1,1.045,1.045);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#FFFFFF").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_226.setTransform(190.3,49.1,1.045,1.045);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAGgGAAQgFAAAAgGQAAgGAFAAQAGAAAAAGg");
	this.shape_227.setTransform(190.3,44.7,1.045,1.045);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#FFFFFF").s().p("AgFAAQAAgGAFABQAGgBAAAGQAAAGgGAAQgFAAAAgGg");
	this.shape_228.setTransform(190.3,44.7,1.045,1.045);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAGgGAAQgFAAAAgGQAAgFAFAAQAGAAAAAFg");
	this.shape_229.setTransform(190.3,40.4,1.045,1.045);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#FFFFFF").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_230.setTransform(190.3,40.4,1.045,1.045);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f().s("#FFFFFF").ss(1.4).p("AAGAAQAAAGgGAAQgFAAAAgGQAAgFAFAAQAGAAAAAFg");
	this.shape_231.setTransform(190.3,36,1.045,1.045);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#FFFFFF").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_232.setTransform(190.3,36,1.045,1.045);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_233.setTransform(201.8,53.5,1.045,1.045);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_234.setTransform(201.8,49.1,1.045,1.045);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_235.setTransform(201.8,44.7,1.045,1.045);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_236.setTransform(201.8,40.4,1.045,1.045);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f().s("#FFFFFF").ss(1.4,1,1).p("AhIAAICRAA");
	this.shape_237.setTransform(201.8,36,1.045,1.045);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#FFFFFF").s().p("AgTA1IAYhpIAPAAIgZBpg");
	this.shape_238.setTransform(142.2,47.4,1.045,1.045);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#FFFFFF").s().p("AgYAVIAigVIgigUIAAgWIAxAhIAAASIgxAig");
	this.shape_239.setTransform(148.1,47.4,1.045,1.045);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#FFFFFF").s().p("AgYAJIAAgSIAxghIAAAWIgiAUIAiAVIAAAWg");
	this.shape_240.setTransform(136.3,47.4,1.045,1.045);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#FFFFFF").s().p("AhhB4QgIAAgHgHQgGgHAAgJIAAjBQAAgKAGgGQAHgGAIgBIDCAAQAJABAHAGQAHAGgBAKIAADBQABAJgHAHQgHAHgJAAgAheBaIC9AAIAAiLIi9AAgABGhJIAWAAIAAgSIgWAAgAhchJIBaAAIAAgSIhaAAg");
	this.shape_241.setTransform(142.3,45.8,1.045,1.045);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#DF5F57").s().p("Aj6D7IAAn1IH1AAIAAH1g");
	this.shape_242.setTransform(142.2,44.7,1.045,1.045);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#DF5F57").s().p("Aj6D7IAAn1IH1AAIAAH1g");
	this.shape_243.setTransform(199.5,44.7,1.045,1.045);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#DF5F57").s().p("Aj6D7IAAn1IH1AAIAAH1g");
	this.shape_244.setTransform(256.8,44.7,1.045,1.045);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#DF5F57").s().p("Aj6D8IAAn2IH1AAIAAH2g");
	this.shape_245.setTransform(142.2,101.5,1.045,1.045);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#DF5F57").s().p("Aj6D8IAAn2IH1AAIAAH2g");
	this.shape_246.setTransform(199.5,101.5,1.045,1.045);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#DF5F57").s().p("Aj6D8IAAn2IH1AAIAAH2g");
	this.shape_247.setTransform(256.8,101.5,1.045,1.045);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f().s("#4756A0").p("ABAAAQAAAagTATQgTATgaAAQgaAAgSgTQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAag");
	this.shape_248.setTransform(187.4,223.3,1.045,1.045);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#FFFFFF").s().p("AgsAtQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAaQAAAagTATQgTATgaAAQgaAAgSgTg");
	this.shape_249.setTransform(187.4,223.3,1.045,1.045);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f().s("#4756A0").p("ABAAAQAAAagTATQgTATgaAAQgaAAgSgTQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAag");
	this.shape_250.setTransform(212.3,217.5,1.045,1.045);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#FFFFFF").s().p("AgsAtQgTgTAAgaQAAgZATgTQATgTAZAAQAaAAATATQATASAAAaQAAAagTATQgTATgaAAQgaAAgSgTg");
	this.shape_251.setTransform(212.3,217.5,1.045,1.045);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f().s("#4756A0").p("ABAAAQAAAagTATQgSATgbAAQgZAAgTgTQgTgTAAgaQAAgaATgSQATgTAZAAQAbAAASATQATATAAAZg");
	this.shape_252.setTransform(247.1,185.6,1.045,1.045);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#FFFFFF").s().p("AgsAtQgTgTAAgaQAAgaATgSQATgTAZAAQAbAAASATQATATAAAZQAAAagTATQgSATgbAAQgZAAgTgTg");
	this.shape_253.setTransform(247.1,185.6,1.045,1.045);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f().s("#4756A0").ss(2).p("AB3gbIjtA3");
	this.shape_254.setTransform(199.8,220.4,1.045,1.045);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f().s("#55A3D8").ss(2).p("AhoBxIDRjh");
	this.shape_255.setTransform(230.1,202,1.045,1.045);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_256.setTransform(153.8,237.1,1.045,1.045);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_257.setTransform(158.3,239.8,1.045,1.045);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_258.setTransform(162.8,242.6,1.045,1.045);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_259.setTransform(167.3,245.3,1.045,1.045);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_260.setTransform(171.7,248,1.045,1.045);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_261.setTransform(176.2,250.8,1.045,1.045);

	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_262.setTransform(180.7,253.5,1.045,1.045);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_263.setTransform(185.2,256.2,1.045,1.045);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_264.setTransform(189.6,259,1.045,1.045);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_265.setTransform(194.1,261.7,1.045,1.045);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_266.setTransform(198.6,264.4,1.045,1.045);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_267.setTransform(203.1,267.1,1.045,1.045);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_268.setTransform(207.6,269.9,1.045,1.045);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_269.setTransform(212,272.6,1.045,1.045);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_270.setTransform(216.5,275.3,1.045,1.045);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_271.setTransform(221,278.1,1.045,1.045);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_272.setTransform(225.5,280.8,1.045,1.045);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_273.setTransform(230,283.5,1.045,1.045);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_274.setTransform(234.4,286.3,1.045,1.045);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_275.setTransform(238.9,289,1.045,1.045);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_276.setTransform(243.4,291.7,1.045,1.045);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f().s("#C3DCF2").ss(0.5).p("AnBEUIODon");
	this.shape_277.setTransform(247.9,294.5,1.045,1.045);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_278.setTransform(247.9,237.1,1.045,1.045);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_279.setTransform(243.4,239.8,1.045,1.045);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_280.setTransform(238.9,242.6,1.045,1.045);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_281.setTransform(234.4,245.3,1.045,1.045);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_282.setTransform(230,248,1.045,1.045);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_283.setTransform(225.5,250.8,1.045,1.045);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_284.setTransform(221,253.5,1.045,1.045);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_285.setTransform(216.5,256.2,1.045,1.045);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_286.setTransform(212,259,1.045,1.045);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_287.setTransform(207.6,261.7,1.045,1.045);

	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_288.setTransform(203.1,264.4,1.045,1.045);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_289.setTransform(198.6,267.1,1.045,1.045);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_290.setTransform(194.1,269.9,1.045,1.045);

	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_291.setTransform(189.6,272.6,1.045,1.045);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_292.setTransform(185.2,275.3,1.045,1.045);

	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_293.setTransform(180.7,278.1,1.045,1.045);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_294.setTransform(176.2,280.8,1.045,1.045);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_295.setTransform(171.7,283.5,1.045,1.045);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_296.setTransform(167.3,286.3,1.045,1.045);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_297.setTransform(162.8,289,1.045,1.045);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_298.setTransform(158.3,291.7,1.045,1.045);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f().s("#C3DCF2").ss(0.5).p("AHCEUIuDon");
	this.shape_299.setTransform(153.8,294.5,1.045,1.045);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#FFFFFF").s().p("AuDAAIODonIOEInIuEIog");
	this.shape_300.setTransform(200.5,266.1,1.045,1.045);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.lf(["#FFFFFF","#F0F8FD"],[0,1],0,-67.3,0,67.4).s().p("AuDKhIAA1BIcHAAIAAVBg");
	this.shape_301.setTransform(200.8,195.8,1.045,1.045);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_301},{t:this.shape_300},{t:this.shape_299},{t:this.shape_298},{t:this.shape_297},{t:this.shape_296},{t:this.shape_295},{t:this.shape_294},{t:this.shape_293},{t:this.shape_292},{t:this.shape_291},{t:this.shape_290},{t:this.shape_289},{t:this.shape_288},{t:this.shape_287},{t:this.shape_286},{t:this.shape_285},{t:this.shape_284},{t:this.shape_283},{t:this.shape_282},{t:this.shape_281},{t:this.shape_280},{t:this.shape_279},{t:this.shape_278},{t:this.shape_277},{t:this.shape_276},{t:this.shape_275},{t:this.shape_274},{t:this.shape_273},{t:this.shape_272},{t:this.shape_271},{t:this.shape_270},{t:this.shape_269},{t:this.shape_268},{t:this.shape_267},{t:this.shape_266},{t:this.shape_265},{t:this.shape_264},{t:this.shape_263},{t:this.shape_262},{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208}]},151).to({state:[{t:this.shape_301},{t:this.shape_300},{t:this.shape_299},{t:this.shape_298},{t:this.shape_297},{t:this.shape_296},{t:this.shape_295},{t:this.shape_294},{t:this.shape_293},{t:this.shape_292},{t:this.shape_291},{t:this.shape_290},{t:this.shape_289},{t:this.shape_288},{t:this.shape_287},{t:this.shape_286},{t:this.shape_285},{t:this.shape_284},{t:this.shape_283},{t:this.shape_282},{t:this.shape_281},{t:this.shape_280},{t:this.shape_279},{t:this.shape_278},{t:this.shape_277},{t:this.shape_276},{t:this.shape_275},{t:this.shape_274},{t:this.shape_273},{t:this.shape_272},{t:this.shape_271},{t:this.shape_270},{t:this.shape_269},{t:this.shape_268},{t:this.shape_267},{t:this.shape_266},{t:this.shape_265},{t:this.shape_264},{t:this.shape_263},{t:this.shape_262},{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208}]},40).to({state:[]},90).wait(29));

	// drone1
	this.instance_84 = new lib.vball("synched",0);
	this.instance_84.parent = this;
	this.instance_84.setTransform(141.8,337.6,1.03,1.03,0,0,0,7.2,7.2);
	this.instance_84._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_84).wait(151).to({_off:false},0).wait(1).to({regX:6.4,regY:6.3,x:140.9,y:336.7},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).to({_off:true},1).wait(119));

	// phy-l-and-b
	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f("#66AC5A").s().p("AARAeQgCgCAAgDQAAgIgGgGQgFgGgIAAIgVAAIgDAAQgJgEADgIQAGgRATgFQAEgCAFAAQAPAAAKALQALALAAAOQAAAOgJALQgCACgDAAIgBAAQgBAAAAAAQgBAAAAgBQgBAAAAAAQgBAAAAgBg");
	this.shape_302.setTransform(263,644.2,1.155,1.155);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#66AC5A").s().p("AgUBKIgDgJIgRAAQgHAAgFgFQgFgEAAgHIAAgWIgEgCQgIgCAAgJIABgFIALgYQAAghAcgTQARgLASAAIAAAAQAZAAATARQASASACAZQABAXgPATQAAABAAAAQgBABAAAAQAAABAAABQAAAAAAABIAKAgQACAHgGACQgHACgCgHIgKgkQgCgDABgDQABgDACgCQANgPgBgUQgBgUgPgOQgOgNgUAAIAAAAQgNgBgNAIQgYAQABAbIgBADIgLAYIAHACQAFACAAAFIAAAbQAAABAAAAQAAABABAAQAAABABAAQABAAAAAAIAWAAQAFAAACAFIAEANQACAGgHACIgCABQgFAAgBgFg");
	this.shape_303.setTransform(262.2,646.6,1.155,1.155);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f().s("#66AC5A").ss(0.6).p("Ah1AAQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgiQgigjAAgxg");
	this.shape_304.setTransform(262.3,646.6,1.155,1.155);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f("#FFFFFF").s().p("AhTBUQgigjAAgxQAAgwAigjQAjgiAwAAQAxAAAjAiQAiAjAAAwQAAAxgiAjQgjAigxAAQgwAAgjgig");
	this.shape_305.setTransform(262.3,646.6,1.155,1.155);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#66AC5A").s().p("AgtBRQgHgBgEgEQgEgFAAgGIAAhLQAAgHAEgEQAEgEAHgBIAIAAIAAgPQAAgQALgLQALgMAPAAQAQAAALAMQALAMAAAPIAAAPIAIAAQAGABAFAEQAEAEAAAHIAABLQAAAGgEAFQgFAEgGABgAgKAQQgFAFAAAGQAAAGAFAEQAEAFAGAAQAGAAAFgFQAEgEAAgGQAAgGgEgFQgFgFgGAAQgGAAgEAFgAgQg6QgHAHAAAKIAAAPIAvAAIAAgPQAAgJgHgIQgHgHgKAAQgJAAgHAHg");
	this.shape_306.setTransform(133.9,645.8,1.155,1.155);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f().s("#66AC5A").ss(0.6).p("Ah2AAQAAgwAjgjQAjgiAwAAQAxAAAjAiQAjAjAAAwQAAAxgjAjQgjAigxAAQgwAAgjgiQgjgjAAgxg");
	this.shape_307.setTransform(133.9,646.5,1.155,1.155);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f("#FFFFFF").s().p("AhTBUQgjgjAAgxQAAgwAjgjQAjgiAwgBQAxABAjAiQAjAjAAAwQAAAxgjAjQgjAjgxgBQgwABgjgjg");
	this.shape_308.setTransform(133.9,646.5,1.155,1.155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_308},{t:this.shape_307},{t:this.shape_306},{t:this.shape_305},{t:this.shape_304},{t:this.shape_303},{t:this.shape_302}]},151).to({state:[{t:this.shape_308},{t:this.shape_307},{t:this.shape_306},{t:this.shape_305},{t:this.shape_304},{t:this.shape_303},{t:this.shape_302}]},40).to({state:[]},90).wait(29));

	// v-wall
	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.lf(["#FFFFFF","#FEFBE4"],[0,1],57,-66.2,57,68.4).s().p("AlJqUIKQgKIAFNjIqXHag");
	this.shape_309.setTransform(140,363.5,1.118,0.761);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.lf(["#FFFFFF","#FEFBE4"],[0,1],57,-66.2,57,68.4).s().p("AlJqUIKQgKIAFNjIqXHag");
	this.shape_310.setTransform(114.4,383.4,1.118,0.977);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_310},{t:this.shape_309}]},151).to({state:[{t:this.shape_310},{t:this.shape_309}]},40).to({state:[]},90).wait(29));

	// car1
	this.instance_85 = new lib.csmallbus("synched",0);
	this.instance_85.parent = this;
	this.instance_85.setTransform(143.8,387,1.034,1.034,0,0,0,9.3,9.2);
	this.instance_85._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_85).wait(151).to({_off:false},0).wait(1).to({regX:6.8,regY:7.4,x:141.2,y:385.1},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:9.3,regY:9.2,x:143.8,y:387},0).wait(1).to({regX:6.8,regY:7.4,x:142.8,y:386.2},0).wait(1).to({x:144.4,y:387.2},0).wait(1).to({x:145.9,y:388.2},0).wait(1).to({x:147.5,y:389.2},0).wait(1).to({x:149.1,y:390.2},0).wait(1).to({x:150.7,y:391.2},0).wait(1).to({x:152.3,y:392.2},0).wait(1).to({x:153.8,y:393.2},0).wait(1).to({x:155.4,y:394.2},0).wait(1).to({x:157,y:395.2},0).wait(1).to({x:158.6,y:396.2},0).wait(1).to({x:160.2,y:397.2},0).wait(1).to({x:161.7,y:398.2},0).wait(1).to({x:163.3,y:399.2},0).wait(1).to({x:164.9,y:400.2},0).wait(1).to({x:166.5,y:401.2},0).wait(1).to({x:168,y:402.2},0).wait(1).to({x:169.6,y:403.2},0).wait(1).to({x:171.2,y:404.2},0).wait(1).to({x:172.8,y:405.3},0).wait(1).to({x:174.4,y:406.3},0).wait(1).to({x:175.9,y:407.3},0).wait(1).to({x:177.5,y:408.3},0).wait(1).to({x:179.1,y:409.3},0).wait(1).to({x:180.7,y:410.3},0).wait(1).to({x:182.3,y:411.3},0).wait(1).to({x:183.8,y:412.3},0).wait(1).to({x:185.4,y:413.3},0).wait(1).to({x:187,y:414.3},0).wait(1).to({x:188.6,y:415.3},0).wait(1).to({x:190.2,y:416.3},0).wait(1).to({x:191.7,y:417.3},0).wait(1).to({x:193.3,y:418.3},0).wait(1).to({x:194.9,y:419.3},0).wait(1).to({x:196.5,y:420.3},0).wait(1).to({x:198.1,y:421.3},0).wait(1).to({x:199.6,y:422.3},0).wait(1).to({x:201.2,y:423.3},0).wait(1).to({x:202.8,y:424.3},0).wait(1).to({x:204.4,y:425.4},0).wait(1).to({x:205.9,y:426.4},0).wait(1).to({x:207.5,y:427.4},0).wait(1).to({x:209.1,y:428.4},0).wait(1).to({x:210.7,y:429.4},0).wait(1).to({x:212.3,y:430.4},0).wait(1).to({x:213.8,y:431.4},0).wait(1).to({x:215.4,y:432.4},0).wait(1).to({x:217,y:433.4},0).wait(1).to({x:218.6,y:434.4},0).wait(1).to({x:220.2,y:435.4},0).wait(1).to({x:221.7,y:436.4},0).wait(1).to({x:223.3,y:437.4},0).wait(1).to({x:224.9,y:438.4},0).wait(1).to({x:226.5,y:439.4},0).wait(1).to({x:228.1,y:440.4},0).wait(1).to({x:229.6,y:441.4},0).wait(1).to({x:231.2,y:442.4},0).wait(1).to({x:232.8,y:443.4},0).wait(1).to({x:234.4,y:444.4},0).wait(1).to({x:236,y:445.5},0).wait(1).to({x:237.5,y:446.5},0).wait(1).to({x:239.1,y:447.5},0).wait(1).to({x:240.7,y:448.5},0).wait(1).to({x:242.3,y:449.5},0).wait(1).to({x:243.8,y:450.5},0).wait(1).to({x:245.4,y:451.5},0).wait(1).to({x:247,y:452.5},0).wait(1).to({x:248.6,y:453.5},0).wait(1).to({x:250.2,y:454.5},0).wait(1).to({x:251.7,y:455.5},0).wait(1).to({x:253.3,y:456.5},0).wait(1).to({x:254.9,y:457.5},0).wait(1).to({x:256.5,y:458.5},0).wait(1).to({x:258.1,y:459.5},0).wait(1).to({x:259.6,y:460.5},0).wait(1).to({x:261.2,y:461.5},0).wait(1).to({x:262.8,y:462.5},0).wait(1).to({x:264.4,y:463.5},0).wait(1).to({x:266,y:464.5},0).wait(1).to({x:267.5,y:465.6},0).wait(1).to({x:269.1,y:466.6},0).wait(1).to({x:270.7,y:467.6},0).wait(1).to({x:272.3,y:468.6},0).wait(1).to({x:273.9,y:469.6},0).wait(1).to({x:275.4,y:470.6},0).wait(1).to({x:277,y:471.6},0).wait(1).to({x:278.6,y:472.6},0).wait(1).to({x:280.2,y:473.6},0).wait(1).to({x:281.7,y:474.6},0).to({_off:true},1).wait(29));

	// phy mask 2
	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f().s("#000000").ss(6,1,1).p("AmqEDINVoF");
	this.shape_311.setTransform(249.1,648.9);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f("#FFFFFF").s().p("AqDF1IT6r/IANMVg");
	this.shape_312.setTransform(259.8,647.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_312},{t:this.shape_311,p:{y:648.9}}]},151).to({state:[{t:this.shape_312},{t:this.shape_311,p:{y:649.2}}]},40).to({state:[]},90).wait(29));

	// car1 phy
	this.instance_86 = new lib.car2("synched",0);
	this.instance_86.parent = this;
	this.instance_86.setTransform(147.3,565,1.008,1.008,0,0,0,10,8.4);
	this.instance_86._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_86).wait(151).to({_off:false},0).wait(1).to({regX:7.1,regY:5.7,x:144.3,y:562.3},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:10,regY:8.2,x:147.3,y:565},0).wait(1).to({regX:7.1,regY:5.7,x:146.1,y:563.6},0).wait(1).to({x:147.9,y:564.7},0).wait(1).to({x:149.7,y:565.8},0).wait(1).to({x:151.5,y:566.9},0).wait(1).to({x:153.3,y:567.9},0).wait(1).to({x:155.1,y:569},0).wait(1).to({x:156.9,y:570.1},0).wait(1).to({x:158.7,y:571.2},0).wait(1).to({x:160.6,y:572.3},0).wait(1).to({x:162.4,y:573.4},0).wait(1).to({x:164.2,y:574.5},0).wait(1).to({x:166,y:575.6},0).wait(1).to({x:167.8,y:576.6},0).wait(1).to({x:169.6,y:577.7},0).wait(1).to({x:171.4,y:578.8},0).wait(1).to({x:173.2,y:579.9},0).wait(1).to({x:175,y:581},0).wait(1).to({x:176.8,y:582.1},0).wait(1).to({x:178.6,y:583.2},0).wait(1).to({x:180.4,y:584.3},0).wait(1).to({x:182.2,y:585.4},0).wait(1).to({x:184,y:586.4},0).wait(1).to({x:185.8,y:587.5},0).wait(1).to({x:187.6,y:588.6},0).wait(1).to({x:189.5,y:589.7},0).wait(1).to({x:191.3,y:590.8},0).wait(1).to({x:193.1,y:591.9},0).wait(1).to({x:194.9,y:593},0).wait(1).to({x:196.7,y:594.1},0).wait(1).to({x:198.5,y:595.1},0).wait(1).to({x:200.3,y:596.2},0).wait(1).to({x:202.1,y:597.3},0).wait(1).to({x:203.9,y:598.4},0).wait(1).to({x:205.7,y:599.5},0).wait(1).to({x:207.5,y:600.6},0).wait(1).to({x:209.3,y:601.7},0).wait(1).to({x:211.1,y:602.8},0).wait(1).to({x:212.9,y:603.9},0).wait(1).to({x:214.7,y:604.9},0).wait(1).to({x:216.5,y:606},0).wait(1).to({x:218.4,y:607.1},0).wait(1).to({x:220.2,y:608.2},0).wait(1).to({x:222,y:609.3},0).wait(1).to({x:223.8,y:610.4},0).wait(1).to({x:225.6,y:611.5},0).wait(1).to({x:227.4,y:612.6},0).wait(1).to({x:229.2,y:613.6},0).wait(1).to({x:231,y:614.7},0).wait(1).to({x:232.8,y:615.8},0).wait(1).to({x:234.6,y:616.9},0).wait(1).to({x:236.4,y:618},0).wait(1).to({x:238.2,y:619.1},0).wait(1).to({x:240,y:620.2},0).wait(1).to({x:241.8,y:621.3},0).wait(1).to({x:243.6,y:622.4},0).wait(1).to({x:245.4,y:623.4},0).wait(1).to({x:247.3,y:624.5},0).wait(1).to({x:249.1,y:625.6},0).wait(1).to({x:250.9,y:626.7},0).wait(1).to({x:252.7,y:627.8},0).wait(1).to({x:254.5,y:628.9},0).wait(1).to({x:256.3,y:630},0).wait(1).to({x:258.1,y:631.1},0).wait(1).to({x:259.9,y:632.1},0).wait(1).to({x:261.7,y:633.2},0).wait(1).to({x:263.5,y:634.3},0).wait(1).to({x:265.3,y:635.4},0).wait(1).to({x:267.1,y:636.5},0).wait(1).to({x:268.9,y:637.6},0).wait(1).to({x:270.7,y:638.7},0).wait(1).to({x:272.5,y:639.8},0).wait(1).to({x:274.3,y:640.9},0).wait(1).to({x:276.2,y:641.9},0).wait(1).to({x:278,y:643},0).wait(1).to({x:279.8,y:644.1},0).wait(1).to({x:281.6,y:645.2},0).wait(1).to({x:283.4,y:646.3},0).wait(1).to({x:285.2,y:647.4},0).wait(1).to({x:287,y:648.5},0).wait(1).to({x:288.8,y:649.6},0).wait(1).to({x:290.6,y:650.6},0).wait(1).to({x:292.4,y:651.7},0).wait(1).to({x:294.2,y:652.8},0).wait(1).to({x:296,y:653.9},0).wait(1).to({x:297.8,y:655},0).wait(1).to({x:299.6,y:656.1},0).wait(1).to({x:301.4,y:657.2},0).wait(1).to({x:303.2,y:658.3},0).wait(1).to({x:305,y:659.3},0).to({_off:true},1).wait(29));

	// bus1 phy
	this.instance_87 = new lib.bus("synched",0);
	this.instance_87.parent = this;
	this.instance_87.setTransform(124.9,547.7,1.133,0.997,2.8,0,0,12.2,11.1);
	this.instance_87._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_87).wait(151).to({_off:false},0).wait(1).to({regX:14.5,regY:12.7,rotation:3,x:127.4,y:549.4},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:13.1,regY:11.1,rotation:2.8,x:124.9,y:547.6},0).wait(1).to({regX:14.5,regY:12.7,rotation:3,x:128.2,y:550.4},0).wait(1).to({x:129.9,y:551.4},0).wait(1).to({x:131.7,y:552.5},0).wait(1).to({x:133.4,y:553.5},0).wait(1).to({x:135.1,y:554.6},0).wait(1).to({x:136.9,y:555.6},0).wait(1).to({x:138.6,y:556.7},0).wait(1).to({x:140.4,y:557.8},0).wait(1).to({x:142.1,y:558.8},0).wait(1).to({x:143.9,y:559.9},0).wait(1).to({x:145.6,y:560.9},0).wait(1).to({x:147.3,y:562},0).wait(1).to({x:149.1,y:563},0).wait(1).to({x:150.8,y:564.1},0).wait(1).to({x:152.6,y:565.1},0).wait(1).to({x:154.3,y:566.2},0).wait(1).to({x:156.1,y:567.2},0).wait(1).to({x:157.8,y:568.3},0).wait(1).to({x:159.6,y:569.4},0).wait(1).to({x:161.3,y:570.4},0).wait(1).to({x:163,y:571.5},0).wait(1).to({x:164.8,y:572.5},0).wait(1).to({x:166.5,y:573.6},0).wait(1).to({x:168.3,y:574.6},0).wait(1).to({x:170,y:575.7},0).wait(1).to({x:171.8,y:576.7},0).wait(1).to({x:173.5,y:577.8},0).wait(1).to({x:175.2,y:578.9},0).wait(1).to({x:177,y:579.9},0).wait(1).to({x:178.7,y:581},0).wait(1).to({x:180.5,y:582},0).wait(1).to({x:182.2,y:583.1},0).wait(1).to({x:184,y:584.1},0).wait(1).to({x:185.7,y:585.2},0).wait(1).to({x:187.4,y:586.2},0).wait(1).to({x:189.2,y:587.3},0).wait(1).to({x:190.9,y:588.3},0).wait(1).to({x:192.7,y:589.4},0).wait(1).to({x:194.4,y:590.5},0).wait(1).to({x:196.2,y:591.5},0).wait(1).to({x:197.9,y:592.6},0).wait(1).to({x:199.6,y:593.6},0).wait(1).to({x:201.4,y:594.7},0).wait(1).to({x:203.1,y:595.7},0).wait(1).to({x:204.9,y:596.8},0).wait(1).to({x:206.6,y:597.8},0).wait(1).to({x:208.4,y:598.9},0).wait(1).to({x:210.1,y:600},0).wait(1).to({x:211.8,y:601},0).wait(1).to({x:213.6,y:602.1},0).wait(1).to({x:215.3,y:603.1},0).wait(1).to({x:217.1,y:604.2},0).wait(1).to({x:218.8,y:605.2},0).wait(1).to({x:220.6,y:606.3},0).wait(1).to({x:222.3,y:607.3},0).wait(1).to({x:224.1,y:608.4},0).wait(1).to({x:225.8,y:609.4},0).wait(1).to({x:227.5,y:610.5},0).wait(1).to({x:229.3,y:611.6},0).wait(1).to({x:231,y:612.6},0).wait(1).to({x:232.8,y:613.7},0).wait(1).to({x:234.5,y:614.7},0).wait(1).to({x:236.3,y:615.8},0).wait(1).to({x:238,y:616.8},0).wait(1).to({x:239.7,y:617.9},0).wait(1).to({x:241.5,y:618.9},0).wait(1).to({x:243.2,y:620},0).wait(1).to({x:245,y:621.1},0).wait(1).to({x:246.7,y:622.1},0).wait(1).to({x:248.5,y:623.2},0).wait(1).to({x:250.2,y:624.2},0).wait(1).to({x:251.9,y:625.3},0).wait(1).to({x:253.7,y:626.3},0).wait(1).to({x:255.4,y:627.4},0).wait(1).to({x:257.2,y:628.4},0).wait(1).to({x:258.9,y:629.5},0).wait(1).to({x:260.7,y:630.5},0).wait(1).to({x:262.4,y:631.6},0).wait(1).to({x:264.1,y:632.7},0).wait(1).to({x:265.9,y:633.7},0).wait(1).to({x:267.6,y:634.8},0).wait(1).to({x:269.4,y:635.8},0).wait(1).to({x:271.1,y:636.9},0).wait(1).to({x:272.9,y:637.9},0).wait(1).to({x:274.6,y:639},0).wait(1).to({x:276.3,y:640},0).wait(1).to({x:278.1,y:641.1},0).wait(1).to({x:279.8,y:642.2},0).wait(1).to({x:281.6,y:643.2},0).to({_off:true},1).wait(29));

	// bus1
	this.instance_88 = new lib.virtuallongbus("synched",0);
	this.instance_88.parent = this;
	this.instance_88.setTransform(119.5,372.2,1.043,1.043,0,0,0,14.4,11.6);
	this.instance_88._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_88).wait(151).to({_off:false},0).wait(1).to({regX:12.8,regY:11,x:117.8,y:371.6},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({startPosition:0},0).wait(1).to({regX:14.4,regY:11.4,x:119.5,y:372.1},0).wait(1).to({regX:12.8,regY:11,x:119.4,y:372.7},0).wait(1).to({x:121,y:373.7},0).wait(1).to({x:122.7,y:374.7},0).wait(1).to({x:124.3,y:375.7},0).wait(1).to({x:125.9,y:376.8},0).wait(1).to({x:127.5,y:377.8},0).wait(1).to({x:129.1,y:378.8},0).wait(1).to({x:130.7,y:379.8},0).wait(1).to({x:132.4,y:380.9},0).wait(1).to({x:134,y:381.9},0).wait(1).to({x:135.6,y:382.9},0).wait(1).to({x:137.2,y:383.9},0).wait(1).to({x:138.8,y:385},0).wait(1).to({x:140.4,y:386},0).wait(1).to({x:142.1,y:387},0).wait(1).to({x:143.7,y:388},0).wait(1).to({x:145.3,y:389.1},0).wait(1).to({x:146.9,y:390.1},0).wait(1).to({x:148.5,y:391.1},0).wait(1).to({x:150.1,y:392.1},0).wait(1).to({x:151.8,y:393.2},0).wait(1).to({x:153.4,y:394.2},0).wait(1).to({x:155,y:395.2},0).wait(1).to({x:156.6,y:396.2},0).wait(1).to({x:158.2,y:397.3},0).wait(1).to({x:159.9,y:398.3},0).wait(1).to({x:161.5,y:399.3},0).wait(1).to({x:163.1,y:400.3},0).wait(1).to({x:164.7,y:401.4},0).wait(1).to({x:166.3,y:402.4},0).wait(1).to({x:167.9,y:403.4},0).wait(1).to({x:169.6,y:404.4},0).wait(1).to({x:171.2,y:405.5},0).wait(1).to({x:172.8,y:406.5},0).wait(1).to({x:174.4,y:407.5},0).wait(1).to({x:176,y:408.5},0).wait(1).to({x:177.6,y:409.6},0).wait(1).to({x:179.3,y:410.6},0).wait(1).to({x:180.9,y:411.6},0).wait(1).to({x:182.5,y:412.6},0).wait(1).to({x:184.1,y:413.7},0).wait(1).to({x:185.7,y:414.7},0).wait(1).to({x:187.3,y:415.7},0).wait(1).to({x:189,y:416.7},0).wait(1).to({x:190.6,y:417.8},0).wait(1).to({x:192.2,y:418.8},0).wait(1).to({x:193.8,y:419.8},0).wait(1).to({x:195.4,y:420.8},0).wait(1).to({x:197.1,y:421.9},0).wait(1).to({x:198.7,y:422.9},0).wait(1).to({x:200.3,y:423.9},0).wait(1).to({x:201.9,y:424.9},0).wait(1).to({x:203.5,y:426},0).wait(1).to({x:205.1,y:427},0).wait(1).to({x:206.8,y:428},0).wait(1).to({x:208.4,y:429},0).wait(1).to({x:210,y:430.1},0).wait(1).to({x:211.6,y:431.1},0).wait(1).to({x:213.2,y:432.1},0).wait(1).to({x:214.8,y:433.1},0).wait(1).to({x:216.5,y:434.2},0).wait(1).to({x:218.1,y:435.2},0).wait(1).to({x:219.7,y:436.2},0).wait(1).to({x:221.3,y:437.2},0).wait(1).to({x:222.9,y:438.3},0).wait(1).to({x:224.5,y:439.3},0).wait(1).to({x:226.2,y:440.3},0).wait(1).to({x:227.8,y:441.3},0).wait(1).to({x:229.4,y:442.4},0).wait(1).to({x:231,y:443.4},0).wait(1).to({x:232.6,y:444.4},0).wait(1).to({x:234.3,y:445.4},0).wait(1).to({x:235.9,y:446.5},0).wait(1).to({x:237.5,y:447.5},0).wait(1).to({x:239.1,y:448.5},0).wait(1).to({x:240.7,y:449.5},0).wait(1).to({x:242.3,y:450.6},0).wait(1).to({x:244,y:451.6},0).wait(1).to({x:245.6,y:452.6},0).wait(1).to({x:247.2,y:453.6},0).wait(1).to({x:248.8,y:454.7},0).wait(1).to({x:250.4,y:455.7},0).wait(1).to({x:252,y:456.7},0).wait(1).to({x:253.7,y:457.7},0).wait(1).to({x:255.3,y:458.8},0).wait(1).to({x:256.9,y:459.8},0).wait(1).to({x:258.5,y:460.8},0).wait(1).to({x:260.1,y:461.8},0).wait(1).to({x:261.8,y:462.9},0).to({_off:true},1).wait(29));

	// v-bgn
	this.shape_313 = new cjs.Shape();
	this.shape_313.graphics.f().s("#EA913D").ss(1,1,1).p("AAAhcIAAC5");
	this.shape_313.setTransform(248.4,366.7,1.064,1.064);

	this.shape_314 = new cjs.Shape();
	this.shape_314.graphics.f().s("#F8CD8B").p("AgLAPQAIgRARgJ");
	this.shape_314.setTransform(244.4,347.3,1.064,1.064);

	this.shape_315 = new cjs.Shape();
	this.shape_315.graphics.f("#F3B861").s().p("AgkAlQgQgQAAgVQAAgVAQgPQAPgPAVgBQAWABAPAPQAQAPAAAVQAAAWgQAPQgPAPgWAAQgVAAgPgPg");
	this.shape_315.setTransform(247.7,350.4,1.064,1.064);

	this.shape_316 = new cjs.Shape();
	this.shape_316.graphics.f("#EA913D").s().p("AgsAtQgTgSAAgbQAAgZATgTQATgTAZAAQAbAAASATQATATAAAZQAAAbgTASQgSATgbAAQgZAAgTgTg");
	this.shape_316.setTransform(248.4,351.1,1.064,1.064);

	this.shape_317 = new cjs.Shape();
	this.shape_317.graphics.f("#EA913D").s().p("Ahph7IDTiCIAAF4IjTCDg");
	this.shape_317.setTransform(259,404.3,1.064,1.064);

	this.shape_318 = new cjs.Shape();
	this.shape_318.graphics.f("#F3B861").s().p("AhpB7IAAl4IDTCCIAAF5g");
	this.shape_318.setTransform(236.4,404.3,1.064,1.064);

	this.shape_319 = new cjs.Shape();
	this.shape_319.graphics.f("#F8CD8B").s().p("AjTAAIDTiBIDUCBIjUCCg");
	this.shape_319.setTransform(247.7,377.3,1.064,1.064);

	this.shape_320 = new cjs.Shape();
	this.shape_320.graphics.f("#EA913D").s().p("Ahpg9IDTiCIAAD8IjTCDg");
	this.shape_320.setTransform(235.1,396.3,1.064,1.064);

	this.shape_321 = new cjs.Shape();
	this.shape_321.graphics.f("#F3B861").s().p("AhpA9IAAj8IDTCCIAAD9g");
	this.shape_321.setTransform(212.5,396.3,1.064,1.064);

	this.shape_322 = new cjs.Shape();
	this.shape_322.graphics.f("#F8CD8B").s().p("AjTAAIDTiBIDUCBIjUCCg");
	this.shape_322.setTransform(223.8,375.8,1.064,1.064);

	this.shape_323 = new cjs.Shape();
	this.shape_323.graphics.f("#EA913D").s().p("AhphtIDTiCIAAFcIjTCDg");
	this.shape_323.setTransform(211.2,376.6,1.064,1.064);

	this.shape_324 = new cjs.Shape();
	this.shape_324.graphics.f("#F3B861").s().p("AhpBtIAAlcIDTCCIAAFdg");
	this.shape_324.setTransform(188.6,376.6,1.064,1.064);

	this.shape_325 = new cjs.Shape();
	this.shape_325.graphics.f("#F8CD8B").s().p("AjUAAIDUiBIDVCBIjVCCg");
	this.shape_325.setTransform(199.9,351.1,1.064,1.064);

	this.shape_326 = new cjs.Shape();
	this.shape_326.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_326.setTransform(152,403.5,1.064,1.064);

	this.shape_327 = new cjs.Shape();
	this.shape_327.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_327.setTransform(156.6,406.3,1.064,1.064);

	this.shape_328 = new cjs.Shape();
	this.shape_328.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_328.setTransform(161.1,409.1,1.064,1.064);

	this.shape_329 = new cjs.Shape();
	this.shape_329.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_329.setTransform(165.7,411.8,1.064,1.064);

	this.shape_330 = new cjs.Shape();
	this.shape_330.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_330.setTransform(170.2,414.7,1.064,1.064);

	this.shape_331 = new cjs.Shape();
	this.shape_331.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_331.setTransform(174.8,417.4,1.064,1.064);

	this.shape_332 = new cjs.Shape();
	this.shape_332.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_332.setTransform(179.3,420.2,1.064,1.064);

	this.shape_333 = new cjs.Shape();
	this.shape_333.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_333.setTransform(183.9,423,1.064,1.064);

	this.shape_334 = new cjs.Shape();
	this.shape_334.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_334.setTransform(188.5,425.8,1.064,1.064);

	this.shape_335 = new cjs.Shape();
	this.shape_335.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_335.setTransform(193.1,428.5,1.064,1.064);

	this.shape_336 = new cjs.Shape();
	this.shape_336.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_336.setTransform(197.6,431.3,1.064,1.064);

	this.shape_337 = new cjs.Shape();
	this.shape_337.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_337.setTransform(202.1,434.1,1.064,1.064);

	this.shape_338 = new cjs.Shape();
	this.shape_338.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_338.setTransform(206.7,436.9,1.064,1.064);

	this.shape_339 = new cjs.Shape();
	this.shape_339.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_339.setTransform(211.2,439.7,1.064,1.064);

	this.shape_340 = new cjs.Shape();
	this.shape_340.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_340.setTransform(215.8,442.5,1.064,1.064);

	this.shape_341 = new cjs.Shape();
	this.shape_341.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_341.setTransform(220.4,445.2,1.064,1.064);

	this.shape_342 = new cjs.Shape();
	this.shape_342.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_342.setTransform(225,448,1.064,1.064);

	this.shape_343 = new cjs.Shape();
	this.shape_343.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_343.setTransform(229.5,450.8,1.064,1.064);

	this.shape_344 = new cjs.Shape();
	this.shape_344.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_344.setTransform(234.1,453.6,1.064,1.064);

	this.shape_345 = new cjs.Shape();
	this.shape_345.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_345.setTransform(238.6,456.4,1.064,1.064);

	this.shape_346 = new cjs.Shape();
	this.shape_346.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_346.setTransform(243.1,459.1,1.064,1.064);

	this.shape_347 = new cjs.Shape();
	this.shape_347.graphics.f().s("#FCE49F").ss(0.5).p("AnBEUIODon");
	this.shape_347.setTransform(247.7,461.9,1.064,1.064);

	this.shape_348 = new cjs.Shape();
	this.shape_348.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_348.setTransform(247.7,403.5,1.064,1.064);

	this.shape_349 = new cjs.Shape();
	this.shape_349.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_349.setTransform(243.1,406.3,1.064,1.064);

	this.shape_350 = new cjs.Shape();
	this.shape_350.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_350.setTransform(238.6,409.1,1.064,1.064);

	this.shape_351 = new cjs.Shape();
	this.shape_351.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_351.setTransform(234.1,411.8,1.064,1.064);

	this.shape_352 = new cjs.Shape();
	this.shape_352.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_352.setTransform(229.5,414.7,1.064,1.064);

	this.shape_353 = new cjs.Shape();
	this.shape_353.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_353.setTransform(225,417.4,1.064,1.064);

	this.shape_354 = new cjs.Shape();
	this.shape_354.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_354.setTransform(220.4,420.2,1.064,1.064);

	this.shape_355 = new cjs.Shape();
	this.shape_355.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_355.setTransform(215.8,423,1.064,1.064);

	this.shape_356 = new cjs.Shape();
	this.shape_356.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_356.setTransform(211.2,425.8,1.064,1.064);

	this.shape_357 = new cjs.Shape();
	this.shape_357.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_357.setTransform(206.7,428.5,1.064,1.064);

	this.shape_358 = new cjs.Shape();
	this.shape_358.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_358.setTransform(202.1,431.3,1.064,1.064);

	this.shape_359 = new cjs.Shape();
	this.shape_359.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_359.setTransform(197.6,434.1,1.064,1.064);

	this.shape_360 = new cjs.Shape();
	this.shape_360.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_360.setTransform(193.1,436.9,1.064,1.064);

	this.shape_361 = new cjs.Shape();
	this.shape_361.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_361.setTransform(188.5,439.7,1.064,1.064);

	this.shape_362 = new cjs.Shape();
	this.shape_362.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_362.setTransform(183.9,442.5,1.064,1.064);

	this.shape_363 = new cjs.Shape();
	this.shape_363.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_363.setTransform(179.3,445.2,1.064,1.064);

	this.shape_364 = new cjs.Shape();
	this.shape_364.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_364.setTransform(174.8,448,1.064,1.064);

	this.shape_365 = new cjs.Shape();
	this.shape_365.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_365.setTransform(170.2,450.8,1.064,1.064);

	this.shape_366 = new cjs.Shape();
	this.shape_366.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_366.setTransform(165.7,453.6,1.064,1.064);

	this.shape_367 = new cjs.Shape();
	this.shape_367.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_367.setTransform(161.1,456.4,1.064,1.064);

	this.shape_368 = new cjs.Shape();
	this.shape_368.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_368.setTransform(156.6,459.1,1.064,1.064);

	this.shape_369 = new cjs.Shape();
	this.shape_369.graphics.f().s("#FCE49F").ss(0.5).p("AHCEUIuDon");
	this.shape_369.setTransform(152,461.9,1.064,1.064);

	this.shape_370 = new cjs.Shape();
	this.shape_370.graphics.f("#FFFFFF").s().p("AuDAAIODonIOEInIuEIog");
	this.shape_370.setTransform(199.9,432.9,1.064,1.064);

	this.shape_371 = new cjs.Shape();
	this.shape_371.graphics.lf(["#FFFFFF","#FEFBE4"],[0,1],0,-67.3,0,67.4).s().p("AuDKhIAA1BIcHAAIAAVBg");
	this.shape_371.setTransform(200.2,361.3,1.064,1.064);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_371},{t:this.shape_370},{t:this.shape_369},{t:this.shape_368},{t:this.shape_367},{t:this.shape_366},{t:this.shape_365},{t:this.shape_364},{t:this.shape_363},{t:this.shape_362},{t:this.shape_361},{t:this.shape_360},{t:this.shape_359},{t:this.shape_358},{t:this.shape_357},{t:this.shape_356},{t:this.shape_355},{t:this.shape_354},{t:this.shape_353},{t:this.shape_352},{t:this.shape_351},{t:this.shape_350},{t:this.shape_349},{t:this.shape_348},{t:this.shape_347},{t:this.shape_346},{t:this.shape_345},{t:this.shape_344},{t:this.shape_343},{t:this.shape_342},{t:this.shape_341},{t:this.shape_340},{t:this.shape_339},{t:this.shape_338},{t:this.shape_337},{t:this.shape_336},{t:this.shape_335},{t:this.shape_334},{t:this.shape_333},{t:this.shape_332},{t:this.shape_331},{t:this.shape_330},{t:this.shape_329},{t:this.shape_328},{t:this.shape_327},{t:this.shape_326},{t:this.shape_325},{t:this.shape_324},{t:this.shape_323},{t:this.shape_322},{t:this.shape_321},{t:this.shape_320},{t:this.shape_319},{t:this.shape_318},{t:this.shape_317},{t:this.shape_316},{t:this.shape_315},{t:this.shape_314},{t:this.shape_313}]},151).to({state:[{t:this.shape_371},{t:this.shape_370},{t:this.shape_369},{t:this.shape_368},{t:this.shape_367},{t:this.shape_366},{t:this.shape_365},{t:this.shape_364},{t:this.shape_363},{t:this.shape_362},{t:this.shape_361},{t:this.shape_360},{t:this.shape_359},{t:this.shape_358},{t:this.shape_357},{t:this.shape_356},{t:this.shape_355},{t:this.shape_354},{t:this.shape_353},{t:this.shape_352},{t:this.shape_351},{t:this.shape_350},{t:this.shape_349},{t:this.shape_348},{t:this.shape_347},{t:this.shape_346},{t:this.shape_345},{t:this.shape_344},{t:this.shape_343},{t:this.shape_342},{t:this.shape_341},{t:this.shape_340},{t:this.shape_339},{t:this.shape_338},{t:this.shape_337},{t:this.shape_336},{t:this.shape_335},{t:this.shape_334},{t:this.shape_333},{t:this.shape_332},{t:this.shape_331},{t:this.shape_330},{t:this.shape_329},{t:this.shape_328},{t:this.shape_327},{t:this.shape_326},{t:this.shape_325},{t:this.shape_324},{t:this.shape_323},{t:this.shape_322},{t:this.shape_321},{t:this.shape_320},{t:this.shape_319},{t:this.shape_318},{t:this.shape_317},{t:this.shape_316},{t:this.shape_315},{t:this.shape_314},{t:this.shape_313}]},40).to({state:[]},90).wait(29));

	// phy city
	this.shape_372 = new cjs.Shape();
	this.shape_372.graphics.f("#221F20").s().p("AgFAAQAAgFAFAAQAGAAAAAFQAAAGgGAAQgFAAAAgGg");
	this.shape_372.setTransform(250.2,522.5,1.155,1.155);

	this.shape_373 = new cjs.Shape();
	this.shape_373.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_373.setTransform(250.2,541.7,1.155,1.155);

	this.shape_374 = new cjs.Shape();
	this.shape_374.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_374.setTransform(250.2,552.3,1.155,1.155);

	this.shape_375 = new cjs.Shape();
	this.shape_375.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_375.setTransform(260.4,546.1,1.155,1.155);

	this.shape_376 = new cjs.Shape();
	this.shape_376.graphics.f("#221F20").s().p("AgGAAQAAgCAGAAQAHAAAAACQAAADgHAAQgGAAAAgDg");
	this.shape_376.setTransform(240.1,546.1,1.155,1.155);

	this.shape_377 = new cjs.Shape();
	this.shape_377.graphics.f().s("#221F20").ss(0.4,1,1).p("AAbgPIg1Af");
	this.shape_377.setTransform(247.1,535,1.155,1.155);

	this.shape_378 = new cjs.Shape();
	this.shape_378.graphics.f().s("#221F20").ss(0.4,0,1).p("AASgKIgjAV");
	this.shape_378.setTransform(248.1,531.1,1.155,1.155);

	this.shape_379 = new cjs.Shape();
	this.shape_379.graphics.f().s("#221F20").ss(0.4,0,1).p("AASgKIgjAV");
	this.shape_379.setTransform(252.2,533.6,1.155,1.155);

	this.shape_380 = new cjs.Shape();
	this.shape_380.graphics.f().s("#221F20").ss(0.4,0,1).p("AgRgKIAjAV");
	this.shape_380.setTransform(252.2,531.1,1.155,1.155);

	this.shape_381 = new cjs.Shape();
	this.shape_381.graphics.f().s("#221F20").ss(0.4,0,1).p("AgRgKIAjAV");
	this.shape_381.setTransform(248.1,533.6,1.155,1.155);

	this.shape_382 = new cjs.Shape();
	this.shape_382.graphics.f().s("#221F20").ss(0.4,1,1).p("AAagPIgzAf");
	this.shape_382.setTransform(253.2,538.7,1.155,1.155);

	this.shape_383 = new cjs.Shape();
	this.shape_383.graphics.f().s("#221F20").ss(0.4,1,1).p("AgZgPIA0Af");
	this.shape_383.setTransform(253.2,535.1,1.155,1.155);

	this.shape_384 = new cjs.Shape();
	this.shape_384.graphics.f().s("#221F20").ss(0.4,1,1).p("AgagPIA1Af");
	this.shape_384.setTransform(247.1,538.7,1.155,1.155);

	this.shape_385 = new cjs.Shape();
	this.shape_385.graphics.f().s("#221F20").ss(0.4,1,1).p("AAjgUIhFAp");
	this.shape_385.setTransform(246.2,538.9,1.155,1.155);

	this.shape_386 = new cjs.Shape();
	this.shape_386.graphics.f().s("#221F20").ss(0.4,1,1).p("AAjgUIhFAp");
	this.shape_386.setTransform(254.2,543.8,1.155,1.155);

	this.shape_387 = new cjs.Shape();
	this.shape_387.graphics.f().s("#221F20").ss(0.4,1,1).p("AgigUIBFAp");
	this.shape_387.setTransform(254.2,538.9,1.155,1.155);

	this.shape_388 = new cjs.Shape();
	this.shape_388.graphics.f().s("#221F20").ss(0.4,1,1).p("AgigUIBFAp");
	this.shape_388.setTransform(246.2,543.8,1.155,1.155);

	this.shape_389 = new cjs.Shape();
	this.shape_389.graphics.f().s("#221F20").ss(0.4,1,1).p("AgrB/IAAj9IBXDH");
	this.shape_389.setTransform(255.2,537.6,1.155,1.155);

	this.shape_390 = new cjs.Shape();
	this.shape_390.graphics.f().s("#221F20").ss(0.4,1,1).p("AAsB/IAAj9IhXDH");
	this.shape_390.setTransform(245.1,537.6,1.155,1.155);

	this.shape_391 = new cjs.Shape();
	this.shape_391.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAhcIiXBcICXBdICYhdg");
	this.shape_391.setTransform(250.2,546.2,1.155,1.155);

	this.shape_392 = new cjs.Shape();
	this.shape_392.graphics.f("#4EA39A").s().p("AiXAAICXhcICYBcIiYBdg");
	this.shape_392.setTransform(250.2,546.2,1.155,1.155);

	this.shape_393 = new cjs.Shape();
	this.shape_393.graphics.f().s("#221F20").ss(0.2,1,1).p("AhLhaICXBAIAAAZIiXBcg");
	this.shape_393.setTransform(258.9,549.3,1.155,1.155);

	this.shape_394 = new cjs.Shape();
	this.shape_394.graphics.f("#1C4C41").s().p("AhLhaICXBAIAAAZIiXBcg");
	this.shape_394.setTransform(258.9,549.3,1.155,1.155);

	this.shape_395 = new cjs.Shape();
	this.shape_395.graphics.f().s("#221F20").ss(0.2,1,1).p("ABMhRIiXAuIAAAZICXBcg");
	this.shape_395.setTransform(241.4,550.4,1.155,1.155);

	this.shape_396 = new cjs.Shape();
	this.shape_396.graphics.f("#29685D").s().p("AhLgKIAAgZICXguIAACjg");
	this.shape_396.setTransform(241.4,550.4,1.155,1.155);

	this.shape_397 = new cjs.Shape();
	this.shape_397.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAhsIiwBsICwBsICxhsg");
	this.shape_397.setTransform(250.1,549.3,1.155,1.155);

	this.shape_398 = new cjs.Shape();
	this.shape_398.graphics.f("#4EA39A").s().p("AiwAAICwhrICxBrIixBtg");
	this.shape_398.setTransform(250.1,549.3,1.155,1.155);

	this.shape_399 = new cjs.Shape();
	this.shape_399.graphics.f().s("#221F20").ss(0.2,1,1).p("AhXhsICvBUIAAAYIivBsg");
	this.shape_399.setTransform(260.4,552.2,1.155,1.155);

	this.shape_400 = new cjs.Shape();
	this.shape_400.graphics.f("#1C4C41").s().p("AhXhsICvBUIAAAYIivBtg");
	this.shape_400.setTransform(260.4,552.2,1.155,1.155);

	this.shape_401 = new cjs.Shape();
	this.shape_401.graphics.f().s("#221F20").ss(0.2,1,1).p("ABZhsIiwBUIAAAYICwBsg");
	this.shape_401.setTransform(239.9,552.2,1.155,1.155);

	this.shape_402 = new cjs.Shape();
	this.shape_402.graphics.f("#29685D").s().p("AhYAAIAAgYICxhUIAADZg");
	this.shape_402.setTransform(239.9,552.2,1.155,1.155);

	this.shape_403 = new cjs.Shape();
	this.shape_403.graphics.f("#8FC9C3").s().p("AgLiGIAXgNIAAEZIgXAPg");
	this.shape_403.setTransform(268.2,574.2,1.155,1.155);

	this.shape_404 = new cjs.Shape();
	this.shape_404.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEaIgVAOg");
	this.shape_404.setTransform(264.4,576.4,1.155,1.155);

	this.shape_405 = new cjs.Shape();
	this.shape_405.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEbIgVANg");
	this.shape_405.setTransform(260.5,578.9,1.155,1.155);

	this.shape_406 = new cjs.Shape();
	this.shape_406.graphics.f("#8FC9C3").s().p("AgLiFIAXgPIAAEbIgXANg");
	this.shape_406.setTransform(256.6,581.4,1.155,1.155);

	this.shape_407 = new cjs.Shape();
	this.shape_407.graphics.f("#8FC9C3").s().p("AgKiGIAVgOIAAEbIgVANg");
	this.shape_407.setTransform(252.8,583.8,1.155,1.155);

	this.shape_408 = new cjs.Shape();
	this.shape_408.graphics.f("#8FC9C3").s().p("AgKiFIAVgPIAAEbIgVANg");
	this.shape_408.setTransform(272.1,571.9,1.155,1.155);

	this.shape_409 = new cjs.Shape();
	this.shape_409.graphics.f("#8FC9C3").s().p("AgLCGIAAkZIAXANIAAEbg");
	this.shape_409.setTransform(232.1,574.2,1.155,1.155);

	this.shape_410 = new cjs.Shape();
	this.shape_410.graphics.f("#8FC9C3").s().p("AgKCGIAAkaIAVAPIAAEZg");
	this.shape_410.setTransform(235.9,576.4,1.155,1.155);

	this.shape_411 = new cjs.Shape();
	this.shape_411.graphics.f("#8FC9C3").s().p("AgLCHIAAkbIAXAPIAAEZg");
	this.shape_411.setTransform(239.8,578.9,1.155,1.155);

	this.shape_412 = new cjs.Shape();
	this.shape_412.graphics.f("#8FC9C3").s().p("AgLCHIAAkbIAXAPIAAEZg");
	this.shape_412.setTransform(243.6,581.4,1.155,1.155);

	this.shape_413 = new cjs.Shape();
	this.shape_413.graphics.f("#8FC9C3").s().p("AgKCHIAAkbIAWAOIAAEag");
	this.shape_413.setTransform(247.5,583.8,1.155,1.155);

	this.shape_414 = new cjs.Shape();
	this.shape_414.graphics.f("#8FC9C3").s().p("AgKCHIAAkbIAWAPIAAEZg");
	this.shape_414.setTransform(228.2,571.9,1.155,1.155);

	this.shape_415 = new cjs.Shape();
	this.shape_415.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqj9IAAF5IjTCCIAAl4g");
	this.shape_415.setTransform(262.4,581.5,1.155,1.155);

	this.shape_416 = new cjs.Shape();
	this.shape_416.graphics.f("#1C4C41").s().p("Ahph7IDTiCIAAF4IjTCDg");
	this.shape_416.setTransform(262.4,581.5,1.155,1.155);

	this.shape_417 = new cjs.Shape();
	this.shape_417.graphics.f().s("#221F20").ss(0.2,1,1).p("Ahpj9IAAF5IDTCCIAAl4g");
	this.shape_417.setTransform(237.9,581.5,1.155,1.155);

	this.shape_418 = new cjs.Shape();
	this.shape_418.graphics.f("#29685D").s().p("AhpB7IAAl4IDTCCIAAF5g");
	this.shape_418.setTransform(237.9,581.5,1.155,1.155);

	this.shape_419 = new cjs.Shape();
	this.shape_419.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAiCIjUCCIDUCCIDViCg");
	this.shape_419.setTransform(250.2,552.2,1.155,1.155);

	this.shape_420 = new cjs.Shape();
	this.shape_420.graphics.f("#4EA39A").s().p("AjTAAIDTiCIDVCCIjVCCg");
	this.shape_420.setTransform(250.2,552.2,1.155,1.155);

	this.shape_421 = new cjs.Shape();
	this.shape_421.graphics.f("#BDE3F8").s().p("ABHBSIAAhNIAYAQIAABLgAAmA9IAAhLIAYAOIAABMgAAEApIAAhLIAZAPIAABLgAgcAVIAAhMIAZAPIAABMgAg9AAIAAhLIAYAPIAABLgAhegUIAAhLIAYAPIAABLg");
	this.shape_421.setTransform(211.9,574.1,1.155,1.155);

	this.shape_422 = new cjs.Shape();
	this.shape_422.graphics.f("#BDE3F8").s().p("ABHBSIAAhNIAYAQIAABLgAAmA9IAAhKIAYANIAABMgAAEApIAAhLIAZAPIAABLgAgcAVIAAhMIAZAPIAABLgAg9AAIAAhLIAYAPIAABLgAhegUIAAhLIAYAOIAABNg");
	this.shape_422.setTransform(211.9,564.1,1.155,1.155);

	this.shape_423 = new cjs.Shape();
	this.shape_423.graphics.f().s("#221F20").ss(0.2,1,1).p("AhpiMIDTCXIjTCCg");
	this.shape_423.setTransform(236.4,549.3,1.155,1.155);

	this.shape_424 = new cjs.Shape();
	this.shape_424.graphics.f("#739D4E").s().p("AhpiMIDTCXIjTCCg");
	this.shape_424.setTransform(236.4,549.3,1.155,1.155);

	this.shape_425 = new cjs.Shape();
	this.shape_425.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqiMIjTCXIDTCCg");
	this.shape_425.setTransform(211.9,549.3,1.155,1.155);

	this.shape_426 = new cjs.Shape();
	this.shape_426.graphics.f("#B5D38A").s().p("AhpALIDTiXIAAEZg");
	this.shape_426.setTransform(211.9,549.3,1.155,1.155);

	this.shape_427 = new cjs.Shape();
	this.shape_427.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqi/IAAD8IjTCDIAAj9g");
	this.shape_427.setTransform(236.4,572.7,1.155,1.155);

	this.shape_428 = new cjs.Shape();
	this.shape_428.graphics.f("#618948").s().p("Ahpg9IDTiCIAAD8IjTCDg");
	this.shape_428.setTransform(236.4,572.7,1.155,1.155);

	this.shape_429 = new cjs.Shape();
	this.shape_429.graphics.f().s("#221F20").ss(0.2,1,1).p("Ahpi/IAAD8IDTCDIAAj9g");
	this.shape_429.setTransform(211.9,572.7,1.155,1.155);

	this.shape_430 = new cjs.Shape();
	this.shape_430.graphics.f("#87B052").s().p("AhpA9IAAj8IDTCCIAAD9g");
	this.shape_430.setTransform(211.9,572.7,1.155,1.155);

	this.shape_431 = new cjs.Shape();
	this.shape_431.graphics.f("#4EA39A").s().p("AjUAAIDUiBIDUCBIjUCCg");
	this.shape_431.setTransform(224.1,550.5,1.155,1.155);

	this.shape_432 = new cjs.Shape();
	this.shape_432.graphics.f("#98D2DF").s().p("AhfgTIAAhNIC/B0IAABNg");
	this.shape_432.setTransform(185.9,558.5,1.155,1.155);

	this.shape_433 = new cjs.Shape();
	this.shape_433.graphics.f("#98D2DF").s().p("AhfgTIAAhMIC/B0IAABLg");
	this.shape_433.setTransform(185.9,548.2,1.155,1.155);

	this.shape_434 = new cjs.Shape();
	this.shape_434.graphics.f("#98D2DF").s().p("AhfgTIAAhNIC/B0IAABNg");
	this.shape_434.setTransform(185.9,538,1.155,1.155);

	this.shape_435 = new cjs.Shape();
	this.shape_435.graphics.f("#5FBFD3").s().p("AheAVIC9h0IAABLIi9B0g");
	this.shape_435.setTransform(210.4,538.3,1.155,1.155);

	this.shape_436 = new cjs.Shape();
	this.shape_436.graphics.f().s("#221F20").ss(0.2,1,1).p("ABqjvIAAFdIjTCCIAAldg");
	this.shape_436.setTransform(210.4,551.4,1.155,1.155);

	this.shape_437 = new cjs.Shape();
	this.shape_437.graphics.f("#457B44").s().p("AhphtIDTiCIAAFcIjTCDg");
	this.shape_437.setTransform(210.4,551.4,1.155,1.155);

	this.shape_438 = new cjs.Shape();
	this.shape_438.graphics.f().s("#221F20").ss(0.2,1,1).p("AhpjvIAAFdIDTCCIAAldg");
	this.shape_438.setTransform(185.9,551.4,1.155,1.155);

	this.shape_439 = new cjs.Shape();
	this.shape_439.graphics.f("#4E8C4C").s().p("AhpBtIAAlcIDTCCIAAFdg");
	this.shape_439.setTransform(185.9,551.4,1.155,1.155);

	this.shape_440 = new cjs.Shape();
	this.shape_440.graphics.f().s("#221F20").ss(0.2,1,1).p("AAAiBIjTCBIDTCCIDUiCg");
	this.shape_440.setTransform(198.2,523.7,1.155,1.155);

	this.shape_441 = new cjs.Shape();
	this.shape_441.graphics.f("#66AC5A").s().p("AjTAAIDTiBIDUCBIjUCCg");
	this.shape_441.setTransform(198.2,523.7,1.155,1.155);

	this.shape_442 = new cjs.Shape();
	this.shape_442.graphics.f().s("#221F20").ss(0.2,1,1).p("ABmhXIj1CWIArAZID1iWg");
	this.shape_442.setTransform(286.1,619.6,1.155,1.155);

	this.shape_443 = new cjs.Shape();
	this.shape_443.graphics.f("#D1D8DB").s().p("AiQA/ID2iXIArAbIj2CWg");
	this.shape_443.setTransform(286.1,619.6,1.155,1.155);

	this.shape_444 = new cjs.Shape();
	this.shape_444.graphics.f("#010202").s().p("AiQA/IAAgDID3iUIAqAYIAAADIj2CWg");
	this.shape_444.setTransform(286.1,619.8,1.155,1.155);

	this.shape_445 = new cjs.Shape();
	this.shape_445.graphics.f().s("#221F20").ss(0.2,1,1).p("AjVmoInlEqIODInIHykyg");
	this.shape_445.setTransform(175.7,627,1.155,1.155);

	this.shape_446 = new cjs.Shape();
	this.shape_446.graphics.f("#D1D8DB").s().p("Aq6h+IHlkqIOQIfInyEyg");
	this.shape_446.setTransform(175.7,627,1.155,1.155);

	this.shape_447 = new cjs.Shape();
	this.shape_447.graphics.f("#010202").s().p("Aq6h+ICuhvIE3i7IOQIbIAAAEInyEyg");
	this.shape_447.setTransform(175.7,627.4,1.155,1.155);

	this.shape_448 = new cjs.Shape();
	this.shape_448.graphics.f().s("#221F20").ss(0.2,1,1).p("AjhkaIj2CXIK5GeID2iWg");
	this.shape_448.setTransform(223.8,582.1,1.155,1.155);

	this.shape_449 = new cjs.Shape();
	this.shape_449.graphics.f("#D1D8DB").s().p("AnXiDID2iXIK5GfIj2CWg");
	this.shape_449.setTransform(223.8,582.1,1.155,1.155);

	this.shape_450 = new cjs.Shape();
	this.shape_450.graphics.f("#010202").s().p("AnXiDIAAgDID2iUIK5GcIAAACIj2CXg");
	this.shape_450.setTransform(223.8,582.4,1.155,1.155);

	this.shape_451 = new cjs.Shape();
	this.shape_451.graphics.f("#949598").s().p("AuDAAIODonIOEInIuEIog");
	this.shape_451.setTransform(198.9,612.7,1.155,1.155);

	this.shape_452 = new cjs.Shape();
	this.shape_452.graphics.f("#221F20").s().p("AuDAAIAAhBIODnmIOEHmIAABBIuEIog");
	this.shape_452.setTransform(198.9,620.3,1.155,1.155);

	this.shape_453 = new cjs.Shape();
	this.shape_453.graphics.lf(["#FFFFFF","#E4F3FC"],[0,1],0,-67.3,0,67.4).s().p("AuDKhIAA1BIcHAAIAAVBg");
	this.shape_453.setTransform(198.9,534.6,1.155,1.155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_453},{t:this.shape_452},{t:this.shape_451},{t:this.shape_450},{t:this.shape_449},{t:this.shape_448},{t:this.shape_447},{t:this.shape_446},{t:this.shape_445},{t:this.shape_444},{t:this.shape_443},{t:this.shape_442},{t:this.shape_441},{t:this.shape_440},{t:this.shape_439},{t:this.shape_438},{t:this.shape_437},{t:this.shape_436},{t:this.shape_435},{t:this.shape_434},{t:this.shape_433},{t:this.shape_432},{t:this.shape_431},{t:this.shape_430},{t:this.shape_429},{t:this.shape_428},{t:this.shape_427},{t:this.shape_426},{t:this.shape_425},{t:this.shape_424},{t:this.shape_423},{t:this.shape_422},{t:this.shape_421},{t:this.shape_420},{t:this.shape_419},{t:this.shape_418},{t:this.shape_417},{t:this.shape_416},{t:this.shape_415},{t:this.shape_414},{t:this.shape_413},{t:this.shape_412},{t:this.shape_411},{t:this.shape_410},{t:this.shape_409},{t:this.shape_408},{t:this.shape_407},{t:this.shape_406},{t:this.shape_405},{t:this.shape_404},{t:this.shape_403},{t:this.shape_402},{t:this.shape_401},{t:this.shape_400},{t:this.shape_399},{t:this.shape_398},{t:this.shape_397},{t:this.shape_396},{t:this.shape_395},{t:this.shape_394},{t:this.shape_393},{t:this.shape_392},{t:this.shape_391},{t:this.shape_390},{t:this.shape_389},{t:this.shape_388},{t:this.shape_387},{t:this.shape_386},{t:this.shape_385},{t:this.shape_384},{t:this.shape_383},{t:this.shape_382},{t:this.shape_381},{t:this.shape_380},{t:this.shape_379},{t:this.shape_378},{t:this.shape_377},{t:this.shape_376},{t:this.shape_375},{t:this.shape_374},{t:this.shape_373},{t:this.shape_372}]},151).to({state:[{t:this.shape_453},{t:this.shape_452},{t:this.shape_451},{t:this.shape_450},{t:this.shape_449},{t:this.shape_448},{t:this.shape_447},{t:this.shape_446},{t:this.shape_445},{t:this.shape_444},{t:this.shape_443},{t:this.shape_442},{t:this.shape_441},{t:this.shape_440},{t:this.shape_439},{t:this.shape_438},{t:this.shape_437},{t:this.shape_436},{t:this.shape_435},{t:this.shape_434},{t:this.shape_433},{t:this.shape_432},{t:this.shape_431},{t:this.shape_430},{t:this.shape_429},{t:this.shape_428},{t:this.shape_427},{t:this.shape_426},{t:this.shape_425},{t:this.shape_424},{t:this.shape_423},{t:this.shape_422},{t:this.shape_421},{t:this.shape_420},{t:this.shape_419},{t:this.shape_418},{t:this.shape_417},{t:this.shape_416},{t:this.shape_415},{t:this.shape_414},{t:this.shape_413},{t:this.shape_412},{t:this.shape_411},{t:this.shape_410},{t:this.shape_409},{t:this.shape_408},{t:this.shape_407},{t:this.shape_406},{t:this.shape_405},{t:this.shape_404},{t:this.shape_403},{t:this.shape_402},{t:this.shape_401},{t:this.shape_400},{t:this.shape_399},{t:this.shape_398},{t:this.shape_397},{t:this.shape_396},{t:this.shape_395},{t:this.shape_394},{t:this.shape_393},{t:this.shape_392},{t:this.shape_391},{t:this.shape_390},{t:this.shape_389},{t:this.shape_388},{t:this.shape_387},{t:this.shape_386},{t:this.shape_385},{t:this.shape_384},{t:this.shape_383},{t:this.shape_382},{t:this.shape_381},{t:this.shape_380},{t:this.shape_379},{t:this.shape_378},{t:this.shape_377},{t:this.shape_376},{t:this.shape_375},{t:this.shape_374},{t:this.shape_373},{t:this.shape_372}]},40).to({state:[]},90).wait(29));

	// Layer 1
	this.shape_454 = new cjs.Shape();
	this.shape_454.graphics.lf(["#FFFFFF","#E4F3FC"],[0,1],0,-67.3,0,67.4).s().p("AuDKhIAA1BIcHAAIAAVBg");
	this.shape_454.setTransform(198.9,534.6,1.155,1.155);
	this.shape_454._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_454).wait(101).to({_off:false},0).to({_off:true},180).wait(29));

	// bgn
	this.shape_455 = new cjs.Shape();
	this.shape_455.graphics.lf(["#FFFFFF","#F0F8FD"],[0,1],53.1,-93,53.1,41.6).s().p("AlvmAILVAEIAKE5IraHEg");
	this.shape_455.setTransform(145.3,222.7,1.045,1.045);

	this.shape_456 = new cjs.Shape();
	this.shape_456.graphics.f("#FFFFFF").s().p("EgDFA3vI8BAAIgqAAIAAiRIAAgGIAAgkIAA9SIAAg5IAAiRIAAgwIAA3BIAAgVIAA9sIAA2UIA+AAMA+jAAAIAACMMAAABKsIAAAtIAAPZIAASfIAAAAg");
	this.shape_456.setTransform(189.3,351);

	this.shape_457 = new cjs.Shape();
	this.shape_457.graphics.f("#FFFFFF").s().p("EgfGA3vIgqAAMAAAhvdIA+AAMA+jAAAIAACMMAAABtRIAAAAg");
	this.shape_457.setTransform(189.3,351);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_456},{t:this.shape_455}]},151).to({state:[{t:this.shape_457},{t:this.shape_455}]},129).to({state:[]},1).wait(29));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(188.2,345.8,398.7,713.4);
// library properties:
lib.properties = {
	id: '5A89F0CDB22C46FFB4C70DEB92822DC9',
	width: 388,
	height: 700,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['5A89F0CDB22C46FFB4C70DEB92822DC9'] = {
	getStage: function() { return exportRoot.getStage(); },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}



})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;