// GLTFLoader comes from the Three.js addons module (NOT from MindAR global THREE)
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

// THREE and MindARThree come from the MindAR global UMD build
const THREE = window.MINDAR.IMAGE.THREE;
const MindARThree = window.MINDAR.IMAGE.MindARThree;

// -------------------------- STORY DATA --------------------------
const STORY_PAGES = [
  {
    index: 0,
    model: "/Grup14/assets/models/page1.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 1: The Giant Tree of Nunuk Ragang", text: "Thousands of years ago, there stood a giant fig tree called Nunuk Ragang." },
      ms: { title: "Halaman 1: Nunuk Ragang dan Ayam Jantan Sakti", text: "Beribu-ribu tahun dahulu, terdapat sebuah pokok ara gergasi bernama Nunuk Ragang." },
      ds: { title: "Halaman 1: E Nunuk Ragang om E Manuk Tandaa Osonduh", text: "Pipiro neribo taun di nakatalib waro et iso o poon do kayu." }
    }
  },
  {
    index: 1,
    model: "/Grup14/assets/models/page2.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 2: The First Humans", text: "One day, the Magical Rooster scratched the ground and the first humans appeared." },
      ms: { title: "Halaman 2: Manusia Pertama", text: "Pada suatu hari, Ayam Jantan Sakti mengkais tanah dan muncul manusia pertama." },
      ds: { title: "Halaman 2: Tulun Pertama", text: "Insan tadau et tandaa tagayo om esunduh mangakai ngakai dit tanah." }
    }
  },
  {
    index: 2,
    model: "/Grup14/assets/models/page3.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 3: Life at Nunuk Ragang", text: "The early settlers lived peacefully under the big fig tree and shared food together." },
      ms: { title: "Halaman 3: Kehidupan di Nunuk Ragang", text: "Para penduduk awal hidup dengan aman di bawah pokok ara besar dan berkongsi makanan bersama." },
      ds: { title: "Halaman 3: Kinoyon di Nunuk Ragang", text: "Iko tulun nababayo noh gompion do pomorohon di poon om mongorion do kanon." }
    }
  },
  {
    index: 3,
    model: "/Grup14/assets/models/page4.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 4: The Village Leaders", text: "Wise elders became leaders to guide the community and keep peace." },
      ms: { title: "Halaman 4: Ketua Kampung", text: "Orang tua yang bijak menjadi pemimpin untuk membimbing masyarakat dan menjaga keamanan." },
      ds: { title: "Halaman 4: Tuguvou do Kg", text: "E tinaa’ noh om pomonduk do tulun, mongorion do kapaiasan." }
    }
  },
  {
    index: 4,
    model: "/Grup14/assets/models/page5.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 5: Farming and Hunting", text: "The people grew crops and hunted animals to feed their families." },
      ms: { title: "Halaman 5: Bertani dan Memburu", text: "Masyarakat menanam tanaman dan memburu haiwan untuk memberi makan keluarga." },
      ds: { title: "Halaman 5: Momopog om Manangay", text: "Iko tulun momopog do tanom om manangay do binatang pinakanon." }
    }
  },
  {
    index: 5,
    model: "/Grup14/assets/models/page6.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 6: Traditional Rituals", text: "They held special rituals to thank the spirits and the land for blessings." },
      ms: { title: "Halaman 6: Upacara Tradisional", text: "Mereka mengadakan upacara khas untuk berterima kasih kepada roh dan tanah atas rezeki." },
      ds: { title: "Halaman 6: Bobohizan", text: "Iko bobohizan mamantai upacara, momianan do kaanu di pomorohon." }
    }
  },
  {
    index: 6,
    model: "/Grup14/assets/models/page7.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 7: Making Handicrafts", text: "Men and women made beautiful baskets, cloths and tools from natural materials." },
      ms: { title: "Halaman 7: Membuat Kraftangan", text: "Lelaki dan wanita membuat bakul, kain dan alatan yang cantik daripada bahan semula jadi." },
      ds: { title: "Halaman 7: Monggawai Kraf", text: "Iko tulun monggawai sorompon, kain om alatan mantad kayu om bambu." }
    }
  },
  {
    index: 7,
    model: "/Grup14/assets/models/page8.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 8: Stories and Songs", text: "Elders told stories and sang folk songs to pass knowledge to children." },
      ms: { title: "Halaman 8: Cerita dan Lagu", text: "Orang tua bercerita dan menyanyi lagu rakyat untuk menyampaikan ilmu kepada kanak-kanak." },
      ds: { title: "Halaman 8: Rinait om Lagu", text: "E tinaa’ momorinait om mongorol lagu, mokoinsan do anak-anak." }
    }
  },
  {
    index: 8,
    model: "/Grup14/assets/models/page9.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 9: Time to Separate", text: "As the community grew bigger, they decided to split and find new homes." },
      ms: { title: "Halaman 9: Masa Berpisah", text: "Apabila masyarakat semakin besar, mereka memutuskan untuk berpisah dan mencari rumah baru." },
      ds: { title: "Halaman 9: Momisok", text: "Pogosu do tulun, nokomisiok om mangalai do pogianon baru." }
    }
  },
  {
    index: 9,
    model: "/Grup14/assets/models/page10.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 10: The Journey Begins", text: "Groups left Nunuk Ragang and travelled to different parts of Sabah." },
      ms: { title: "Halaman 10: Perjalanan Bermula", text: "Kumpulan-kumpulan meninggalkan Nunuk Ragang dan mengembara ke seluruh Sabah." },
      ds: { title: "Halaman 10: Ponongou", text: "Iko pomogunan nokopuang mantad Nunuk Ragang, ponongou ko Sabah." }
    }
  },
  {
    index: 10,
    model: "/Grup14/assets/models/page11.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 11: New Settlements", text: "Each group built new villages and kept their Kadazan-Dusun culture alive." },
      ms: { title: "Halaman 11: Penempatan Baru", text: "Setiap kumpulan membina kampung baru dan mengekalkan budaya Kadazan-Dusun." },
      ds: { title: "Halaman 11: Pogianon Baru", text: "Iko pomogunan mumban kampung baru, mongorion do budaya Kadazan Dusun." }
    }
  },
  {
    index: 11,
    model: "/Grup14/assets/models/page12.glb",
    scale: 0.5,
    position: [0, 0, 0.1],
    content: {
      en: { title: "Page 12: Our Heritage", text: "Nunuk Ragang remains the important birthplace of the Kadazan-Dusun people of Sabah." },
      ms: { title: "Halaman 12: Warisan Kita", text: "Nunuk Ragang kekal sebagai tempat kelahiran penting masyarakat Kadazan-Dusun di Sabah." },
      ds: { title: "Halaman 12: Warisan Tadao", text: "Nunuk Ragang noh kaanu do pinoyouan tulun Kadazan Dusun id Sabah." }
    }
  }
];


