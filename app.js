const FOOD_DB = [
{"name":"鸡胸肉","name_en":"Chicken breast, meat only, raw","cal":120,"pro":22.5,"carb":0.0,"fat":2.6,"source":"USDA"},
{"name":"鸡腿肉","name_en":"Chicken, thigh, meat only, raw","cal":119,"pro":19.5,"carb":0.0,"fat":4.0,"source":"USDA"},
{"name":"鸡翅","name_en":"Chicken, wing, meat only, raw","cal":126,"pro":21.8,"carb":0.0,"fat":3.7,"source":"USDA"},
{"name":"鸡棒腿","name_en":"Chicken, drumstick, meat only, raw","cal":111,"pro":20.4,"carb":0.0,"fat":2.8,"source":"USDA"},
{"name":"猪里脊","name_en":"Pork, fresh, loin, tenderloin, meat only, raw","cal":120,"pro":22.1,"carb":0.0,"fat":3.0,"source":"USDA"},
{"name":"五花肉","name_en":"Pork, fresh, belly, raw","cal":518,"pro":9.3,"carb":0.0,"fat":53.0,"source":"USDA"},
{"name":"猪梅花肉","name_en":"Pork, fresh, shoulder, blade, meat only, raw","cal":137,"pro":20.4,"carb":0.0,"fat":5.6,"source":"USDA"},
{"name":"牛里脊","name_en":"Beef, tenderloin, meat only, raw","cal":138,"pro":21.9,"carb":0.0,"fat":4.9,"source":"USDA"},
{"name":"肉眼牛排","name_en":"Beef, ribeye cap steak, meat only, raw","cal":164,"pro":21.8,"carb":0.0,"fat":7.9,"source":"USDA"},
{"name":"瘦牛肉碎","name_en":"Beef, ground, 93% lean / 7% fat, raw","cal":150,"pro":21.4,"carb":0.0,"fat":6.6,"source":"USDA"},
{"name":"羊肉","name_en":"Lamb, domestic, loin, meat only, raw","cal":135,"pro":20.3,"carb":0.0,"fat":5.4,"source":"USDA"},
{"name":"火鸡胸肉","name_en":"Turkey, breast, meat only, raw","cal":114,"pro":23.7,"carb":0.0,"fat":1.5,"source":"USDA"},
{"name":"大西洋三文鱼","name_en":"Fish, salmon, Atlantic, wild, raw","cal":142,"pro":19.8,"carb":0.0,"fat":6.3,"source":"USDA"},
{"name":"黄鳍金枪鱼","name_en":"Fish, tuna, yellowfin, raw","cal":109,"pro":24.4,"carb":0.0,"fat":0.5,"source":"USDA"},
{"name":"太平洋白虾","name_en":"Crustaceans, shrimp, mixed species, raw","cal":85,"pro":20.1,"carb":0.0,"fat":0.5,"source":"USDA"},
{"name":"太平洋鳕鱼","name_en":"Fish, cod, Pacific, raw","cal":82,"pro":17.9,"carb":0.0,"fat":0.6,"source":"USDA"},
{"name":"罗非鱼","name_en":"Fish, tilapia, raw","cal":96,"pro":20.1,"carb":0.0,"fat":1.7,"source":"USDA"},
{"name":"大西洋沙丁鱼","name_en":"Fish, sardine, Atlantic, raw","cal":124,"pro":19.6,"carb":0.0,"fat":4.5,"source":"USDA"},
{"name":"全蛋","name_en":"Egg, whole, raw","cal":143,"pro":12.6,"carb":0.7,"fat":9.5,"source":"USDA"},
{"name":"蛋白","name_en":"Egg, white, raw","cal":52,"pro":10.9,"carb":0.7,"fat":0.2,"source":"USDA"},
{"name":"蛋黄","name_en":"Egg, yolk, raw","cal":322,"pro":15.9,"carb":3.6,"fat":26.5,"source":"USDA"},
{"name":"全脂牛奶","name_en":"Milk, whole, 3.25% milkfat","cal":61,"pro":3.2,"carb":4.8,"fat":3.3,"source":"USDA"},
{"name":"2%低脂牛奶","name_en":"Milk, reduced fat, 2% milkfat","cal":50,"pro":3.3,"carb":4.8,"fat":2.0,"source":"USDA"},
{"name":"脱脂希腊酸奶","name_en":"Yogurt, Greek, plain, nonfat","cal":59,"pro":10.2,"carb":3.6,"fat":0.4,"source":"USDA"},
{"name":"切达奶酪","name_en":"Cheese, cheddar","cal":403,"pro":22.9,"carb":3.4,"fat":33.3,"source":"USDA"},
{"name":"马苏里拉奶酪","name_en":"Cheese, mozzarella, whole milk","cal":300,"pro":22.2,"carb":2.4,"fat":22.4,"source":"USDA"},
{"name":"茅屋奶酪","name_en":"Cheese, cottage, lowfat, 2% milkfat","cal":81,"pro":10.4,"carb":4.3,"fat":2.3,"source":"USDA"},
{"name":"白米（生）","name_en":"Rice, white, long-grain, regular, raw","cal":365,"pro":7.1,"carb":80.0,"fat":0.7,"source":"USDA"},
{"name":"白米饭（熟）","name_en":"Rice, white, long-grain, regular, cooked","cal":130,"pro":2.7,"carb":28.2,"fat":0.3,"source":"USDA"},
{"name":"糙米（生）","name_en":"Rice, brown, long-grain, raw","cal":370,"pro":7.9,"carb":77.2,"fat":2.9,"source":"USDA"},
{"name":"糙米饭（熟）","name_en":"Rice, brown, long-grain, cooked","cal":123,"pro":2.7,"carb":25.6,"fat":1.0,"source":"USDA"},
{"name":"燕麦片（生）","name_en":"Oats, raw","cal":389,"pro":16.9,"carb":66.3,"fat":6.9,"source":"USDA"},
{"name":"全麦面包","name_en":"Bread, whole-wheat, commercially prepared","cal":252,"pro":12.5,"carb":42.7,"fat":3.5,"source":"USDA"},
{"name":"白面包","name_en":"Bread, white, commercially prepared","cal":265,"pro":9.0,"carb":49.3,"fat":3.2,"source":"USDA"},
{"name":"意大利面（生）","name_en":"Pasta, dry, unenriched","cal":371,"pro":13.0,"carb":74.7,"fat":1.5,"source":"USDA"},
{"name":"意大利面（熟）","name_en":"Pasta, cooked, unenriched, without added salt","cal":158,"pro":5.8,"carb":30.9,"fat":0.9,"source":"USDA"},
{"name":"藜麦（生）","name_en":"Quinoa, uncooked","cal":368,"pro":14.1,"carb":64.2,"fat":6.1,"source":"USDA"},
{"name":"土豆（带皮生）","name_en":"Potatoes, flesh and skin, raw","cal":77,"pro":2.0,"carb":17.4,"fat":0.1,"source":"USDA"},
{"name":"红薯（生）","name_en":"Sweet potato, raw, unprepared","cal":86,"pro":1.6,"carb":20.1,"fat":0.1,"source":"USDA"},
{"name":"甜玉米","name_en":"Corn, sweet, yellow, raw","cal":86,"pro":3.2,"carb":19.0,"fat":1.2,"source":"USDA"},
{"name":"西兰花","name_en":"Broccoli, raw","cal":34,"pro":2.8,"carb":6.6,"fat":0.4,"source":"USDA"},
{"name":"菠菜","name_en":"Spinach, raw","cal":23,"pro":2.9,"carb":3.6,"fat":0.4,"source":"USDA"},
{"name":"生菜","name_en":"Lettuce, cos or romaine, raw","cal":17,"pro":1.2,"carb":3.3,"fat":0.3,"source":"USDA"},
{"name":"羽衣甘蓝","name_en":"Kale, raw","cal":43,"pro":2.9,"carb":8.8,"fat":0.9,"source":"USDA"},
{"name":"白菜","name_en":"Cabbage, chinese (pak-choi), raw","cal":13,"pro":1.5,"carb":2.2,"fat":0.2,"source":"USDA"},
{"name":"黄瓜","name_en":"Cucumber, with peel, raw","cal":15,"pro":0.7,"carb":3.6,"fat":0.1,"source":"USDA"},
{"name":"西红柿","name_en":"Tomatoes, red, ripe, raw","cal":18,"pro":0.9,"carb":3.9,"fat":0.2,"source":"USDA"},
{"name":"胡萝卜","name_en":"Carrots, raw","cal":41,"pro":0.9,"carb":9.6,"fat":0.2,"source":"USDA"},
{"name":"青椒","name_en":"Pepper, sweet, green, raw","cal":20,"pro":0.9,"carb":4.6,"fat":0.2,"source":"USDA"},
{"name":"红椒","name_en":"Pepper, sweet, red, raw","cal":31,"pro":1.0,"carb":6.0,"fat":0.3,"source":"USDA"},
{"name":"洋葱","name_en":"Onions, raw","cal":40,"pro":1.1,"carb":9.3,"fat":0.1,"source":"USDA"},
{"name":"大蒜","name_en":"Garlic, raw","cal":149,"pro":6.4,"carb":33.1,"fat":0.5,"source":"USDA"},
{"name":"白菇","name_en":"Mushrooms, white, raw","cal":22,"pro":3.1,"carb":3.3,"fat":0.3,"source":"USDA"},
{"name":"香菇","name_en":"Mushrooms, shiitake, raw","cal":34,"pro":2.2,"carb":6.8,"fat":0.5,"source":"USDA"},
{"name":"芦笋","name_en":"Asparagus, raw","cal":20,"pro":2.2,"carb":3.9,"fat":0.1,"source":"USDA"},
{"name":"西葫芦","name_en":"Squash, summer, zucchini, raw","cal":17,"pro":1.2,"carb":3.1,"fat":0.3,"source":"USDA"},
{"name":"茄子","name_en":"Eggplant, raw","cal":25,"pro":1.0,"carb":5.9,"fat":0.2,"source":"USDA"},
{"name":"芹菜","name_en":"Celery, raw","cal":14,"pro":0.7,"carb":3.0,"fat":0.2,"source":"USDA"},
{"name":"菜花","name_en":"Cauliflower, raw","cal":25,"pro":1.9,"carb":5.0,"fat":0.3,"source":"USDA"},
{"name":"四季豆","name_en":"Beans, snap, green, raw","cal":31,"pro":1.8,"carb":7.1,"fat":0.2,"source":"USDA"},
{"name":"抱子甘蓝","name_en":"Brussels sprouts, raw","cal":43,"pro":3.4,"carb":9.0,"fat":0.3,"source":"USDA"},
{"name":"秋葵","name_en":"Okra, raw","cal":33,"pro":1.9,"carb":7.5,"fat":0.2,"source":"USDA"},
{"name":"南瓜","name_en":"Pumpkin, raw","cal":26,"pro":1.0,"carb":6.5,"fat":0.1,"source":"USDA"},
{"name":"白萝卜","name_en":"Radishes, oriental, raw","cal":18,"pro":0.6,"carb":4.1,"fat":0.1,"source":"USDA"},
{"name":"卷心菜","name_en":"Cabbage, raw","cal":25,"pro":1.3,"carb":5.8,"fat":0.1,"source":"USDA"},
{"name":"韭菜","name_en":"Chives, raw","cal":30,"pro":3.3,"carb":4.4,"fat":0.7,"source":"USDA"},
{"name":"豆芽","name_en":"Mung bean sprouts, raw","cal":30,"pro":3.0,"carb":5.9,"fat":0.2,"source":"USDA"},
{"name":"苦瓜","name_en":"Balsam-pear, pods, raw","cal":17,"pro":1.0,"carb":3.7,"fat":0.2,"source":"USDA"},
{"name":"冬瓜","name_en":"Gourd, white-flowered, raw","cal":14,"pro":0.6,"carb":3.4,"fat":0.0,"source":"USDA"},
{"name":"丝瓜","name_en":"Gourd, dishcloth, raw","cal":20,"pro":1.2,"carb":4.3,"fat":0.2,"source":"USDA"},
{"name":"苹果","name_en":"Apples, with skin, raw","cal":52,"pro":0.3,"carb":13.8,"fat":0.2,"source":"USDA"},
{"name":"草莓","name_en":"Strawberries, raw","cal":32,"pro":0.7,"carb":7.7,"fat":0.3,"source":"USDA"},
{"name":"蓝莓","name_en":"Blueberries, raw","cal":57,"pro":0.7,"carb":14.5,"fat":0.3,"source":"USDA"},
{"name":"葡萄柚","name_en":"Grapefruit, raw","cal":42,"pro":0.8,"carb":10.7,"fat":0.1,"source":"USDA"},
{"name":"樱桃","name_en":"Cherries, sweet, raw","cal":63,"pro":1.1,"carb":16.0,"fat":0.2,"source":"USDA"},
{"name":"李子","name_en":"Plums, raw","cal":46,"pro":0.7,"carb":11.4,"fat":0.3,"source":"USDA"},
{"name":"杏","name_en":"Apricots, raw","cal":48,"pro":1.4,"carb":11.1,"fat":0.4,"source":"USDA"},
{"name":"树莓","name_en":"Raspberries, raw","cal":52,"pro":1.2,"carb":11.9,"fat":0.7,"source":"USDA"},
{"name":"黑莓","name_en":"Blackberries, raw","cal":43,"pro":1.4,"carb":9.6,"fat":0.5,"source":"USDA"},
{"name":"石榴","name_en":"Pomegranates, raw","cal":83,"pro":1.7,"carb":18.7,"fat":1.2,"source":"USDA"},
{"name":"无花果","name_en":"Figs, raw","cal":74,"pro":0.8,"carb":19.2,"fat":0.3,"source":"USDA"},
{"name":"椰子肉","name_en":"Coconut meat, raw","cal":354,"pro":3.3,"carb":15.2,"fat":33.5,"source":"USDA"},
{"name":"木瓜","name_en":"Papayas, raw","cal":43,"pro":0.5,"carb":10.8,"fat":0.3,"source":"USDA"},
{"name":"西瓜","name_en":"Watermelon, raw","cal":30,"pro":0.6,"carb":7.6,"fat":0.2,"source":"USDA"},
{"name":"桃子","name_en":"Peaches, yellow, raw","cal":42,"pro":0.9,"carb":10.1,"fat":0.3,"source":"USDA"},
{"name":"梨","name_en":"Pears, raw","cal":57,"pro":0.4,"carb":15.2,"fat":0.1,"source":"USDA"},
{"name":"菠萝","name_en":"Pineapple, raw","cal":50,"pro":0.5,"carb":13.1,"fat":0.1,"source":"USDA"},
{"name":"芒果","name_en":"Mangos, raw","cal":60,"pro":0.8,"carb":15.0,"fat":0.4,"source":"USDA"},
{"name":"猕猴桃","name_en":"Kiwifruit, green, raw","cal":61,"pro":1.1,"carb":14.7,"fat":0.5,"source":"USDA"},
{"name":"柠檬","name_en":"Lemons, raw, without peel","cal":29,"pro":1.1,"carb":9.3,"fat":0.3,"source":"USDA"},
{"name":"哈密瓜","name_en":"Melons, cantaloupe, raw","cal":34,"pro":0.8,"carb":8.2,"fat":0.2,"source":"USDA"},
{"name":"大杏仁","name_en":"Nuts, almonds","cal":579,"pro":21.2,"carb":21.7,"fat":50.0,"source":"USDA"},
{"name":"核桃","name_en":"Nuts, walnuts, English","cal":654,"pro":15.2,"carb":13.7,"fat":65.2,"source":"USDA"},
{"name":"花生","name_en":"Peanuts, raw","cal":567,"pro":25.8,"carb":16.1,"fat":49.2,"source":"USDA"},
{"name":"纯花生酱","name_en":"Peanut butter, smooth, without salt","cal":588,"pro":25.1,"carb":20.0,"fat":50.4,"source":"USDA"},
{"name":"橄榄油","name_en":"Oil, olive, salad or cooking","cal":884,"pro":0.0,"carb":0.0,"fat":100.0,"source":"USDA"},
{"name":"椰子油","name_en":"Oil, coconut","cal":892,"pro":0.0,"carb":0.0,"fat":99.1,"source":"USDA"},
{"name":"牛油果油","name_en":"Oil, avocado","cal":884,"pro":0.0,"carb":0.0,"fat":100.0,"source":"USDA"},
{"name":"黄油","name_en":"Butter, without salt","cal":717,"pro":0.9,"carb":0.1,"fat":81.1,"source":"USDA"},
{"name":"菜籽油","name_en":"Oil, canola","cal":884,"pro":0.0,"carb":0.0,"fat":100.0,"source":"USDA"},
{"name":"猪油","name_en":"Lard","cal":902,"pro":0.0,"carb":0.0,"fat":100.0,"source":"USDA"},
{"name":"黑豆","name_en":"Beans, black, mature seeds, raw","cal":341,"pro":21.6,"carb":62.4,"fat":1.4,"source":"USDA"},
{"name":"鹰嘴豆","name_en":"Chickpeas, mature seeds, raw","cal":378,"pro":20.5,"carb":63.0,"fat":6.0,"source":"USDA"},
{"name":"小扁豆","name_en":"Lentils, raw","cal":352,"pro":24.6,"carb":63.4,"fat":1.1,"source":"USDA"},
{"name":"传统豆腐","name_en":"Tofu, firm, prepared with calcium sulfate","cal":83,"pro":10.0,"carb":1.2,"fat":4.8,"source":"USDA"},
{"name":"毛豆","name_en":"Edamame, frozen, unprepared","cal":109,"pro":11.2,"carb":8.7,"fat":4.6,"source":"USDA"},
{"name":"原味豆浆","name_en":"Soymilk, original, unfortified","cal":54,"pro":2.9,"carb":6.3,"fat":1.9,"source":"USDA"},
{"name":"丝绢豆腐","name_en":"Tofu, silken","cal":55,"pro":4.8,"carb":1.9,"fat":2.7,"source":"USDA"},
{"name":"腐竹（干）","name_en":"Tofu skin, dried","cal":460,"pro":45.0,"carb":20.0,"fat":22.0,"source":"USDA"},
{"name":"纳豆","name_en":"Natto, fermented soybeans","cal":211,"pro":19.4,"carb":12.7,"fat":11.0,"source":"USDA"},
{"name":"味噌酱","name_en":"Miso","cal":198,"pro":12.8,"carb":25.4,"fat":6.0,"source":"USDA"},
{"name":"天贝","name_en":"Tempeh","cal":192,"pro":20.3,"carb":7.6,"fat":10.8,"source":"USDA"},
{"name":"红腰豆","name_en":"Beans, kidney, red, mature seeds, raw","cal":333,"pro":23.6,"carb":60.0,"fat":0.8,"source":"USDA"},
{"name":"绿豆","name_en":"Mung beans, mature seeds, raw","cal":347,"pro":23.9,"carb":62.6,"fat":1.2,"source":"USDA"},
{"name":"黄豆","name_en":"Soybeans, mature seeds, raw","cal":446,"pro":36.5,"carb":30.2,"fat":19.9,"source":"USDA"},
{"name":"乳清蛋白粉","name_en":"Whey Protein Powder","cal":385,"pro":76.9,"carb":7.7,"fat":5.8,"source":"USDA"},
{"name":"酪蛋白粉","name_en":"Casein Protein Powder","cal":367,"pro":83.3,"carb":3.3,"fat":1.7,"source":"USDA"},
{"name":"浓缩乳清蛋白（80%）","name_en":"Whey protein concentrate 80%","cal":390,"pro":80.0,"carb":6.0,"fat":5.0,"source":"USDA"},
{"name":"大豆分离蛋白粉","name_en":"Soy protein isolate powder","cal":335,"pro":88.0,"carb":0.0,"fat":1.0,"source":"USDA"},
{"name":"豌豆蛋白粉","name_en":"Pea protein isolate powder","cal":380,"pro":80.0,"carb":2.0,"fat":7.0,"source":"USDA"},
{"name":"胶原蛋白肽粉","name_en":"Collagen hydrolysate powder","cal":360,"pro":90.0,"carb":0.0,"fat":0.0,"source":"USDA"},
{"name":"一水肌酸粉","name_en":"Creatine monohydrate powder","cal":0,"pro":0.0,"carb":0.0,"fat":0.0,"source":"USDA"},
{"name":"支链氨基酸粉","name_en":"BCAA powder","cal":0,"pro":0.0,"carb":0.0,"fat":0.0,"source":"USDA"},
{"name":"左旋肉碱","name_en":"L-carnitine powder","cal":0,"pro":0.0,"carb":0.0,"fat":0.0,"source":"USDA"},
{"name":"谷氨酰胺","name_en":"L-glutamine powder","cal":0,"pro":0.0,"carb":0.0,"fat":0.0,"source":"USDA"},
{"name":"螺旋藻粉","name_en":"Spirulina, dried","cal":290,"pro":57.5,"carb":23.9,"fat":7.7,"source":"USDA"},
{"name":"无水咖啡因","name_en":"Caffeine anhydrous powder","cal":0,"pro":0.0,"carb":0.0,"fat":0.0,"source":"USDA"},
{"name":"生抽","name_en":"Soy sauce, light","cal":60,"pro":10.5,"carb":5.6,"fat":0.1,"source":"USDA"},
{"name":"老抽","name_en":"Soy sauce, dark","cal":68,"pro":7.0,"carb":10.0,"fat":0.0,"source":"USDA"},
{"name":"蚝油","name_en":"Sauce, oyster, ready-to-serve","cal":51,"pro":1.4,"carb":10.9,"fat":0.3,"source":"USDA"},
{"name":"芝麻油","name_en":"Oil, sesame, salad or cooking","cal":884,"pro":0.0,"carb":0.0,"fat":100.0,"source":"USDA"},
{"name":"米醋","name_en":"Vinegar, rice","cal":0,"pro":0.0,"carb":0.0,"fat":0.0,"source":"USDA"},
{"name":"玉米淀粉","name_en":"Cornstarch","cal":381,"pro":0.3,"carb":91.3,"fat":0.1,"source":"USDA"},
{"name":"豆瓣酱","name_en":"Doubanjiang, fermented bean paste","cal":127,"pro":9.0,"carb":12.0,"fat":4.5,"source":"USDA"},
{"name":"芝麻酱","name_en":"Tahini, sesame butter","cal":595,"pro":17.0,"carb":21.2,"fat":53.8,"source":"USDA"},
{"name":"白砂糖","name_en":"Sugars, granulated","cal":387,"pro":0.0,"carb":100.0,"fat":0.0,"source":"USDA"},
{"name":"蜂蜜","name_en":"Honey","cal":304,"pro":0.3,"carb":82.4,"fat":0.0,"source":"USDA"},
{"name":"枫糖浆","name_en":"Syrups, maple","cal":260,"pro":0.0,"carb":67.0,"fat":0.1,"source":"USDA"},
{"name":"生姜","name_en":"Ginger root, raw","cal":80,"pro":1.8,"carb":17.8,"fat":0.8,"source":"USDA"},
{"name":"加拿大培根","name_en":"Pork, cured, back bacon, grilled","cal":154,"pro":20.8,"carb":0.0,"fat":7.2,"source":"CNF"},
{"name":"豌豆粉培根","name_en":"Peameal bacon, raw","cal":118,"pro":17.6,"carb":1.2,"fat":4.7,"source":"CNF"},
{"name":"加拿大枫糖","name_en":"Maple sugar","cal":354,"pro":0.0,"carb":90.0,"fat":0.0,"source":"CNF"},
{"name":"Tim Hortons 黑咖啡","name_en":"Tim Hortons, Black Coffee","cal":0,"pro":0.0,"carb":0.0,"fat":0.0,"source":"CNF"},
{"name":"Tim Hortons 冰卡布奇诺","name_en":"Tim Hortons, Iced Capp, Medium with cream","cal":122,"pro":0.9,"carb":14.4,"fat":6.9,"source":"CNF"},
{"name":"A&W 经典汉堡","name_en":"A&W, Teen Burger","cal":220,"pro":11.0,"carb":15.0,"fat":13.0,"source":"CNF"},
{"name":"麦当劳经典汉堡","name_en":"McDonald's, Hamburger","cal":254,"pro":13.1,"carb":30.2,"fat":8.7,"source":"USDA"},
{"name":"麦当劳巨无霸","name_en":"McDonald's, Big Mac","cal":257,"pro":11.8,"carb":21.8,"fat":13.6,"source":"USDA"},
{"name":"麦当劳麦乐鸡","name_en":"McDonald's, Chicken McNuggets","cal":296,"pro":15.3,"carb":17.8,"fat":18.2,"source":"USDA"},
{"name":"麦当劳大薯条","name_en":"McDonald's, French Fries","cal":321,"pro":3.4,"carb":39.2,"fat":16.1,"source":"USDA"},
{"name":"麦当劳吉士蛋麦满分","name_en":"McDonald's, Egg McMuffin","cal":235,"pro":13.3,"carb":21.1,"fat":10.0,"source":"USDA"},
{"name":"肯德基原味鸡胸","name_en":"KFC, Fried Chicken, Original Recipe, Breast","cal":187,"pro":26.8,"carb":2.5,"fat":7.6,"source":"USDA"},
{"name":"赛百味火鸡三明治","name_en":"Subway, turkey breast sub on white bread","cal":135,"pro":9.2,"carb":20.2,"fat":2.0,"source":"USDA"},
{"name":"汉堡王皇堡","name_en":"Burger King, Whopper Sandwich","cal":234,"pro":10.3,"carb":21.2,"fat":12.1,"source":"USDA"},
{"name":"鸡肝","name_en":"Chicken, liver, raw","cal":116,"pro":16.9,"carb":0.7,"fat":4.8,"source":"USDA"},
{"name":"猪肝","name_en":"Pork, fresh, liver, raw","cal":134,"pro":21.4,"carb":2.5,"fat":3.6,"source":"USDA"},
{"name":"牛肝","name_en":"Beef, liver, raw","cal":135,"pro":20.4,"carb":3.9,"fat":3.6,"source":"USDA"},
{"name":"鸡胗","name_en":"Chicken, gizzard, raw","cal":94,"pro":17.3,"carb":0.0,"fat":2.1,"source":"USDA"},
{"name":"鸡心","name_en":"Chicken, heart, raw","cal":153,"pro":15.6,"carb":0.0,"fat":9.3,"source":"USDA"},
{"name":"牛百叶","name_en":"Beef, tripe, raw","cal":85,"pro":12.1,"carb":0.0,"fat":3.7,"source":"USDA"},
{"name":"牛腱子肉","name_en":"Beef, shank crosscuts, meat only, raw","cal":125,"pro":21.8,"carb":0.0,"fat":3.6,"source":"USDA"},
{"name":"牛腩","name_en":"Beef, plate, meat only, raw","cal":210,"pro":18.0,"carb":0.0,"fat":15.0,"source":"USDA"},
{"name":"牛外脊","name_en":"Beef, top sirloin, steak, meat only, raw","cal":129,"pro":22.3,"carb":0.0,"fat":3.9,"source":"USDA"},
{"name":"牛胸肉","name_en":"Beef, brisket, flat half, meat only, raw","cal":153,"pro":21.5,"carb":0.0,"fat":6.8,"source":"USDA"},
{"name":"猪排骨","name_en":"Pork, fresh, ribs, back, meat only, raw","cal":181,"pro":19.4,"carb":0.0,"fat":10.8,"source":"USDA"},
{"name":"猪后腿肉","name_en":"Pork, fresh, leg, meat only, raw","cal":125,"pro":21.4,"carb":0.0,"fat":3.8,"source":"USDA"},
{"name":"山羊肉","name_en":"Goat, meat, raw","cal":109,"pro":20.6,"carb":0.0,"fat":2.3,"source":"USDA"},
{"name":"鹿肉","name_en":"Game meat, venison, loin, raw","cal":120,"pro":23.0,"carb":0.0,"fat":2.4,"source":"USDA"},
{"name":"鸭胸肉","name_en":"Duck, breast, meat only, raw","cal":123,"pro":19.9,"carb":0.0,"fat":4.3,"source":"USDA"},
{"name":"火鸡腿肉","name_en":"Turkey, drumstick, meat only, raw","cal":108,"pro":20.6,"carb":0.0,"fat":2.4,"source":"USDA"},
{"name":"虹鳟鱼","name_en":"Fish, trout, rainbow, wild, raw","cal":119,"pro":20.5,"carb":0.0,"fat":3.5,"source":"USDA"},
{"name":"大比目鱼","name_en":"Fish, halibut, Atlantic and Pacific, raw","cal":91,"pro":18.6,"carb":0.0,"fat":1.3,"source":"USDA"},
{"name":"黑线鳕","name_en":"Fish, haddock, raw","cal":74,"pro":16.3,"carb":0.0,"fat":0.5,"source":"USDA"},
{"name":"鲭鱼","name_en":"Fish, mackerel, Atlantic, raw","cal":205,"pro":18.6,"carb":0.0,"fat":13.9,"source":"USDA"},
{"name":"鳗鱼","name_en":"Fish, eel, mixed species, raw","cal":184,"pro":18.4,"carb":0.0,"fat":11.7,"source":"USDA"},
{"name":"草鱼","name_en":"Fish, carp, grass, raw","cal":112,"pro":18.0,"carb":0.0,"fat":4.1,"source":"USDA"},
{"name":"鲫鱼","name_en":"Fish, carp, crucian, raw","cal":87,"pro":17.0,"carb":0.0,"fat":1.8,"source":"USDA"},
{"name":"鲈鱼","name_en":"Fish, perch, mixed species, raw","cal":91,"pro":18.7,"carb":0.0,"fat":1.2,"source":"USDA"},
{"name":"龙虾","name_en":"Crustaceans, lobster, northern, raw","cal":77,"pro":16.5,"carb":0.0,"fat":0.8,"source":"USDA"},
{"name":"珍宝蟹","name_en":"Crustaceans, crab, dungeness, raw","cal":86,"pro":17.4,"carb":0.0,"fat":1.0,"source":"USDA"},
{"name":"扇贝","name_en":"Mollusks, scallop, mixed species, raw","cal":69,"pro":12.1,"carb":2.4,"fat":0.5,"source":"USDA"},
{"name":"章鱼","name_en":"Mollusks, octopus, common, raw","cal":82,"pro":14.9,"carb":2.2,"fat":1.0,"source":"USDA"},
{"name":"鹌鹑蛋","name_en":"Egg, quail, whole, raw","cal":158,"pro":13.1,"carb":0.4,"fat":11.1,"source":"USDA"},
{"name":"鸭蛋","name_en":"Egg, duck, whole, raw","cal":185,"pro":12.8,"carb":1.5,"fat":13.8,"source":"USDA"},
{"name":"全脂希腊酸奶","name_en":"Yogurt, Greek, plain, whole milk","cal":97,"pro":9.0,"carb":4.0,"fat":5.0,"source":"USDA"},
{"name":"2%希腊酸奶","name_en":"Yogurt, Greek, plain, 2% fat","cal":73,"pro":9.0,"carb":4.0,"fat":2.0,"source":"USDA"},
{"name":"脱脂牛奶","name_en":"Milk, nonfat, fluid","cal":35,"pro":3.4,"carb":5.0,"fat":0.1,"source":"USDA"},
{"name":"山羊奶","name_en":"Milk, goat, fluid","cal":69,"pro":3.6,"carb":4.5,"fat":4.1,"source":"USDA"},
{"name":"重奶油","name_en":"Cream, fluid, heavy whipping","cal":340,"pro":2.8,"carb":2.8,"fat":36.1,"source":"USDA"},
{"name":"帕尔马干酪","name_en":"Cheese, parmesan, grated","cal":420,"pro":35.8,"carb":13.9,"fat":25.8,"source":"USDA"},
{"name":"瑞士奶酪","name_en":"Cheese, swiss","cal":393,"pro":27.0,"carb":1.4,"fat":31.0,"source":"USDA"},
{"name":"菲达奶酪","name_en":"Cheese, feta","cal":264,"pro":14.2,"carb":4.1,"fat":21.3,"source":"USDA"},
{"name":"奶油奶酪","name_en":"Cheese, cream","cal":350,"pro":6.2,"carb":5.5,"fat":34.4,"source":"USDA"},
{"name":"藜麦（熟）","name_en":"Quinoa, cooked","cal":120,"pro":4.4,"carb":21.3,"fat":1.9,"source":"USDA"},
{"name":"黑麦面包","name_en":"Bread, rye","cal":259,"pro":8.5,"carb":48.3,"fat":3.3,"source":"USDA"},
{"name":"贝果面包","name_en":"Bagels, plain","cal":250,"pro":10.1,"carb":48.9,"fat":1.5,"source":"USDA"},
{"name":"全麦意面（生）","name_en":"Pasta, whole-wheat, dry","cal":348,"pro":14.2,"carb":74.8,"fat":1.5,"source":"USDA"},
{"name":"全麦意面（熟）","name_en":"Pasta, whole-wheat, cooked","cal":124,"pro":5.3,"carb":26.5,"fat":0.5,"source":"USDA"},
{"name":"乌冬面条（熟）","name_en":"Noodles, udon, cooked","cal":101,"pro":2.5,"carb":21.4,"fat":0.3,"source":"USDA"},
{"name":"米粉（熟）","name_en":"Rice noodles, cooked","cal":108,"pro":1.8,"carb":24.0,"fat":0.2,"source":"USDA"},
{"name":"红薯（熟）","name_en":"Sweet potato, cooked, baked in skin","cal":90,"pro":2.0,"carb":20.7,"fat":0.2,"source":"USDA"},
{"name":"藕","name_en":"Lotus root, raw","cal":74,"pro":2.6,"carb":17.2,"fat":0.1,"source":"USDA"},
{"name":"竹笋","name_en":"Bamboo shoots, raw","cal":27,"pro":2.6,"carb":5.2,"fat":0.3,"source":"USDA"},
{"name":"金针菇","name_en":"Mushrooms, enoki, raw","cal":37,"pro":2.7,"carb":7.8,"fat":0.3,"source":"USDA"},
{"name":"平菇","name_en":"Mushrooms, oyster, raw","cal":33,"pro":3.3,"carb":6.1,"fat":0.4,"source":"USDA"},
{"name":"红甜菜根","name_en":"Beets, raw","cal":43,"pro":1.6,"carb":9.6,"fat":0.2,"source":"USDA"},
{"name":"海带（鲜）","name_en":"Seaweed, kelp, raw","cal":43,"pro":1.7,"carb":9.6,"fat":0.6,"source":"USDA"},
{"name":"紫菜（干）","name_en":"Seaweed, laver, dried","cal":305,"pro":35.0,"carb":40.0,"fat":1.5,"source":"USDA"},
{"name":"魔芋丝","name_en":"Konjac noodles, shirataki, wet","cal":10,"pro":0.1,"carb":2.3,"fat":0.0,"source":"USDA"},
{"name":"空心菜","name_en":"Water spinach, raw","cal":19,"pro":2.6,"carb":3.1,"fat":0.2,"source":"USDA"},
{"name":"香菜","name_en":"Coriander, cilantro leaves, raw","cal":23,"pro":2.1,"carb":3.7,"fat":0.5,"source":"USDA"},
{"name":"荷兰豆","name_en":"Peas, edible-podded, raw","cal":42,"pro":2.8,"carb":7.5,"fat":0.2,"source":"USDA"},
{"name":"青豆仁","name_en":"Peas, green, raw","cal":81,"pro":5.4,"carb":14.5,"fat":0.4,"source":"USDA"},
{"name":"枸杞（干）","name_en":"Goji berries, dried","cal":349,"pro":14.3,"carb":77.1,"fat":0.4,"source":"USDA"},
{"name":"葡萄干","name_en":"Raisins, dark, seedless","cal":299,"pro":3.3,"carb":79.3,"fat":0.5,"source":"USDA"},
{"name":"大枣","name_en":"Dates, medjool","cal":277,"pro":1.8,"carb":75.0,"fat":0.2,"source":"USDA"},
{"name":"蔓越莓干","name_en":"Cranberries, dried, sweetened","cal":308,"pro":0.1,"carb":82.8,"fat":1.4,"source":"USDA"},
{"name":"山核桃","name_en":"Nuts, pecans","cal":691,"pro":9.2,"carb":13.9,"fat":72.0,"source":"USDA"},
{"name":"腰果","name_en":"Nuts, cashew nuts, raw","cal":553,"pro":18.2,"carb":30.2,"fat":43.8,"source":"USDA"},
{"name":"榛子","name_en":"Nuts, hazelnuts","cal":628,"pro":15.0,"carb":16.7,"fat":60.8,"source":"USDA"},
{"name":"开心果","name_en":"Nuts, pistachio nuts, raw","cal":560,"pro":20.2,"carb":27.2,"fat":45.3,"source":"USDA"},
{"name":"夏威夷果","name_en":"Nuts, macadamia nuts, raw","cal":718,"pro":7.9,"carb":13.8,"fat":75.8,"source":"USDA"},
{"name":"葵花籽仁","name_en":"Seeds, sunflower seed kernels, dried","cal":584,"pro":20.8,"carb":20.0,"fat":51.5,"source":"USDA"},
{"name":"南瓜籽仁","name_en":"Seeds, pumpkin seed kernels, dried","cal":559,"pro":30.2,"carb":10.7,"fat":49.1,"source":"USDA"},
{"name":"芝麻","name_en":"Seeds, sesame seeds, whole, dried","cal":573,"pro":17.7,"carb":23.4,"fat":49.7,"source":"USDA"},
{"name":"亚麻籽","name_en":"Seeds, flaxseed","cal":534,"pro":18.3,"carb":28.9,"fat":42.2,"source":"USDA"},
{"name":"奇亚籽","name_en":"Seeds, chia, dried","cal":486,"pro":16.5,"carb":42.1,"fat":30.7,"source":"USDA"},
{"name":"大麻籽仁","name_en":"Seeds, hemp seed, hulled","cal":553,"pro":31.6,"carb":8.7,"fat":48.8,"source":"USDA"},
{"name":"松子","name_en":"Nuts, pine nuts, dried","cal":673,"pro":13.7,"carb":13.1,"fat":68.4,"source":"USDA"},
{"name":"无糖可乐","name_en":"Beverages, cola, sugar-free","cal":0,"pro":0.0,"carb":0.1,"fat":0.0,"source":"USDA"},
{"name":"椰子水","name_en":"Beverages, coconut water","cal":19,"pro":0.7,"carb":3.7,"fat":0.2,"source":"USDA"},
{"name":"黑咖啡","name_en":"Beverages, coffee, espresso, brewed","cal":9,"pro":0.1,"carb":1.7,"fat":0.2,"source":"USDA"},
{"name":"燕麦奶（无糖）","name_en":"Oat milk, unsweetened","cal":48,"pro":0.8,"carb":6.4,"fat":2.0,"source":"USDA"},
{"name":"杏仁奶（无糖）","name_en":"Almond milk, unsweetened","cal":15,"pro":0.6,"carb":0.6,"fat":1.1,"source":"USDA"},
{"name":"运动饮料","name_en":"Beverages, sports drink, citrus flavor","cal":25,"pro":0.0,"carb":6.0,"fat":0.0,"source":"USDA"},
{"name":"橙汁（100%）","name_en":"Orange juice, 100%, raw","cal":45,"pro":0.7,"carb":10.4,"fat":0.2,"source":"USDA"},
{"name":"金枪鱼水浸罐头","name_en":"Fish, tuna, light, canned in water, drained","cal":86,"pro":19.4,"carb":0.0,"fat":1.0,"source":"USDA"},
{"name":"粉红三文鱼罐头","name_en":"Fish, salmon, pink, canned, drained","cal":136,"pro":20.4,"carb":0.0,"fat":5.5,"source":"USDA"},
{"name":"午餐肉罐头","name_en":"Pork, canned, luncheon meat, regular","cal":334,"pro":12.7,"carb":2.3,"fat":30.0,"source":"USDA"},
{"name":"风干牛肉干","name_en":"Beef jerky, chopped and formed","cal":410,"pro":33.2,"carb":11.0,"fat":25.6,"source":"USDA"},
{"name":"烟熏火腿片","name_en":"Ham, smoked, cooked, sliced","cal":119,"pro":16.5,"carb":1.5,"fat":5.0,"source":"USDA"},
{"name":"烤火鸡胸肉片","name_en":"Turkey breast, deli, sliced","cal":81,"pro":14.0,"carb":2.3,"fat":1.7,"source":"USDA"},
{"name":"烟熏三文鱼","name_en":"Fish, salmon, Atlantic, smoked","cal":117,"pro":18.3,"carb":0.0,"fat":4.3,"source":"USDA"},
{"name":"鸡胸肉（熟）","name_en":"Chicken, breast, meat only, cooked, roasted","cal":165,"pro":31.0,"carb":0.0,"fat":3.6,"source":"USDA"},
{"name":"鸡腿肉（熟）","name_en":"Chicken, thigh, meat only, cooked, roasted","cal":179,"pro":24.7,"carb":0.0,"fat":8.2,"source":"USDA"},
{"name":"瘦牛肉碎（熟）","name_en":"Beef, ground, 93% lean, cooked","cal":194,"pro":25.5,"carb":0.0,"fat":9.4,"source":"USDA"},
{"name":"猪里脊（熟）","name_en":"Pork, loin, tenderloin, cooked, roasted","cal":143,"pro":26.2,"carb":0.0,"fat":3.5,"source":"USDA"},
{"name":"全蛋（水煮）","name_en":"Egg, whole, boiled, hard-cooked","cal":155,"pro":12.6,"carb":1.1,"fat":10.6,"source":"USDA"},
{"name":"全蛋（煎）","name_en":"Egg, whole, cooked, fried","cal":196,"pro":13.6,"carb":0.8,"fat":14.8,"source":"USDA"},
{"name":"三文鱼（熟）","name_en":"Fish, salmon, Atlantic, farmed, cooked","cal":206,"pro":22.1,"carb":0.0,"fat":12.3,"source":"USDA"},
{"name":"白米饭（冷藏后）","name_en":"Rice, white, cooked, chilled","cal":125,"pro":2.5,"carb":27.0,"fat":0.3,"source":"USDA"},
{"name":"糙米饭（冷藏后）","name_en":"Rice, brown, cooked, chilled","cal":118,"pro":2.6,"carb":24.5,"fat":0.9,"source":"USDA"},
{"name":"番茄沙司","name_en":"Tomato ketchup","cal":101,"pro":1.4,"carb":25.8,"fat":0.1,"source":"USDA"},
{"name":"蛋黄酱","name_en":"Mayonnaise, regular, commercial","cal":680,"pro":1.0,"carb":0.6,"fat":75.0,"source":"USDA"},
{"name":"鹰嘴豆泥酱","name_en":"Hummus, commercial","cal":166,"pro":7.9,"carb":14.3,"fat":9.6,"source":"USDA"},
{"name":"酥油","name_en":"Butter oil, anhydrous, ghee","cal":876,"pro":0.3,"carb":0.0,"fat":99.5,"source":"USDA"},
// ── 按单位计数的食物 ──
{"name":"鸡蛋","name_en":"Egg, whole","cal":143,"pro":12.6,"carb":0.7,"fat":9.5,"source":"USDA","unit":"个","unit_en":"egg","grams_per_unit":56,"sizes":[{"label":"小 42g","grams":42},{"label":"中 49g","grams":49},{"label":"大 56g","grams":56},{"label":"特大 63g","grams":63},{"label":"巨大 70g","grams":70}]},
{"name":"带骨鸡琵琶腿","name_en":"Chicken drumstick, bone-in","cal":111,"pro":20.4,"carb":0.0,"fat":2.8,"source":"USDA","unit":"个","unit_en":"drumstick","grams_per_unit":120,"sizes":[{"label":"小 100g","grams":100},{"label":"标准 120g","grams":120},{"label":"大 160g","grams":160}]},
{"name":"带骨鸡上腿肉","name_en":"Chicken thigh, bone-in","cal":119,"pro":19.5,"carb":0.0,"fat":4.0,"source":"USDA","unit":"个","unit_en":"thigh","grams_per_unit":160,"sizes":[{"label":"小 130g","grams":130},{"label":"中 160g","grams":160},{"label":"大 200g","grams":200}]},
{"name":"无骨鸡上腿肉","name_en":"Chicken thigh, boneless","cal":119,"pro":19.5,"carb":0.0,"fat":4.0,"source":"USDA","unit":"个","unit_en":"thigh","grams_per_unit":110,"sizes":[{"label":"中 110g","grams":110},{"label":"大 140g","grams":140}]},
{"name":"去骨去皮鸡胸肉","name_en":"Chicken breast, boneless skinless","cal":120,"pro":22.5,"carb":0.0,"fat":2.6,"source":"USDA","unit":"块","unit_en":"breast","grams_per_unit":220,"sizes":[{"label":"小 170g","grams":170},{"label":"中 220g","grams":220},{"label":"大 350g","grams":350}]},
{"name":"整鸡翅","name_en":"Chicken wing, whole","cal":126,"pro":21.8,"carb":0.0,"fat":3.7,"source":"USDA","unit":"个","unit_en":"wing","grams_per_unit":90,"sizes":[{"label":"标准 90g","grams":90}]},
{"name":"香蕉","name_en":"Banana","cal":89,"pro":1.1,"carb":22.8,"fat":0.3,"source":"USDA","unit":"根","unit_en":"banana","grams_per_unit":118,"sizes":[{"label":"小 101g","grams":101},{"label":"中 118g","grams":118},{"label":"大 136g","grams":136}]},
{"name":"苹果","name_en":"Apple","cal":52,"pro":0.3,"carb":13.8,"fat":0.2,"source":"USDA","unit":"个","unit_en":"apple","grams_per_unit":182,"sizes":[{"label":"小 149g","grams":149},{"label":"中 182g","grams":182},{"label":"大 223g","grams":223}]},
{"name":"橙子","name_en":"Orange","cal":47,"pro":0.9,"carb":11.8,"fat":0.1,"source":"USDA","unit":"个","unit_en":"orange","grams_per_unit":140,"sizes":[{"label":"小 110g","grams":110},{"label":"中 140g","grams":140},{"label":"大 184g","grams":184}]},
{"name":"切片面包","name_en":"Sliced bread","cal":265,"pro":9.0,"carb":49.3,"fat":3.2,"source":"USDA","unit":"片","unit_en":"slice","grams_per_unit":30,"sizes":[{"label":"薄切 28g","grams":28},{"label":"厚切 45g","grams":45}]},
{"name":"牛油果","name_en":"Avocado","cal":160,"pro":2.0,"carb":8.5,"fat":14.7,"source":"USDA","unit":"个","unit_en":"avocado","grams_per_unit":150,"sizes":[{"label":"中 150g","grams":150}]},
{"name":"马铃薯","name_en":"Potato","cal":77,"pro":2.0,"carb":17.4,"fat":0.1,"source":"USDA","unit":"个","unit_en":"potato","grams_per_unit":213,"sizes":[{"label":"小 150g","grams":150},{"label":"中 213g","grams":213},{"label":"大 300g","grams":300}]}
];

