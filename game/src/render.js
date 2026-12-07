function createPainter(ctx, seed) {
  const random = createRandom(seed);
  const backdrop = document.createElement('canvas');
  backdrop.width = WIDTH;
  backdrop.height = HEIGHT;
  const screen = ctx;
  const ink = '#f7dfb1';
  const brass = '#f2b46b';
  const serif = 'Georgia, serif';
  const sans = 'system-ui, sans-serif';

  function rect(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }

  function path(fill, stroke, width, draw) {
    ctx.beginPath();
    draw(ctx);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function polygon(fill, ...points) {
    path(fill, null, 0, p => {
      p.moveTo(...points[0]);
      points.slice(1).forEach(point => p.lineTo(...point));
      p.closePath();
    });
  }

  function line(x, y, x2, y2, color, width = 1) {
    path(null, color, width, p => {
      p.moveTo(x, y);
      p.lineTo(x2, y2);
    });
  }

  function oval(x, y, rx, ry, fill, rotation = 0, stroke = null) {
    path(fill, stroke, 1, p => p.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2));
  }

  function box(x, y, w, h, r, fill, stroke = null) {
    path(fill, stroke, 1, p => p.roundRect(x, y, w, h, r));
  }

  function gradient(x, y, x2, y2, ...colors) {
    const fill = ctx.createLinearGradient(x, y, x2, y2);
    colors.forEach((color, i) => fill.addColorStop(i / (colors.length - 1), color));
    return fill;
  }

  function glow(x, y, r, color) {
    const fill = ctx.createRadialGradient(x, y, 0, x, y, r);
    fill.addColorStop(0, color);
    fill.addColorStop(1, 'transparent');
    oval(x, y, r, r, fill);
  }

  function text(value, x, y, size, color = ink, family = sans, style = '') {
    ctx.font = `${style} ${size}px ${family}`;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  }

  function centered(value, x, y, ...args) {
    ctx.textAlign = 'center';
    text(value, x, y, ...args);
    ctx.textAlign = 'left';
  }

  function lettering(value, x, y, size, spacing, color = brass) {
    ctx.font = `600 ${size}px ${sans}`;
    for (const letter of value) {
      text(letter, x, y, size, color, sans, '600');
      x += ctx.measureText(letter).width + spacing;
    }
  }

  function grain(x, y, w, h, count, length, light, dark) {
    for (let i = 0; i < count; i++) {
      const start = x + random() * w;
      const row = y + random() * h;
      const end = Math.min(x + w, start + 2 + random() * length);
      line(start, row, end, row + (random() - .5) * 2, i % 4 ? dark : light, random() * 1.8 + .3);
    }
  }

  function timber(x, y, w, h, step, palette) {
    for (let row = y; row < y + h; row += step) {
      const height = Math.min(step, y + h - row);
      rect(x, row, w, height, gradient(x, row, x, row + height, ...palette));
      line(x, row + 1, x + w, row + 1, '#f5b47832');
      line(x, row + height - 1, x + w, row + height - 1, '#211418');
    }
    grain(x, y, w, h, Math.ceil(w * h / 195), 120, '#f6b57b21', '#21151637');
  }

  function harbour() {
    rect(49, 112, 856, 243, gradient(52, 114, 52, 354,
      '#392453', '#763565', '#c14b71', '#fa805b', '#ffbb68', '#ffe2a3'));
    glow(264, 289, 212, '#ff9c576e');
    glow(264, 278, 104, '#ffe298aa');
    oval(264, 274, 65, 65, gradient(264, 209, 264, 339, '#fff9cb', '#ffdb87', '#ffb051'));
    // Overlapping cloud banks with broken, warm edges.
    for (const [x, y, w, h] of [[68,166,160,19], [378,157,248,22],
      [605,204,150,18], [65,240,99,12], [325,253,177,14], [425,294,128,9], [77,301,115,9]]) {
      path(gradient(x, y - h, x, y + h, '#513057a0', '#a94f7190', '#ffb185ae'), null, 0, p => {
        p.moveTo(x, y + h * .3);
        p.bezierCurveTo(x + w * .22,y - h * .28,x + w * .19,y - h,x + w * .39,y - h * .67);
        p.bezierCurveTo(x + w * .62,y - h * .13,x + w * .65,y - h * .88,x + w,y);
        p.bezierCurveTo(x + w * .73,y + h * .48,x + w * .48,y + h * .7,x,y + h * .3);
      });
      grain(x + w * .12, y, w * .85, h * .5, 33, w * .28, '#ffd19b4c', '#e9878d2b');
    }
    grain(51, 132, 730, 205, 500, 48, '#ffc6a326', '#82345814');
    for (const [x,y,span] of [[342,224,10], [365,212,8], [383,226,6]]) {
      path(null, '#67364c', 1.7, p => {
        p.moveTo(x - span,y); p.quadraticCurveTo(x - 4,y - 4,x,y + 2);
        p.quadraticCurveTo(x + 4,y - 4,x + span,y - 1);
      });
    }
    polygon('#99525f', [49,352], [49,326], [106,320], [141,305], [181,318], [217,334], [296,347],
      [368,331], [409,313], [474,329], [546,298], [608,316], [707,351]);
    polygon('#55364f', [49,352], [49,338], [93,329], [158,339], [188,346], [273,352], [379,348],
      [457,338], [514,343], [590,327], [649,332], [698,351]);
    rect(49, 351, 856, 167, gradient(49, 350, 49, 518, '#498383', '#12606a', '#093343', '#112838'));
    for (let i = 0; i < 960; i++) {
      const depth = random() ** 1.65;
      const y = 352 + depth * 115;
      const x = 49 + random() * 731;
      const length = 2 + random() * (9 + depth * 47);
      const reflection = Math.abs(x - 264) < 37 + depth * 96;
      const color = reflection ? ['#ffd08388', '#ff9c6977', '#ffe6a4a8'][i % 3]
        : ['#a3d2b146', '#2546588c', '#6daca158', '#123c5280'][i % 4];
      line(x, y, Math.min(781, x + length), y + (random() - .5) * depth * 2, color, .45 + random() * depth * 2.5);
    }
    // Roofs and pilings trace the shore on either side of the ferry.
    for (const [x, y, w] of [[53,334,17], [75,330,24], [105,337,13], [122,333,22], [148,338,16]]) {
      polygon('#513148', [x - 3,y + 4], [x + w * .45,y - 5], [x + w + 3,y + 4],
        [x + w,y + 4], [x + w,351], [x,351], [x,y + 4]);
      rect(x + 5, y + 7, 3, 4, '#ffb675');
      line(x + 6, 354, x + 12, 365, '#e7ae744d', 1.4);
    }
    rect(483, 350, 300, 4, '#29243d');
    for (let x = 488; x < 777; x += 11 + random() * 16) {
      const y = 333 + random() * 14;
      polygon('#4b3047', [x - 2,y + 3], [x + 7,y - 4], [x + 16,y + 3]);
      rect(x, y + 2, 14, 351 - y, '#393047');
      rect(x + 4, y + 5, 3, 3, '#ffbd77');
      line(x + 5, 354, x + 2, 366 + random() * 11, '#ffae6c59', 2);
    }
    for (const [x,y,k] of [[479,378,.70], [102,360,.68], [734,400,.86]]) {
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(k,k);
      polygon('#272739', [-32,0], [57,0], [44,13], [-19,10]);
      polygon('#ffe0a488', [-27,2], [51,2], [48,5], [-24,5]);
      line(8,0,8,-62,'#302739',2);
      line(8,-60,-26,0,'#533647',1);
      polygon('#bd645b', [11,-57], [34,-42], [11,-45]);
      box(2,-14,36,14,2,'#733f4b');
      box(7,-10,9,6,1,'#ffd17f');
      box(23,-10,9,6,1,'#ffbc72');
      ctx.restore();
    }
    // The ferry sits beyond the window, silhouetted against the last light.
    polygon('#292b3a', [122,372], [339,372], [313,397], [145,395]);
    polygon('#f3ad78', [126,376], [335,376], [330,381], [132,381]);
    polygon('#594349', [153,369], [167,347], [280,347], [313,370]);
    polygon('#e4a17b', [157,365], [171,352], [278,352], [298,365]);
    for (let x = 176; x <= 270; x += 21) {
      box(x - 1, 353, 16, 11, 2, '#573644');
      rect(x + 1, 355, 12, 7, gradient(x,355,x,362,'#fff0b0','#fa9b55'));
      line(x + 7, 355, x + 7, 362, '#aa5648');
      for (let i = 0; i < 5; i++) line(x - 5 + random() * 13, 400 + i * 4, x + 13 + random() * 9, 400 + i * 4,'#ffc6866b',1.5);
    }
    rect(202, 333, 59, 14, '#513940');
    rect(197, 331, 69, 3, '#362e3a');
    line(229, 331, 229, 309, '#3a2c37', 2);
    polygon('#a34d44', [230,310], [250,315], [230,319]);
    for (const [x,y] of [[81,375], [147,388], [756,351]]) {
      line(x,y,x,y+63,'#35263b',5);
      line(x,y,x+10,y,'#35263b',3);
      glow(x+10,y+4,22,'#ffc16698');
      box(x+6,y+1,8,7,2,'#ffe2a3','#854f45');
      for (let i = 0; i < 10; i++) line(x + random() * 17 - 2,y + 48 + i * 3,x + 20,y + 48 + i * 3,'#e5a36958',1);
    }
    polygon('#352839', [49,425], [137,413], [172,418], [71,438], [49,439]);
    line(50,426,137,414,'#d38a6f80',1.2);
    for (const [x,y] of [[63,428], [104,422], [153,418]]) line(x,y,x-2,y+23,'#302638',4);

    polygon('#312a2a', [49,452], [146,432], [208,451], [145,492], [49,488]);
    for (const [x, y, h] of [[87,421,73], [142,409,78], [190,427,55]]) {
      rect(x, y, 8, h, '#302629');
      oval(x + 4, y, 4, 2, '#a17158');
      line(x - 1, y + 10, x + 9, y + 10, '#ac8162', 2);
    }
    path(null, '#53352a', 3, p => {
      p.moveTo(91, 434);
      p.quadraticCurveTo(120, 452, 146, 423);
      p.quadraticCurveTo(166, 453, 194, 440);
    });
  }

  function shop() {
    timber(801, 111, 431, 392, 39, ['#724430', '#53332a', '#43282a']);
    glow(894, 248, 270, '#ff9d5488');
    path(gradient(876,218,876,449,'#ffe5a53d','#ffb76100'), null, 0, p => {
      p.moveTo(847,211); p.lineTo(904,211); p.lineTo(998,451); p.lineTo(796,451); p.closePath();
    });
    box(970, 143, 175, 70, 3, '#261f1d', '#b28755');
    box(977, 150, 161, 56, 2, null, '#77523c');
    centered('Kopi Senja', 1057, 183, 24, '#f4c68a', serif, 'italic');
    polygon('#e4aa71', [1057,190], [1060,194], [1065,196], [1060,198],
      [1057,202], [1054,198], [1049,196], [1054,194]);
    rect(48, 111, 1184, 19, gradient(48, 111, 48, 132, '#2a2022', '#4f3027'));
    rect(778, 124, 31, 371, gradient(778, 0, 809, 0, '#593832', '#9a5a3b', '#3b2828'));
    line(785, 128, 785, 491, '#d3935e64', 2);
    rect(49, 462, 736, 17, gradient(49, 462, 49, 479, '#b6754a', '#472b2a'));
    // Pendant lamp, its silhouette and the glow spilled onto the wall.
    line(876, 112, 876, 186, '#261b1a', 4);
    glow(876, 217, 113, '#ffd08377');
    oval(876, 212, 35, 9, '#ffd992');
    oval(876, 214, 16, 5, '#fff0ba');
    path(gradient(842, 190, 912, 213, '#322522', '#9f6234', '#352522'), '#302120', 2, p => {
      p.moveTo(841, 211);
      p.quadraticCurveTo(848, 190, 868, 185);
      p.lineTo(868, 179);
      p.lineTo(885, 179);
      p.lineTo(885, 185);
      p.quadraticCurveTo(907, 192, 911, 211);
      p.closePath();
    });
    line(845, 207, 907, 207, '#df9d5e80', 2);
    // Catch the pendant in the copper and glaze.
    oval(876, 214, 13, 2.5, '#fff4d3');
    for (const [x, y, r] of [[828,262,1.2],[895,269,1],[850,306,1.5],[927,313,1.4],[887,346,1.1]]) {
      oval(x, y, r, r, '#ffd58f87');
    }
    // Crockery on a narrow side shelf.
    rect(823, 391, 105, 8, '#2d2221');
    rect(825, 390, 103, 3, '#b3784a');
    for (const [x, tone] of [[839, '#bb815c'], [871, '#799b86'], [902, '#d3a67a']]) {
      oval(x + 8, 377, 8, 7, null, 0, tone);
      box(x - 10, 371, 22, 18, 4, tone);
      oval(x + 1, 371, 11, 3, '#372826');
    }
  }

  function counter() {
    timber(48, 481, 1184, 139, 36, ['#9a5837', '#77402e', '#5a3027']);
    polygon(gradient(0, 452, 0, 487, '#8e5639', '#ba7549', '#dd9b62'), [129,452], [1169,452], [1232,481], [48,481]);
    grain(151, 456, 1006, 21, 130, 103, '#ffd39f40', '#5a302c56');
    rect(48, 481, 1184, 12, gradient(0, 481, 0, 493, '#d39159', '#703e2d'));
    rect(48, 493, 1184, 4, '#26191b80');
    for (const x of [112, 775, 1174]) {
      rect(x, 498, 13, 122, '#44292a72');
      line(x + 12, 498, x + 12, 620, '#d8925c54');
    }
    rect(48, 589, 1184, 31, gradient(0, 589, 0, 621, '#26171800', '#261718ab'));
    for (const y of [507, 543, 579]) {
      line(61, y, 1217, y, '#c5794828');
      for (const x of [104, 1170, 1206]) oval(x, y + 3, 2.3, 2.3, '#301d2188', 0, '#d0906366');
    }
    // A woven mat next to the stove.
    polygon('#364441', [798,457], [940,457], [970,478], [784,478]);
    for (let x = 803; x < 940; x += 8) line(x, 459, x - 6, 476, '#d1a47268');
    for (let y = 459; y <= 475; y += 4) line(798, y, 939 + (y - 457), y, '#aeb18c74');
  }

  function sari(smile) {
    ctx.save();
    ctx.translate(640, 456);
    ctx.scale(1.3, 1.27);
    ctx.translate(-640, -456);
    // Hair silhouette and rolled sleeves frame the ivory collar and teal apron.
    path(gradient(565,235,703,350,'#a05051','#4a273b','#251e31'), '#ee9b6777', 2, p => {
      p.moveTo(578, 359);
      p.bezierCurveTo(560, 320, 568, 239, 606, 224);
      p.bezierCurveTo(672, 190, 715, 247, 705, 304);
      p.quadraticCurveTo(703, 331, 717, 375);
      p.closePath();
    });
    oval(677, 225, 30, 25, '#302327', -.32);
    oval(683, 220, 23, 16, '#4e3130', -.32);
    path(gradient(534, 360, 748, 430, '#e69d7e', '#ffe1ae', '#b36d63'), '#4a302d', 2, p => {
      p.moveTo(622, 337);
      p.bezierCurveTo(589, 350, 556, 355, 545, 385);
      p.lineTo(525, 458);
      p.lineTo(752, 458);
      p.lineTo(734, 390);
      p.quadraticCurveTo(728, 360, 660, 337);
      p.closePath();
    });
    path('#c38764', '#815042', 1.5, p => {
      p.moveTo(617, 306);
      p.lineTo(615, 345);
      p.quadraticCurveTo(640, 374, 666, 347);
      p.lineTo(661, 309);
      p.closePath();
    });
    polygon('#f4c9a1', [612,342], [640,361], [623,378], [598,349]);
    polygon('#e1aa85', [668,342], [640,361], [659,377], [681,349]);
    polygon('#104746', [579,453], [594,383], [592,351], [603,346], [613,386], [665,386],
      [680,346], [692,352], [687,387], [711,458], [579,458]);
    polygon(gradient(591,394,696,450,'#258c82','#2caa97','#155751'), [605,390], [680,390], [692,458], [588,458]);
    box(620, 414, 51, 35, 4, '#236a60', '#cbbd88');
    line(625, 421, 666, 421, '#c3ae80', 1);
    path(null, '#d5ce9b88', 1, p => {
      p.moveTo(623, 426); p.lineTo(624, 446); p.lineTo(667, 446); p.lineTo(668, 426);
    });
    for (const [x, y] of [[607,401],[603,417],[599,433],[682,401],[686,417],[689,433]]) {
      line(x, y, x - 1, y + 4, '#bdbc906e');
    }
    polygon('#d29373', [549,408], [573,415], [565,444], [603,445], [614,452], [610,459], [534,459]);
    polygon('#c68263', [731,410], [706,419], [717,443], [686,446], [673,453], [676,459], [747,459]);
    line(547, 405, 576, 416, '#f1c19a', 4);
    line(705, 419, 735, 405, '#e7aa82', 4);
    oval(599, 288, 10, 14, '#b8775a');
    oval(684, 286, 9, 13, '#b77656');
    path(gradient(596, 256, 684, 321, '#eab388', '#d79b72', '#ab684d'), '#7d4b38', 1.5, p => {
      p.moveTo(596, 265);
      p.bezierCurveTo(604, 235, 667, 229, 682, 263);
      p.bezierCurveTo(685, 302, 674, 325, 648, 336);
      p.bezierCurveTo(624, 343, 596, 320, 596, 265);
      p.closePath();
    });
    path('#382628', null, 0, p => {
      p.moveTo(586, 293);
      p.bezierCurveTo(570, 252, 597, 219, 632, 219);
      p.bezierCurveTo(678, 214, 701, 242, 690, 285);
      p.quadraticCurveTo(668, 274, 659, 244);
      p.quadraticCurveTo(632, 268, 600, 270);
      p.lineTo(597, 300);
      p.closePath();
    });
    for (let n = 0; n < 5; n++) {
      path(null, '#a65c494f', 1.4, p => {
        p.moveTo(587 + n * 3, 268);
        p.quadraticCurveTo(607 + n * 3, 224, 653 + n * 3, 231 + n);
      });
    }
    oval(613, 299, 10, 5, '#b968527a', -.1);
    oval(667, 300, 9, 5, '#b968527a', .1);
    path(null, '#704641', 1.8, p => {
      p.moveTo(610, 276); p.quadraticCurveTo(617, 272, 625, 277);
      p.moveTo(652, 277); p.quadraticCurveTo(660, 272, 668, 276);
      p.moveTo(638, 285); p.quadraticCurveTo(634, 296, 641, 297);
    });
    for (const x of [618, 660]) {
      if (smile) {
        path(null, '#392626', 2.5, p => {
          p.moveTo(x - 6, 287); p.quadraticCurveTo(x, 280, x + 6, 287);
        });
      } else {
        oval(x, 286, 4.5, 3.2, '#392626');
        oval(x + 1, 285, 1.1, 1.1, '#fff1c8');
      }
    }
    path('#873f3b', '#873f3b', 1, p => {
      p.moveTo(628, 308);
      p.quadraticCurveTo(641, smile ? 314 : 306, 654, 306);
      p.quadraticCurveTo(642, smile ? 330 : 319, 628, 308);
    });
    path(null, '#f6c593a0', 1.3, p => {
      p.moveTo(601,280); p.quadraticCurveTo(602,310,622,324);
    });
    if (smile) line(635, 312, 647, 313, '#f9d7b6', 2);
    oval(596, 301, 4, 6, '#d39153');
    oval(685, 301, 4, 6, '#eeb26a');
    oval(604, 365, 3, 3, '#ffd08b');
    oval(681, 365, 3, 3, '#ffd08b');
    ctx.restore();
  }

  function cabinetFrame() {
    box(941, 238, 220, 231, 6, '#392726', '#382621');
    timber(949, 246, 204, 213, 33, ['#9a5d3e', '#784631', '#5c3529']);
  }

  function cabinet(open) {
    box(960, 255, 182, 195, 4, '#3a2827', '#d39957');
    if (open) {
      rect(963, 258, 176, 190, gradient(963, 258, 1139, 410, '#322220', '#593b2e', '#312324'));
      for (const y of [324, 387, 445]) {
        rect(963, y, 176, 6, '#a26743');
        line(963, y, 1139, y, '#db9860');
      }
      for (const [x, y, tone] of [[986,306,'#d7935b'],[1027,306,'#bc744a'],[986,369,'#cf9c70'],[1049,428,'#9a7860']]) {
        box(x - 12, y - 8, 25, 24, 4, tone, '#59372e');
        oval(x, y - 8, 13, 4, '#c3a27b');
        rect(x - 7, y + 1, 15, 7, '#ead3a7');
      }
      polygon('#9b633f', [1080,263], [1146,253], [1146,447], [1080,437]);
      polygon('#6e4632', [1088,273], [1137,266], [1137,434], [1088,427]);
      line(1089, 275, 1089, 426, '#dfab6a');
      oval(1098, 351, 5, 7, '#dfaa62');
    } else {
      for (const x of [964, 1052]) {
        box(x, 260, 87, 184, 3, gradient(x, 260, x + 86, 429, '#a46643', '#804d35', '#6b3c2b'), '#4e3027');
        box(x + 9, 270, 69, 164, 3, gradient(x, 275, x + 49, 410, '#59382d', '#8a5339'), '#cb8658');
        for (let k = 0; k < 5; k++) line(x + 16 + k * 11, 273, x + 16 + k * 11, 430, '#ebac6a22');
      }
      box(1034, 337, 32, 34, 4, '#986d43', '#d1a864');
      oval(1042, 349, 3, 7, '#e4b06d');
      oval(1058, 349, 3, 7, '#e4b06d');
      oval(1058, 357, 2.6, 2.6, '#312120');
      rect(1057, 357, 2, 5, '#312120');
    }
  }

  function drawer(open) {
    box(540, 497, 207, 53, 4, '#422729', '#663a2a');
    if (open) {
      polygon('#2b1e1d', [549,501], [738,501], [749,526], [539,526]);
      line(552, 508, 735, 508, '#955b3d');
    }
    const y = open ? 524 : 501;
    box(540, y, 207, 44, 4, gradient(0, y, 0, y + 44, '#b27446', '#83492e'), '#4b2923');
    box(546, y + 4, 195, 35, 3, null, '#e1a271');
    for (let k = 0; k < 4; k++) line(554 + k * 6, y + 9 + k * 7, 725 - k * 13, y + 10 + k * 7, '#6d3c2c70');
    box(613, y + 15, 62, 13, 5, '#4c2f24', '#d29351');
    box(617, y + 15, 54, 6, 3, '#c89252');
    oval(618, y + 18, 2, 2, '#f3c17b');
    oval(670, y + 18, 2, 2, '#f3c17b');
  }

  function kettle() {
    oval(412, 472, 93, 10, '#4c2c29a0');
    box(345, 443, 144, 24, 5, '#352c29', '#211d20');
    box(350, 439, 135, 12, 4, '#655042', '#2a2526');
    oval(420, 441, 53, 8, '#2d2525');
    oval(420, 446, 31, 4, '#a8794f');
    oval(472, 458, 6, 4, '#ba8651');
    path(null, '#382724', 12, p => {
      p.moveTo(434, 421);
      p.bezierCurveTo(492, 421, 493, 364, 445, 378);
    });
    path(null, '#906443', 3, p => {
      p.moveTo(455, 381);
      p.bezierCurveTo(475, 378, 484, 397, 464, 411);
    });
    path(gradient(335, 363, 395, 420, '#ffe2a3', '#c67b4e', '#874138'), '#663b2e', 2, p => {
      p.moveTo(389, 404); p.bezierCurveTo(363, 411, 351, 393, 350, 369);
      p.lineTo(331, 365); p.bezierCurveTo(336, 407, 348, 425, 384, 427);
      p.closePath();
    });
    oval(341, 367, 11, 3.5, '#53352d', .16, '#f1bd81');
    path(gradient(379, 370, 462, 438, '#ffe0a2', '#d88350', '#a45139', '#713a30'), '#673a31', 2, p => {
      p.moveTo(395, 371);
      p.bezierCurveTo(375, 390, 363, 422, 383, 436);
      p.bezierCurveTo(402, 446, 451, 445, 462, 435);
      p.bezierCurveTo(479, 421, 464, 385, 446, 371);
      p.closePath();
    });
    path(null, '#fed399a0', 3, p => {
      p.moveTo(393, 385); p.quadraticCurveTo(381, 402, 384, 415);
    });
    for (let i = 0; i < 3; i++) {
      path(null, '#ffc68b55', 1, p => {
        p.moveTo(386, 426 + i * 3); p.quadraticCurveTo(420, 435 + i * 3, 458, 426 + i * 3);
      });
    }
    oval(420, 372, 29, 6, '#9d583c', 0, '#f1b878');
    oval(420, 369, 24, 5, '#d9935c');
    oval(420, 361, 8, 4, '#53392b');
    rect(418, 361, 4, 7, '#6b4630');
  }

  function cup(x, y) {
    oval(x + 5, y + 22, 49, 8, '#5b3930a0');
    oval(x, y + 19, 46, 10, '#d99362', 0, '#683d2c');
    oval(x, y + 17, 43, 7, '#efd3a0');
    path(null, '#e2ad7c', 5, p => {
      p.moveTo(x + 24, y - 12);
      p.bezierCurveTo(x + 50, y - 23, x + 49, y + 9, x + 22, y + 7);
    });
    path(gradient(x - 25, y, x + 27, y, '#bd7951', '#ffe1aa', '#bf7e57'), '#a26548', 1, p => {
      p.moveTo(x - 29, y - 15);
      p.quadraticCurveTo(x - 27, y + 17, x - 10, y + 18);
      p.lineTo(x + 11, y + 18);
      p.quadraticCurveTo(x + 27, y + 15, x + 29, y - 15);
      p.closePath();
    });
    oval(x, y - 15, 29, 8, '#f9dba6');
    oval(x, y - 14, 25, 5, '#64392d');
    path(null, '#e9ad70', 1.5, p => {
      p.moveTo(x - 13, y - 14); p.quadraticCurveTo(x, y - 9, x + 14, y - 14);
    });
  }

  function steam(x, y, time) {
    for (let i = 0; i < 3; i++) {
      const phase = (time / 1450 + i / 3) % 1;
      const height = phase * 68;
      const sway = Math.sin(time / 600 + i) * 10;
      ctx.globalAlpha = Math.sin(phase * Math.PI) * .72;
      path(null, '#fff0c8', 2.8 - phase, p => {
        p.moveTo(x + i * 7 - 7, y - height);
        p.bezierCurveTo(x + sway + i * 6 - 21, y - height - 11,
          x + sway + i * 7 + 17, y - height - 19, x + sway + i * 6, y - height - 31);
      });
    }
    ctx.globalAlpha = 1;
  }

  function itemIcon(icon, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1.45, 1.45);
    if (icon === 'key') {
      ctx.rotate(-.42);
      oval(-9, 0, 7, 7, null, 0, '#6c492c');
      path(null, '#ffcc58', 4.3, p => {
        p.arc(-8, 0, 7, 0, Math.PI * 2);
        p.moveTo(-1, 0); p.lineTo(16, 0); p.lineTo(16, 5);
        p.moveTo(10, 0); p.lineTo(10, 4);
      });
    } else {
      oval(-7, 2, 7, 10, '#9d4c2f', -.49, '#e7a775');
      oval(8, -2, 6, 9, '#bb6542', .53, '#e7a775');
      path(null, '#5f372d', 1.5, p => {
        p.moveTo(-12, -5); p.quadraticCurveTo(-3, -2, -3, 9);
        p.moveTo(12, -8); p.quadraticCurveTo(5, -6, 5, 5);
      });
    }
    ctx.restore();
  }

  function interfacePanels(world) {
    box(DIALOGUE.x, DIALOGUE.y, DIALOGUE.w, DIALOGUE.h, 8, '#242024', '#906545');
    line(49, 659, 49, 725, '#c28951', 2);
    if (world.line) {
      lettering('SARI', 71, 667, 13, 2.4);
      const size = 26;
      ctx.font = `${size}px ${serif}`;
      const rows = [''];
      for (const word of world.line.split(' ')) {
        const last = rows.length - 1;
        const candidate = rows[last] ? `${rows[last]} ${word}` : word;
        if (ctx.measureText(candidate).width > 662) rows.push(word);
        else rows[last] = candidate;
      }
      rows.forEach((row, i) => text(row, 71, (rows.length === 1 ? 711 : 700) + i * 29, size, '#fff1d5', serif));
      if (world.nextLine) {
        path(null, '#cf9a61', 1.5, p => {
          p.moveTo(759, 720); p.lineTo(765, 726); p.lineTo(771, 720);
        });
      }
    }
    box(808, 637, 424, 109, 8, gradient(808,637,808,746,'#624139','#382b2c'), '#b68358');
    lettering('BAWAAN', 823, 659, 12, 2);
    text(`${world.inventory.filter(Boolean).length} / 2`, 1180, 659, 12, '#c4a380');
    SLOTS.forEach(({ x, y, w, h }, i) => {
      const selected = world.selectedItem === i;
      box(x, y, w, h, 5, selected ? '#8b543b' : '#523830', selected ? '#ffe09b' : '#af805d');
      if (world.inventory[i]) {
        box(x + 7, y + 7, 49, 50, 6, '#302627', '#b4865d');
        itemIcon(ITEMS[i].icon, x + 31, y + 32);
        text(ITEMS[i].name, x + 63, y + 38, 16, '#fff1d1', sans, '600');
      } else {
        ctx.setLineDash([3, 4]);
        box(x + 14, y + 21, 22, 22, 3, null, '#9a7656');
        ctx.setLineDash([]);
        text('Kosong', x + 48, y + 36, 14, '#b89a7f');
      }
    });
  }

  function hotspotPins(world, pointer, time) {
    const activeHotspot = pointer.hotspot >= 0 ? pointer.hotspot : world.focus;
    const glints = [[645, world.inventory[0] ? 541 : 518], [world.inventory[1] ? 1098 : 1058, 348], [390,399]];
    HOTSPOTS.forEach((spot, i) => {
      const [x, y] = spot.pin;
      const active = activeHotspot === i;
      const pulse = 3 + Math.sin(time / 285 + i) * 3;
      glow(x, y, 37 + pulse, active ? '#ffe5a4c4' : '#ffbf697e');
      oval(x, y, 21 + pulse, 21 + pulse, null, 0, active ? '#fff0a6c0' : '#ffe2a57e');
      oval(x, y, 15, 15, '#38272bf5', 0, '#ffe2a5');
      polygon('#ffdf87', [x,y-8], [x+6,y], [x,y+8], [x-6,y]);
      const [sx, sy] = glints[i];
      glow(sx, sy, 24 + pulse, '#ffcb6c80');
      polygon('#ffe6a398', [sx,sy-6], [sx+2,sy-1], [sx+6,sy], [sx+2,sy+1],
        [sx,sy+6], [sx-2,sy+1], [sx-6,sy], [sx-2,sy-1]);
      if (active) {
        ctx.font = `600 17px ${sans}`;
        const w = ctx.measureText(spot.name).width + 40;
        const tx = i === 0 ? x + 30 : x - w - 23;
        const ty = i === 0 ? y - 16 : y - 57;
        box(tx, ty, w, 32, 6, '#2b202af7', '#fbd286');
        centered(spot.name, tx + w / 2, ty + 22, 17, '#fff1cc', sans, '600');
      }
    });
  }

  function ending(pointer, time) {
    rect(49, 488, 1182, 131, '#21181988');
    glow(875, 424, 106, '#ffd79079');
    ctx.save();
    ctx.translate(874, 430);
    ctx.scale(1.82, 1.82);
    cup(0, 0);
    steam(0, -21, time);
    ctx.restore();
    box(326, 487, 628, 124, 9, gradient(326,487,954,611,'#372331','#211d25','#432b32'), '#edb873');
    box(332, 493, 616, 112, 6, null, '#d89c6370');
    for (const x of [373, 907]) {
      glow(x, 545, 26, '#f9b86545');
      polygon('#f6ca8b', [x,537], [x+3,542], [x+8,545], [x+3,548],
        [x,553], [x-3,548], [x-8,545], [x-3,542]);
      line(x - 15, 545, x - 10, 545, '#bd885b');
      line(x + 10, 545, x + 15, 545, '#bd885b');
    }
    centered('Senja yang Sempurna', 640, 531, 42, '#ffe2a7', serif);
    centered(CLOSING, 640, 556, 19, '#dec3a0', serif);
    box(RESTART.x, RESTART.y, RESTART.w, RESTART.h, 5, pointer.restart ? '#75482d' : '#483020', brass);
    centered('Main lagi  ↵', 640, 589, 16, '#f8d398', sans, '600');
  }

  // Cache the painted shop so animation only redraws the interactable objects and steam.
  ctx = backdrop.getContext('2d');
  rect(0, 0, WIDTH, HEIGHT, gradient(0, 0, WIDTH, HEIGHT, '#281c18', '#191614', '#211916'));
  line(48, 94, 1232, 94, '#755339');
  text('Kedai Kopi Pelabuhan Senja', 46, 71, 45, '#f7ddb0', serif);
  ctx.textAlign = 'right';
  text('MENJELANG KAPAL TERAKHIR', 1232, 68, 13, '#dfae79', sans, '600');
  ctx.textAlign = 'left';
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(SCENE.x, SCENE.y, SCENE.w, SCENE.h, 9);
  ctx.clip();
  harbour();
  shop();
  sari(false);
  counter();
  cabinetFrame();
  ctx.restore();
  box(SCENE.x + .5, SCENE.y + .5, SCENE.w - 1, SCENE.h - 1, 9, null, '#b28255');
  text('Tab / Panah  Pilih     •     Enter / Spasi  Gunakan     •     Esc  Tutup dialog', 48, 775, 13, '#c3a487');
  ctx = screen;

  return (world, pointer, time) => {
    ctx.drawImage(backdrop, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(SCENE.x, SCENE.y, SCENE.w, 452 - SCENE.y);
    ctx.clip();
    sari(world.phase === 'end');
    ctx.restore();
    cabinet(world.inventory[1]);
    drawer(world.inventory[0]);
    kettle();
    if (world.phase === 'play') hotspotPins(world, pointer, time);
    if (world.phase === 'brewing') steam(339, 360, time - world.brewStarted);
    if (world.phase === 'end') ending(pointer, time);
    interfacePanels(world);
  };
}