// -------------------------- STATE & DOM --------------------------
let currentLanguage = "en";
let activePageIndex = null;
const audioPlayer = new Audio();
const loadedModels = [];
let mindar;
let renderer, scene, camera;
const clock = new THREE.Clock();

// ---- Drag-to-rotate + pinch-zoom state ----
const pointers = new Map();   // pointerId -> { x, y }
const dragState = { dragging: false, lastX: 0, lastY: 0 };
const pinchState = { active: false, startDist: 0, startScale: 1 };
const ROTATE_SPEED = 0.006;   // lower = slower rotation
const MAX_PITCH = Math.PI / 3; // limit up/down tilt
const ZOOM_MIN = 0.25;         // smallest model size
const ZOOM_MAX = 2.5;          // largest model size

const uiBottom = document.getElementById("ui-bottom");
const scanHint = document.getElementById("scan-hint");
const pageTitleEl = document.getElementById("page-title");
const storyTextEl = document.getElementById("story-subtitle");
const replayBtn = document.getElementById("replay-btn");
const langButtons = document.querySelectorAll(".lang-btn");

// -------------------------- UI & AUDIO --------------------------
const LANG_FOLDER = { en: "en", ms: "bm", ds: "ds" };
const LANG_SUFFIX = { en: "BI", ms: "BM", ds: "BD" };