// ── 状态 ──────────────────────────────────────────────────────
let goals     = { cal:3000, pro:200, carb:300, fat:80 };
let logs      = {};
let offset    = 0;
let selFood   = null;
let isManual  = false;
let editIndex = null;
let weekOpen  = false;
let foodFreq = {};

const DAYS       = ['日','一','二','三','四','五','六'];


// ── 工具 ──────────────────────────────────────────────────────
function getKey(off) {
  const d = new Date(); d.setDate(d.getDate()+off);
  return d.toISOString().slice(0,10);
}
function fmtDate(off) {
  const d = new Date(); d.setDate(d.getDate()+off);
  const tag = off===0?' TODAY':off===-1?' YEST.':off===1?' TMRW':'';
  return `${d.getMonth()+1}/${d.getDate()} 周${DAYS[d.getDay()]}${tag}`;
}
function totals(list) {
  return list.reduce((a,b)=>({cal:a.cal+b.cal,pro:a.pro+b.pro,carb:a.carb+b.carb,fat:a.fat+b.fat}),{cal:0,pro:0,carb:0,fat:0});
}
function pct(val,goal){ return Math.min(100,Math.round(val/goal*100)); }
function calcByWeight(food,g) {
  const r=g/100;
  return {
    cal:  +(food.cal  * r).toFixed(1),
    pro:  +(food.pro  * r).toFixed(1),
    carb: +(food.carb * r).toFixed(1),
    fat:  +(food.fat  * r).toFixed(1)
  };
}
function nowStr(){ return new Date().toTimeString().slice(0,8); }

