var stock = {
  coffee: 200,
  milk: 200,
  water: 200,
  chocolate: 200,
};

var cupVolume = 0;
var cupColor = { r: 255, g: 255, b: 255 };

var currentTarget = null;
var currentRecipe = null;

window.onload = function () {
  logMessage("เตรียมแก้วรอชงเครื่องดื่ม...");
  updateStockDisplay();
  randomRecipe();
  console.log("debug Function debugShowRecipe() , debugAutoComplete()")
};

function randomRecipe() {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  currentRecipe = recipes[randomIndex];
  currentTarget = {
    name: currentRecipe.name,
    minVol: currentRecipe.requirements.minVol,
    maxVol: currentRecipe.requirements.maxVol,
    targetColor: currentRecipe.requirements.targetColor,
  };

  document.getElementById("menu-name").innerText = currentRecipe.name;
  document.getElementById("menu-desc").innerText = currentRecipe.description;
  document.getElementById("target-vol").innerText = currentRecipe.requirements.minVol + "-" + currentRecipe.requirements.maxVol;
  document.getElementById("target-color-hint").innerText = "RGB(" + currentRecipe.requirements.targetColor.r + ", " + currentRecipe.requirements.targetColor.g + ", " + currentRecipe.requirements.targetColor.b + ")";
  document.getElementById("recipe-hint").innerText = currentRecipe.ingredientsHint.join(", ");

  logMessage("สุ่มสูตร: " + currentRecipe.name);
}

function add(type) {
  if (stock[type] < 20) {
    logMessage("วัตถุดิบ " + type + " ไม่พอ!");
    return;
  }

  if (cupVolume >= 250) {
    logMessage("แก้วเต็มแล้ว!");
    return;
  }

  stock[type] -= 20;

  var oldVolume = cupVolume;
  cupVolume += 20;

  var ingredientColors = {
    coffee: { r: 45, g: 22, b: 2 },
    milk: { r: 255, g: 255, b: 255 },
    water: { r: 230, g: 240, b: 255 },
    chocolate: { r: 90, g: 40, b: 10 }
  };

  var newColor = ingredientColors[type];
  cupColor.r = ((cupColor.r * oldVolume) + (newColor.r * 20)) / cupVolume;
  cupColor.g = ((cupColor.g * oldVolume) + (newColor.g * 20)) / cupVolume;
  cupColor.b = ((cupColor.b * oldVolume) + (newColor.b * 20)) / cupVolume;

  render();
  updateStockDisplay();
  if (type === "coffee") {
    logMessage("เพิ่ม กาแฟ");
  } else if (type === "milk") {
    logMessage("เพิ่ม นม");
  } else if (type === "water") {
    logMessage("เพิ่ม น้ำ");
  } else if (type === "chocolate") {
    logMessage("เพิ่ม ช็อกโกแลต");
  }
}

function showModal(type, title, message) {
  var overlay = document.getElementById("modal-overlay");
  var icon = document.getElementById("modal-icon");
  var titleEl = document.getElementById("modal-title");
  var messageEl = document.getElementById("modal-message");
  var content = overlay.querySelector(".modal-content");

  content.className = "modal-content modal-" + type;

  if (type === "success") {
    icon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  } else if (type === "error") {
    icon.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
  } else if (type === "warning") {
    icon.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>';
  } else {
    icon.innerHTML = '<i class="fa-solid fa-circle-info"></i>';
  }

  titleEl.innerText = title;
  messageEl.innerText = message;
  overlay.classList.add("show");
}

function closeModal() {
  var overlay = document.getElementById("modal-overlay");
  overlay.classList.remove("show");
}

function serve() {
  if (!currentTarget) {
    showModal("error", "เกิดข้อผิดพลาด", "ยังไม่มีสูตร!");
    return;
  }

  if (cupVolume < currentTarget.minVol || cupVolume > currentTarget.maxVol) {
    showModal("error", "ปริมาตรไม่ถูกต้อง", "ต้องการ " + currentTarget.minVol + "-" + currentTarget.maxVol + " มล. แต่ได้ " + cupVolume + " มล.");
    return;
  }

  var colorDiffR = Math.abs(cupColor.r - currentTarget.targetColor.r);
  var colorDiffG = Math.abs(cupColor.g - currentTarget.targetColor.g);
  var colorDiffB = Math.abs(cupColor.b - currentTarget.targetColor.b);

  if (colorDiffR > 50 || colorDiffG > 50 || colorDiffB > 50) {
    showModal("error", "สีไม่ถูกต้อง", "ความต่างสีเกิน 50 (R:" + Math.round(colorDiffR) + " G:" + Math.round(colorDiffG) + " B:" + Math.round(colorDiffB) + ")");
    return;
  }

  showModal("success", "เสิร์ฟสำเร็จ!", currentTarget.name);
  logMessage("เสิร์ฟสำเร็จ: " + currentTarget.name);
  setTimeout(function () {
    resetCup();
    randomRecipe();
    closeModal();
  }, 2000);
}