function buildAudioSrc(index) {
  const pageNumber = index + 1;
  const folder = LANG_FOLDER[currentLanguage];
  const suffix = LANG_SUFFIX[currentLanguage];
  return `/Grup14/assets/audio/${folder}/MS${pageNumber}-${suffix}.mp3`;
}

function updateUIAndAudio(index, autoPlay = true) {
  const pageData = STORY_PAGES[index];
  if (!pageData || !storyTextEl) return;

  const localized = pageData.content[currentLanguage];
  pageTitleEl.textContent = localized.title;
  storyTextEl.textContent = localized.text;

  audioPlayer.src = buildAudioSrc(index);
  console.log("Audio path:", audioPlayer.src);

  if (autoPlay) {
    audioPlayer.play().catch((err) => {
      console.warn("Tap the screen / Replay button to unlock audio:", err);
    });
  }
}

function playAllClips(modelItem) {
  modelItem.clips.forEach((clip) => {
    modelItem.mixer.clipAction(clip).reset().play();
  });
}

// ✅ FIXED: pass index as parameter, closure bug solved
function onPageDetected(modelItem, index) {
  activePageIndex = index;
  scanHint.style.display = "none";
  uiBottom.style.display = "block";
  updateUIAndAudio(index, true);

  // Hide ALL other models first (prevent overlapping wrong model)
  loadedModels.forEach(item => {
    item.model.visible = false;
    if(item.mixer) item.mixer.stopAllAction();
  });

  modelItem.model.visible = true;
  // Reset manual rotation and zoom for the newly shown model
  modelItem.rotationGroup.rotation.set(0, 0, 0);
  modelItem.rotationGroup.scale.setScalar(1);
  playAllClips(modelItem);
  console.log(`✅ Marker ${index} FOUND`);
}

function onPageLost(modelItem, index) {
  console.log(`❌ Marker ${index} LOST`);
  if (activePageIndex === index) {
    activePageIndex = null;
    uiBottom.style.display = "none";
    scanHint.style.display = "block";
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
  }
  modelItem.model.visible = false;
  if (modelItem.mixer) modelItem.mixer.stopAllAction();
}

// -------------------------- DRAG TO ROTATE --------------------------
function getActiveModelItem() {
  return loadedModels.find((m) => m.model.visible) || null;
}

function pointerDistance() {
  const pts = [...pointers.values()];
  return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
}

function setupDragControls() {
  const container = document.querySelector("#ar-container") || renderer.domElement;
  container.style.touchAction = "none";

  const isUiTap = (e) =>
    e.target.closest && e.target.closest(".lang-btn, #replay-btn, #ui-top, #ui-bottom");

  container.addEventListener("pointerdown", (e) => {
    if (isUiTap(e)) return;
    const item = getActiveModelItem();
    if (!item) {
      console.log("Touch ignored: no active visible model");
      return;
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { container.setPointerCapture(e.pointerId); } catch (_) {}

    if (pointers.size === 1) {
      // Single finger: rotate
      dragState.dragging = true;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;
    } else if (pointers.size === 2) {
      // Two fingers: start pinch zoom
      dragState.dragging = false;
      pinchState.active = true;
      pinchState.startDist = pointerDistance();
      pinchState.startScale = item.rotationGroup.scale.x || 1;
    }
  });

  container.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const item = getActiveModelItem();
    if (!item) return;
    const group = item.rotationGroup;

    if (pointers.size === 2 && pinchState.active) {
      // Pinch zoom
      const newDist = pointerDistance();
      if (pinchState.startDist > 0) {
        let scale = pinchState.startScale * (newDist / pinchState.startDist);
        scale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, scale));
        group.scale.setScalar(scale);
      }
      return;
    }

    if (pointers.size === 1 && dragState.dragging) {
      // Single finger rotate
      const dx = e.clientX - dragState.lastX;
      const dy = e.clientY - dragState.lastY;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;

      group.rotation.y += dx * ROTATE_SPEED;  // left/right rotate
      group.rotation.x += dy * ROTATE_SPEED;  // up/down tilt
      group.rotation.x = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, group.rotation.x));
    }
  });

  // Desktop mouse-wheel zoom
  container.addEventListener("wheel", (e) => {
    e.preventDefault();
    const item = getActiveModelItem();
    if (!item) return;
    const group = item.rotationGroup;
    let scale = group.scale.x * (e.deltaY < 0 ? 1.1 : 0.9);
    scale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, scale));
    group.scale.setScalar(scale);
  }, { passive: false });

  const endTouch = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchState.active = false;
    if (pointers.size === 0) {
      dragState.dragging = false;
    } else {
      // One finger left after pinch: reset rotate anchor to avoid a jump
      const remaining = [...pointers.values()][0];
      dragState.lastX = remaining.x;
      dragState.lastY = remaining.y;
      dragState.dragging = true;
    }
  };
  container.addEventListener("pointerup", endTouch);
  container.addEventListener("pointercancel", endTouch);
  container.addEventListener("pointerleave", endTouch);
}