// ── 渲染 ──────────────────────────────────────────────────────
function render() {
  const key  = getKey(offset);
  const list = logs[key] || [];
  const t    = totals(list);

  document.getElementById('dateLabel').textContent = fmtDate(offset);
  document.getElementById('topDate').textContent   = fmtDate(offset);

  document.getElementById('val-cal').textContent  = Math.round(t.cal);
  document.getElementById('val-pro').textContent  = Math.round(t.pro);
  document.getElementById('val-carb').textContent = Math.round(t.carb);
  document.getElementById('val-fat').textContent  = Math.round(t.fat);
  document.getElementById('sub-cal').textContent  = `/ ${goals.cal} kcal`;
  document.getElementById('sub-pro').textContent  = `/ ${goals.pro} g`;
  document.getElementById('sub-carb').textContent = `/ ${goals.carb} g`;
  document.getElementById('sub-fat').textContent  = `/ ${goals.fat} g`;

  const cp = pct(t.cal, goals.cal);
  document.getElementById('bar-cal').style.width  = cp + '%';
  document.getElementById('pct-cal').textContent  = cp + '%';
  document.getElementById('mc-pro').style.setProperty('--p',  pct(t.pro,  goals.pro)  + '%');
  document.getElementById('mc-carb').style.setProperty('--p', pct(t.carb, goals.carb) + '%');
  document.getElementById('mc-fat').style.setProperty('--p',  pct(t.fat,  goals.fat)  + '%');

  let msg = 'AWAITING INTAKE LOG';
  if (list.length) {
    const r = t.cal / goals.cal;
    if      (r < 0.5) msg = 'CALORIC DEFICIT DETECTED';
    else if (r > 1.1) msg = 'OVERLOAD · EXCEED TARGET';
    else              msg = 'INTAKE WITHIN PARAMETERS';
  }
  document.getElementById('statusMsg').textContent = msg;

  renderLog(list);
  if (weekOpen) renderWeek();
}

