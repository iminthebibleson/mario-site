import styles from "./SwitchOLED.module.css";
import { site } from "@/lib/site";

export type Colorway = "white" | "neon" | "red";

export default function SwitchOLED({ colorway = "white" }: { colorway?: Colorway }) {
  return (
    <div className={styles.wrap}>
      <div
        className={`${styles.console} ${styles[colorway]}`}
        role="img"
        aria-label="Nintendo Switch OLED playing a custom level"
      >
        {/* Left Joy-Con: minus, stick (top), d-pad buttons (middle), capture (bottom) */}
        <div className={`${styles.joy} ${styles.joyL}`}>
          <span className={styles.minus} />
          <span className={`${styles.stick} ${styles.stickL}`} />
          <span className={`${styles.cluster} ${styles.dpad}`}>
            <span className={`${styles.btn} ${styles.n}`}>▲</span>
            <span className={`${styles.btn} ${styles.e}`}>▶</span>
            <span className={`${styles.btn} ${styles.s}`}>▼</span>
            <span className={`${styles.btn} ${styles.w}`}>◀</span>
          </span>
          <span className={styles.capture} />
        </div>

        <div className={styles.body}>
          <div className={styles.screen}>
            <div className={styles.sky} />
            <span className={`${styles.cloud} ${styles.c1}`} />
            <span className={`${styles.cloud} ${styles.c2}`} />
            <span className={`${styles.hill} ${styles.h1}`} />
            <span className={`${styles.hill} ${styles.h2}`} />
            <div className={styles.blocks}>
              <span className={styles.brick} />
              <span className={styles.qwrap}>
                <span className={styles.coin} />
                <span className={styles.qblock}>?</span>
              </span>
              <span className={styles.brick} />
            </div>
            <span className={styles.pipe} />
            <span className={styles.player} />
            <div className={styles.ground} />
            <div className={styles.hud}>
              <span>STEAM’S DX</span>
              <span>WORLD 1-1</span>
              <span>{site.version.toUpperCase()}</span>
            </div>
            <div className={styles.boot}><span>NSMBU DX MODDING</span></div>
          </div>
        </div>

        {/* Right Joy-Con: plus, ABXY (top), stick (middle), home (bottom) */}
        <div className={`${styles.joy} ${styles.joyR}`}>
          <span className={styles.plus} />
          <span className={`${styles.cluster} ${styles.abxy}`}>
            <span className={`${styles.btn} ${styles.n}`}>X</span>
            <span className={`${styles.btn} ${styles.e} ${styles.a}`}>A</span>
            <span className={`${styles.btn} ${styles.s}`}>B</span>
            <span className={`${styles.btn} ${styles.w}`}>Y</span>
          </span>
          <span className={`${styles.stick} ${styles.stickR}`} />
          <span className={styles.home} />
        </div>
      </div>
      <div className={styles.shadow} />
    </div>
  );
}
