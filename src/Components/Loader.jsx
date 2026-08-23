import { useProgress } from "@react-three/drei"

export default function Loader() {
  const { progress } = useProgress()

  return (
    <div className="loader">
      <div
        className="loader-bar"
        style={{ width: `${progress}%` }}
      />

      <div className="loader-text">
        {Math.round(progress)}%
      </div>
    </div>
  );
}