function renderLog(list) {
  const sec = document.getElementById('logSection');
  if (!list.length) {
    sec.innerHTML = `<div class="log-empty"><span class="log-empty-icon">[ ]</span>NO RECORDS<br><span style="font-size:13px">PRESS + TO RECORD</span></div>`;
    return;
  }
  sec.innerHTML = `<div class="log-header">TODAY'S INTAKE</div>` + list.map((item,i) => `
    <div class="log-item">
      <span class="log-time">${item.meal}</span>
      <div class="log-info">
        <div class="log-name">${item.name}</div>
        <div class="log-macros">P:${item.pro.toFixed(1)}g &nbsp; C:${item.carb.toFixed(1)}g &nbsp; F:${item.fat.toFixed(1)}g</div>
      </div>
      <div class="log-cal">${Math.round(item.cal)}</div>
      <button class="log-edit" onclick="editFood(${i})">✎</button>
      <button class="log-del"  onclick="delFood(${i})">✕</button>
    </div>`).join('');
}

function renderWeek() {
  const cals = Array.from({length:7}, (_,i) => totals(logs[getKey(i-6)]||[]).cal);
  const max  = Math.max(goals.cal, ...cals);
  const days = Array.from({length:7}, (_,i) => {
    const d = new Date(); d.setDate(d.getDate()+(i-6));
    return DAYS[d.getDay()];
  });
  document.getElementById('weekBars').innerHTML = cals.map((c,i) => {
    const h   = Math.max(2, Math.round(c/max*64));
    const isT = (i===6 && offset===0);
    return `<div class="wbc"><div class="wbv">${c?Math.round(c):''}</div><div class="wbf${isT?' today':''}" style="height:${h}px"></div><div class="wbl">${days[i]}</div></div>`;
  }).join('');
}