function restock() {
  stock.coffee = 200;
  stock.milk = 200;
  stock.water = 200;
  stock.chocolate = 200;
  updateStockDisplay();
  logMessage("เติมวัตถุดิบครบแล้ว");
}

function resetCup() {
  cupVolume = 0;
  cupColor = { r: 255, g: 255, b: 255 };
  render();
  logMessage("เททิ้ง! แก้วว่าง");
}

function render() {
  var liquid = document.getElementById("liquid");
  liquid.style.height = (cupVolume / 250) * 100 + "%";
  liquid.style.backgroundColor = `rgb(${Math.round(cupColor.r)}, ${Math.round(cupColor.g)}, ${Math.round(cupColor.b)})`;
  document.getElementById("current-vol").innerText = cupVolume;
  document.getElementById("current-color").innerText = "RGB(" + Math.round(cupColor.r) + ", " + Math.round(cupColor.g) + ", " + Math.round(cupColor.b) + ")";
}

function updateStockDisplay() {
  document.getElementById("stock-coffee").innerText = stock.coffee;
  document.getElementById("stock-milk").innerText = stock.milk;
  document.getElementById("stock-water").innerText = stock.water;
  document.getElementById("stock-chocolate").innerText = stock.chocolate;
}

function logMessage(msg) {
  var log = document.getElementById("log");
  log.innerHTML += "<br>> " + msg;
  log.scrollTop = log.scrollHeight;
}

function debugShowRecipe() {
  if (!currentRecipe) {
    console.log("ยังไม่มีสูตร!");
    return;
  }
  console.log("=== สูตรปัจจุบัน ===");
  console.log("ชื่อ:", currentRecipe.name);
  console.log("คำอธิบาย:", currentRecipe.description);
  console.log("ปริมาตรที่ต้องการ:", currentRecipe.requirements.minVol + "-" + currentRecipe.requirements.maxVol, "มล.");
  console.log("สีที่ต้องการ: RGB(" + currentRecipe.requirements.targetColor.r + ", " + currentRecipe.requirements.targetColor.g + ", " + currentRecipe.requirements.targetColor.b + ")");
  console.log("สูตร:", currentRecipe.ingredientsHint.join(", "));
  console.log("=== สถานะปัจจุบัน ===");
  console.log("ปริมาตรปัจจุบัน:", cupVolume, "มล.");
  console.log("สีปัจจุบัน: RGB(" + Math.round(cupColor.r) + ", " + Math.round(cupColor.g) + ", " + Math.round(cupColor.b) + ")");
  var volOk = cupVolume >= currentTarget.minVol && cupVolume <= currentTarget.maxVol;
  var colorDiffR = Math.abs(cupColor.r - currentTarget.targetColor.r);
  var colorDiffG = Math.abs(cupColor.g - currentTarget.targetColor.g);
  var colorDiffB = Math.abs(cupColor.b - currentTarget.targetColor.b);
  var colorOk = colorDiffR <= 50 && colorDiffG <= 50 && colorDiffB <= 50;
  console.log("ปริมาตรถูกต้อง:", volOk ? "✓" : "✗");
  console.log("สีถูกต้อง:", colorOk ? "✓" : "✗", "(ความต่าง: R:" + Math.round(colorDiffR) + " G:" + Math.round(colorDiffG) + " B:" + Math.round(colorDiffB) + ")");
  console.log("พร้อมเสิร์ฟ:", (volOk && colorOk) ? "✓" : "✗");
}

function debugAutoComplete() {
  if (!currentRecipe) {
    console.log("ยังไม่มีสูตร!");
    return;
  }
  resetCup();
  var ingredients = currentRecipe.ingredientsHint;
  var ingredientMap = {
    "Coffee": "coffee",
    "Milk": "milk",
    "Water": "water",
    "Chocolate": "chocolate"
  };
  console.log("=== เริ่มชงอัตโนมัติ ===");
  console.log("สูตร:", currentRecipe.name);
  for (var i = 0; i < ingredients.length; i++) {
    var hint = ingredients[i];
    var parts = hint.split(" x");
    if (parts.length === 2) {
      var ingredientName = parts[0].trim();
      var count = parseInt(parts[1]);
      var type = ingredientMap[ingredientName];
      if (type) {
        console.log("เพิ่ม", ingredientName, "x" + count);
        for (var j = 0; j < count; j++) {
          if (stock[type] >= 20 && cupVolume < 250) {
            add(type);
          } else {
            console.log("ไม่สามารถเพิ่ม", ingredientName, "ได้ (stock:", stock[type], "หรือแก้วเต็ม)");
            break;
          }
        }
      }
    }
  }
  console.log("=== เสร็จสิ้น ===");
  console.log("ปริมาตรสุดท้าย:", cupVolume, "มล.");
  console.log("สีสุดท้าย: RGB(" + Math.round(cupColor.r) + ", " + Math.round(cupColor.g) + ", " + Math.round(cupColor.b) + ")");
  debugShowRecipe();
}




window.debugShowRecipe = debugShowRecipe;
window.debugAutoComplete = debugAutoComplete;