// -------------------------- EVENTS --------------------------
langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    langButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentLanguage = btn.getAttribute("data-lang");
    if (activePageIndex !== null) {
      updateUIAndAudio(activePageIndex, true);
    }
  });
});

if (replayBtn) {
  replayBtn.addEventListener("click", () => {
    if (activePageIndex !== null) {
      audioPlayer.currentTime = 0;
      audioPlayer.play();
    }
  });
}

// -------------------------- START AR --------------------------
async function startAR() {
  try {
    mindar = new MindARThree({
      container: document.querySelector("#ar-container"),
      imageTargetSrc: "/Grup14/assets/targets/target1.mind",
      maxTrack: 1
    });

    scene = mindar.scene;
    camera = mindar.camera;
    renderer = mindar.renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.8);
    directionalLight.position.set(1, 2, 2);
    scene.add(directionalLight);

    // Setup DRACO for compressed glb
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    // ✅ FIX: use IIFE to lock index value for each marker
    STORY_PAGES.forEach((page) => {
      (function(pageData){
        const anchor = mindar.addAnchor(pageData.index);

        gltfLoader.load(
          pageData.model,
          (gltf) => {
            const model = gltf.scene;
            model.scale.set(pageData.scale, pageData.scale, pageData.scale);
            model.position.set(...pageData.position);
            model.visible = false;

            // Wrapper group for manual drag rotation (does not break marker tracking)
            const rotationGroup = new THREE.Group();
            rotationGroup.add(model);
            anchor.group.add(rotationGroup);

            const mixer = new THREE.AnimationMixer(model);
            const clips = gltf.animations || [];
            if (clips.length > 0) {
              console.log("✅ All animations loaded:", clips.length);
              clips.forEach((clip) => {
                const clipAction = mixer.clipAction(clip);
                clipAction.loop = THREE.LoopRepeat;
                clipAction.timeScale = 0.6; // animation speed (1 = normal)
              });
            } else {
              console.log("❌ NO animation inside GLB file");
            }

            const modelItem = { model, anchor, mixer, clips, rotationGroup };
            loadedModels.push(modelItem);

            anchor.onTargetFound = () => onPageDetected(modelItem, pageData.index);
            anchor.onTargetLost = () => onPageLost(modelItem, pageData.index);
          },
          undefined,
          (error) => {
            console.error(`❌ Page ${pageData.index + 1}: FAILED TO LOAD`, error);
          }
        );
      })(page);
    });

    await mindar.start();

    setupDragControls();

    renderer.setAnimationLoop(() => {
      const delta = clock.getDelta();
      loadedModels.forEach((item) => {
        if (item.model.visible && item.mixer) {
          item.mixer.update(delta);
        }
      });
      renderer.render(scene, camera);
    });
  } catch (err) {
    console.error("AR Error:", err);
    if (scanHint) scanHint.textContent = "Failed to start AR. Allow camera permission.";
  }
}

startAR();