// ── 搜索 ──────────────────────────────────────────────────────
function onSearch(val) {
  const q   = val.trim().toLowerCase();
  const box = document.getElementById('searchResults');
  if (!q) { box.style.display = 'none'; return; }
const results = FOOD_DB
    .filter(f => f.name.includes(val.trim()) || f.name_en.toLowerCase().includes(q))
    .sort((a, b) => (foodFreq[b.name] || 0) - (foodFreq[a.name] || 0))
    .slice(0, 100);
  if (!results.length) { box.style.display = 'none'; return; }
  box.style.display = 'block';
  box.innerHTML = results.map(f => `
    <div class="search-item" onclick="pickFood('${encodeURIComponent(JSON.stringify(f))}')">
      <span class="si-name">${f.name}</span>
      <span class="si-info">${f.cal}kcal &nbsp; P:${f.pro}g</span>
    </div>`).join('');
}

function pickFood(encoded) {
  const food = JSON.parse(decodeURIComponent(encoded));
  selFood = food;
  foodFreq[food.name] = (foodFreq[food.name] || 0) + 1;
  document.getElementById('fSearch').value = food.name;
  document.getElementById('searchResults').style.display = 'none';
  document.getElementById('selectedBlock').style.display = 'block';
  document.getElementById('selectedName').textContent = food.name_en.split(',')[0];

  if (food.sizes) {
    document.getElementById('unitMode').style.display = 'block';
    document.getElementById('gramMode').style.display = 'none';
    const sel = document.getElementById('fSize');
    sel.innerHTML = food.sizes.map(s => `<option value="${s.grams}">${s.label}</option>`).join('');
    document.getElementById('fCount').value = '1';
    onCountOrSize();
  } else {
    document.getElementById('unitMode').style.display = 'none';
    document.getElementById('gramMode').style.display = 'block';
    document.getElementById('fGrams').value = '100';
    updatePreview(100);
  }
}

