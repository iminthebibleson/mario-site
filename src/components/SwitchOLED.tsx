import styles from "./SwitchOLED.module.css";
import Image from "next/image";

export type Colorway = "white" | "neon" | "red";

export default function SwitchOLED({ colorway = "white" }: { colorway?: Colorway }) {
  return (
    <div className={styles.wrap}>
      <div
        className={`${styles.console} ${styles[colorway]}`}
        aria-label="Nintendo Switch OLED displaying Steam’s New Super Mario Bros. Deluxe"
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
            <Image src="/HeroBanner.png" alt="Steam’s New Super Mario Bros. Deluxe title screen" fill priority className={styles.screenImage} />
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
