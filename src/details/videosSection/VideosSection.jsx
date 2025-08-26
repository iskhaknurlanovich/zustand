import { useLocation, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useMovieStore } from "../../store/useMovieStore";
import Loading from "../../ui/loading/Loading";
const VideoSection = ({ setOff }) => {
  const { id } = useParams();
  const { moviesTreiler, getMoviesTreiler, loader } = useMovieStore();
  const { state } = useLocation();
  const type = state?.type;
  useEffect(() => {
    getMoviesTreiler(id, type);
  }, [id]);
  const trailer = moviesTreiler.find(
    (item) => item.type === "Trailer" && item.site === "YouTube"
  );

  return (
    <div onClick={setOff}>
      <iframe
        width="700"
        height="415"
        src={`https://www.youtube.com/embed/${
          trailer == undefined || trailer.key
        }`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Movie Trailer"
      />
      <button
        style={{
          background: "red",
          color: "white",
          padding: "5px 10px",
          border: "none",
        }}
      >
        close
      </button>
    </div>
  );
};

export default VideoSection;