function onCountOrSize() {
  if (!selFood) return;
  const count = parseFloat(document.getElementById('fCount').value) || 1;
  const grams = parseFloat(document.getElementById('fSize').value)  || selFood.grams_per_unit;
  updatePreview(count * grams);
}

function onGrams(val) {
  const g = parseFloat(val);
  if (selFood && g > 0) updatePreview(g);
}

function updatePreview(g) {
  if (!selFood) return;
  const n = calcByWeight(selFood, g);
  document.getElementById('previewGrid').innerHTML = [
    {l:'KCAL', v:n.cal,  c:'var(--red-b)'},
    {l:'PRO',  v:n.pro,  c:'var(--blue)'},
    {l:'CARB', v:n.carb, c:'var(--green-b)'},
    {l:'FAT',  v:n.fat,  c:'var(--amber)'}
  ].map(m => `<div class="preview-card"><div class="pc-label">${m.l}</div><div class="pc-val" style="color:${m.c}">${m.v}</div></div>`).join('');
}

// ── 餐次选择 ──────────────────────────────────────────────────
function selMeal(el) {
  selMealVal = el.dataset.m;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('sel'));
  el.classList.add('sel');
}

function toggleManual() {
  isManual = !isManual;
  document.getElementById('manualSection').style.display = isManual ? 'block' : 'none';
}

