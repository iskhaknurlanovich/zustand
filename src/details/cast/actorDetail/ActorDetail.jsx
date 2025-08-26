import React, { useEffect, useState } from "react";
import scss from "./ActorDetail.module.scss";
import { useMovieStore } from "../../../store/useMovieStore";
import { Link, useLocation, useParams } from "react-router-dom";
import { API_IMAGE } from "../../../api/api";
import Loading from "../../../ui/loading/Loading";

const ActorDetail = () => {
  const {
    cardActorMovies,
    cardActorInfo,
    getActorInfo,
    getActorMovies,
    getDetails,
    loader,
  } = useMovieStore();
  const { id } = useParams();
  const [show, setShow] = useState(430);
  const { state } = useLocation();

  const type = state?.type;

  useEffect(() => {
    getActorInfo(id);
    getActorMovies(id);
  }, [id]);

  // if (loader) {
  //   return (
  //     <div className={scss.loaderWrapper}>
  //       <div className={scss.loader}>Loading...</div>
  //     </div>
  //   );
  // }
  window.scrollTo(0, 0);
  return !loader ? (
    <div className={scss.actor}>
      <div className="container">
        <div className={scss.aboutActor}>
          <img
            className={scss.mainActorImg}
            src={
              cardActorInfo.profile_path
                ? `${API_IMAGE}/${cardActorInfo.profile_path}`
                : "https://cdn-icons-png.flaticon.com/512/6542/6542931.png"
            }
            alt={cardActorInfo.name}
          />
          <div className={scss.info}>
            <h1>{cardActorInfo.name}</h1>
            <div className={scss.biography}>
              <h2>Biography</h2>
              <p>
                <i>
                  {cardActorInfo.biography
                    ? cardActorInfo.biography.slice(0, show)
                    : "No data available"}
                </i>

                {cardActorInfo.biography &&
                  cardActorInfo.biography.length > 430 &&
                  (show <= 430 ? (
                    <span
                      onClick={() => setShow(cardActorInfo.biography.length)}
                    >
                      Read more...
                    </span>
                  ) : (
                    <span onClick={() => setShow(430)}>...Close</span>
                  ))}
              </p>
            </div>
            <div className={scss.fameFor}>
              <div className={scss.fameForTop}>
                <h2>Fame for</h2>
              </div>
              <div className={scss.fameForList}>
                {cardActorMovies.map((item, idx) => (
                  <Link to={`/${type}/${item.id}`} key={idx}>
                    <div onClick={() => getDetails(item.id)}>
                      <img
                        src={
                          item.backdrop_path
                            ? `${API_IMAGE}${item.backdrop_path}`
                            : "https://royalfurnituregallery.in/assets/images/fashion/product/55.jpg"
                        }
                        alt={item.title}
                      />
                      <p>
                        {item.title.length > 28
                          ? item.title.slice(0, 28) + "..."
                          : item.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className={scss.actorBottom}>
          {cardActorInfo.name ? (
            <div className={scss.div}>
              <h3>Name</h3>
              <p>{cardActorInfo.name}</p>
            </div>
          ) : (
            ""
          )}
          {cardActorInfo.known_for_department ? (
            <div className={scss.div}>
              <h3>Fame For</h3>
              <p>{cardActorInfo.known_for_department}</p>
            </div>
          ) : (
            ""
          )}
          {cardActorInfo.birthday ? (
            <div className={scss.div}>
              <h3>Birthday</h3>
              <p>{cardActorInfo.birthday}</p>
            </div>
          ) : (
            ""
          )}
          {cardActorInfo.place_of_birth ? (
            <div className={scss.div}>
              <h3>Зlace of birth</h3>
              <p>{cardActorInfo.place_of_birth}</p>
            </div>
          ) : (
            ""
          )}
          {cardActorInfo.also_known_as ? (
            <div className={scss.div}>
              <h3>Also known as</h3>
              <p>{cardActorInfo.also_known_as.map((item) => item)}</p>
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default ActorDetail;