// ── 添加 / 编辑食物 ───────────────────────────────────────────
function addFood() {
  const meal = new Date().toTimeString().slice(0,5);
  let entry;

  if (isManual) {
    const name = document.getElementById('fSearch').value.trim() || '自定义食物';
    entry = {
      name, meal,
      cal:  +document.getElementById('fCal').value  || 0,
      pro:  +document.getElementById('fPro').value  || 0,
      carb: +document.getElementById('fCarb').value || 0,
      fat:  +document.getElementById('fFat').value  || 0,
    };
  } else {
    if (!selFood) return;
    let g, name;
    if (selFood.sizes) {
      const count  = parseFloat(document.getElementById('fCount').value) || 1;
      const sizeG  = parseFloat(document.getElementById('fSize').value)  || selFood.grams_per_unit;
      g = count * sizeG;
      const sizeLabel = document.getElementById('fSize').selectedOptions[0].text;
      name = `${selFood.name} x${count} (${sizeLabel})`;
    } else {
      g    = parseFloat(document.getElementById('fGrams').value) || 100;
      name = `${selFood.name} ${g}g`;
    }
    const n = calcByWeight(selFood, g);
    entry = { name, meal, ...n };
  }

  const k = getKey(offset);
  if (!logs[k]) logs[k] = [];
  if (editIndex !== null) {
    logs[k][editIndex] = entry;
    editIndex = null;
  } else {
    logs[k].push(entry);
  }
saveToStorage();
  resetForm();
  closeOverlay('addOverlay');
  render();
}

function editFood(i) {
  const k    = getKey(offset);
  const item = logs[k][i];
  editIndex  = i;


  document.getElementById('fSearch').value = item.name;
  document.getElementById('selectedBlock').style.display = 'none';
  document.getElementById('searchResults').style.display = 'none';
  document.getElementById('unitMode').style.display      = 'none';
  document.getElementById('gramMode').style.display      = 'none';

  isManual = true;
  document.getElementById('manualSection').style.display = 'block';
  document.getElementById('fCal').value  = item.cal;
  document.getElementById('fPro').value  = item.pro;
  document.getElementById('fCarb').value = item.carb;
  document.getElementById('fFat').value  = item.fat;

  document.getElementById('addOverlay').classList.add('open');
}

function delFood(i) {
  const k = getKey(offset);
  logs[k].splice(i, 1);
  saveToStorage();
render();
}

// ── 表单重置 ──────────────────────────────────────────────────
function resetForm() {
  document.getElementById('fSearch').value = '';
  const fGrams = document.getElementById('fGrams');
  if (fGrams) fGrams.value = '';
  const fCount = document.getElementById('fCount');
  if (fCount) fCount.value = '1';
  document.getElementById('searchResults').style.display = 'none';
  document.getElementById('selectedBlock').style.display = 'none';
  document.getElementById('unitMode').style.display      = 'none';
  document.getElementById('gramMode').style.display      = 'none';
  document.getElementById('manualSection').style.display = 'none';
  document.getElementById('previewGrid').innerHTML       = '';
  ['fCal','fPro','fCarb','fFat'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  selFood   = null;
  isManual  = false;
  editIndex = null;
}

// ── 目标设置 ──────────────────────────────────────────────────
function openGoal() {
  document.getElementById('gCal').value  = goals.cal;
  document.getElementById('gPro').value  = goals.pro;
  document.getElementById('gCarb').value = goals.carb;
  document.getElementById('gFat').value  = goals.fat;
  // 填入当前体测数据
  if (goals.weight) document.getElementById('gWeight').value = goals.weight;
  if (goals.height) document.getElementById('gHeight').value = goals.height;
  if (goals.age)    document.getElementById('gAge').value    = goals.age;
  document.getElementById('gSex').value      = goals.sex      || 'male';
  document.getElementById('gActivity').value = goals.activity || '1.55';
  document.getElementById('gGoalType').value = goals.goalType || 'gain';
  document.getElementById('goalOverlay').classList.add('open');
}

function calcFromBody() {
  const weight   = parseFloat(document.getElementById('gWeight').value);
  const height   = parseFloat(document.getElementById('gHeight').value);
  const age      = parseFloat(document.getElementById('gAge').value);
  const sex      = document.getElementById('gSex').value;
  const activity = parseFloat(document.getElementById('gActivity').value);
  const goalType = document.getElementById('gGoalType').value;

  if (!weight || !height || !age) return;

  /*
   * BMR: Mifflin-St Jeor (1990) Am J Clin Nutr 51:241-7
   * Male:   10*kg + 6.25*cm - 5*age + 5
   * Female: 10*kg + 6.25*cm - 5*age - 161
   */
  const bmr = sex === 'male'
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;

  const tdee = Math.round(bmr * activity);



  /*
   * 蛋白质: ISSN Position Stand 2017, J Int Soc Sports Nutr
   * 增肌: 2.0g/kg, 维持/减脂: 1.6g/kg
   */
  const proMultiplier  = goalType === 'gain' ? 2.0 : goalType === 'cut' ? 1.8 : 1.6;
  const carbMultiplier = goalType === 'gain' ? 5.0 : goalType === 'cut' ? 3.0 : 4.0;
  const fatMultiplier  = goalType === 'gain' ? 1.5 : goalType === 'cut' ? 1.0 : 1.2;

  const targetPro  = Math.round(weight * proMultiplier);
  const targetCarb = Math.round(weight * carbMultiplier);
  const targetFat  = Math.round(weight * fatMultiplier);
  const targetCal  = Math.round(targetPro * 4 + targetCarb * 4 + targetFat * 9);

  document.getElementById('gCal').value  = targetCal;
  document.getElementById('gPro').value  = targetPro;
  document.getElementById('gCarb').value = Math.max(0, targetCarb);
  document.getElementById('gFat').value  = targetFat;
}

function saveGoal() {
  goals = {
    cal:      +document.getElementById('gCal').value      || goals.cal,
    pro:      +document.getElementById('gPro').value      || goals.pro,
    carb:     +document.getElementById('gCarb').value     || goals.carb,
    fat:      +document.getElementById('gFat').value      || goals.fat,
    weight:   +document.getElementById('gWeight').value   || goals.weight,
    height:   +document.getElementById('gHeight').value   || goals.height,
    age:      +document.getElementById('gAge').value      || goals.age,
    sex:      document.getElementById('gSex').value,
    activity: document.getElementById('gActivity').value,
    goalType: document.getElementById('gGoalType').value,
  };
  closeOverlay('goalOverlay');
  saveToStorage();
  render();
}

// ── 模态框 ────────────────────────────────────────────────────
function openAdd()         { resetForm(); document.getElementById('addOverlay').classList.add('open'); }
function closeOverlay(id)  { document.getElementById(id).classList.remove('open'); }
function changeDay(dir)    { offset += dir; render(); }
function toggleWeek() {
  weekOpen = !weekOpen;
  document.getElementById('weekPanel').classList.toggle('open', weekOpen);
  if (weekOpen) renderWeek();
}

document.querySelectorAll('.overlay').forEach(el =>
  el.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); })
);

// ── 时钟 ──────────────────────────────────────────────────────
function tick() { document.getElementById('topClock').textContent = nowStr(); }
tick();
setInterval(tick, 1000);

function saveToStorage() {
  localStorage.setItem('logs',     JSON.stringify(logs));
  localStorage.setItem('goals',    JSON.stringify(goals));
  localStorage.setItem('foodFreq', JSON.stringify(foodFreq));
}

function loadFromStorage() {
  const l = localStorage.getItem('logs');
  const g = localStorage.getItem('goals');
  const f = localStorage.getItem('foodFreq');
  if (l) logs     = JSON.parse(l);
  if (g) goals    = JSON.parse(g);
  if (f) foodFreq = JSON.parse(f);
}

// ── 总览 ──────────────────────────────────────────────────────
let statsTab   = 'week';
let statsMonth = new Date();

function openStats(e) {
  if (e) e.stopPropagation();
  renderStats();
  document.getElementById('statsOverlay').classList.add('open');
}

function switchTab(tab) {
  statsTab = tab;
  document.getElementById('statsWeek').style.display  = tab === 'week'  ? 'block' : 'none';
  document.getElementById('statsMonth').style.display = tab === 'month' ? 'block' : 'none';
  document.getElementById('tab-week').classList.toggle('sel',  tab === 'week');
  document.getElementById('tab-month').classList.toggle('sel', tab === 'month');
  renderStats();
}

function changeMonth(dir) {
  statsMonth = new Date(statsMonth.getFullYear(), statsMonth.getMonth() + dir, 1);
  renderStats();
}

function renderStats() {
  if (statsTab === 'week') renderWeekStats();
  else                     renderMonthStats();
}

function renderWeekStats() {
  const calData = [];
  const proData = [];
  const dayLabels = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const k = d.toISOString().slice(0, 10);
    const t = totals(logs[k] || []);
    calData.push(t.cal);
    proData.push(t.pro);
    dayLabels.push(DAYS[d.getDay()]);
  }

  const maxCal = Math.max(goals.cal, ...calData, 1);
  const maxPro = Math.max(goals.pro, ...proData, 1);

  // 热量柱
  document.getElementById('weekChartBars').innerHTML = calData.map((c, i) => {
    const h   = Math.max(2, Math.round(c / maxCal * 90));
    const pct = c / goals.cal;
    const color = c === 0 ? 'var(--text-dd)' : pct < 0.5 ? 'var(--red-dim)' : pct > 1.1 ? 'var(--red-b)' : 'var(--red)';
    const isToday = i === 6;
    return `<div class="week-bar-col">
      <div class="week-bar-val">${c ? Math.round(c) : ''}</div>
      <div class="week-bar-fill" style="height:${h}px;background:${color};${isToday?'border:1px solid var(--red-b)':''}"></div>
      <div class="week-bar-label">${dayLabels[i]}</div>
    </div>`;
  }).join('');

  // 蛋白质柱
  document.getElementById('weekProteinBars').innerHTML = proData.map((p, i) => {
    const h   = Math.max(2, Math.round(p / maxPro * 50));
    const color = p === 0 ? 'var(--text-dd)' : 'var(--blue)';
    return `<div class="week-bar-col">
      <div class="week-bar-val">${p ? Math.round(p) : ''}</div>
      <div class="week-bar-fill" style="height:${h}px;background:${color}"></div>
      <div class="week-bar-label">${dayLabels[i]}</div>
    </div>`;
  }).join('');

  // 汇总卡片
  const activeDays = calData.filter(c => c > 0).length;
  const avgCal     = activeDays ? Math.round(calData.reduce((a,b)=>a+b,0) / activeDays) : 0;
  const avgPro     = activeDays ? Math.round(proData.reduce((a,b)=>a+b,0) / activeDays) : 0;
  const onTarget   = calData.filter(c => c >= goals.cal * 0.9 && c <= goals.cal * 1.1).length;

  document.getElementById('weekSummary').innerHTML = [
    { label:'AVG CALORIES', val:avgCal,    sub:`目标 ${goals.cal} kcal` },
    { label:'AVG PROTEIN',  val:avgPro+'g',sub:`目标 ${goals.pro}g` },
    { label:'ACTIVE DAYS',  val:activeDays,sub:'有记录的天数' },
    { label:'ON TARGET',    val:onTarget,  sub:'达标天数' },
  ].map(c => `<div class="stat-card">
    <div class="stat-card-label">${c.label}</div>
    <div class="stat-card-val">${c.val}</div>
    <div class="stat-card-sub">${c.sub}</div>
  </div>`).join('');
}

function renderMonthStats() {
  const y = statsMonth.getFullYear();
  const m = statsMonth.getMonth();
  document.getElementById('monthLabel').textContent =
    `${y}年${m+1}月`;

  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m+1, 0).getDate();
  const today = new Date();

  let html = '';
  // 星期标题
  ['日','一','二','三','四','五','六'].forEach(d => {
    html += `<div style="text-align:center;font-size:10px;color:var(--text-dd);padding:2px 0">${d}</div>`;
  });
  // 空格
  for (let i = 0; i < firstDay; i++) {
    html += `<div></div>`;
  }
  // 日期格子
  for (let d = 1; d <= daysInMonth; d++) {
    const date   = new Date(y, m, d);
    const key    = date.toISOString().slice(0, 10);
    const t      = totals(logs[key] || []);
    const isToday = date.toDateString() === today.toDateString();
    const ratio  = t.cal / goals.cal;
    let bg = 'var(--text-dd)';
    if (t.cal > 0) {
      if      (ratio < 0.5) bg = 'var(--red-dim)';
      else if (ratio > 1.1) bg = 'var(--red-b)';
      else                  bg = 'var(--red)';
    }
    html += `<div class="month-cell ${t.cal>0?'has-data':''} ${isToday?'today':''}"
      style="background:${t.cal>0?bg:'transparent'}"
      onclick="goToDate('${key}')">
      <div class="month-cell-day" style="color:${isToday?'var(--red-b)':'var(--text-d)'}">${d}</div>
      ${t.cal > 0 ? `<div class="month-cell-cal">${Math.round(t.cal)}</div>` : ''}
    </div>`;
  }
  document.getElementById('monthGrid').innerHTML = html;
}

function goToDate(key) {
  const today = new Date().toISOString().slice(0, 10);
  const target = new Date(key);
  const now    = new Date();
  const diff   = Math.round((target - now) / 86400000);
  offset = diff;
  closeOverlay('statsOverlay');
  render();
}

document.getElementById('btnAdd').addEventListener('click', function(e) {
  e.stopPropagation();
  openAdd();
});
document.getElementById('btnGoal').addEventListener('click', function(e) {
  e.stopPropagation();
  openGoal();
});
document.getElementById('btnStats').addEventListener('click', function(e) {
  e.stopPropagation();
  renderStats();
  document.getElementById('statsOverlay').classList.add('open');
});

loadFromStorage();

render();