import { create } from "zustand";
import axios from "axios";
import { API_BASE, API_KEY } from "../api/api";

export const useMovieStore = create((set) => ({
  moviesPopular: [],
  moviesTrending: [],
  moviesTopRated: [],
  moviesBanner: [],
  cardDetail: [],
  cardActors: [],
  cardActorMovies: [],
  cardActorInfo: [],
  moviesTreiler: [],
  searchMovie: [],
  allMovies: [],
  allTvShows: [],

  genres: [],
  loader: false,

  data: [],

  getAllMovies: async (genre, sortBy) => {
    set({ loader: true });
    try {
      let allResults = [];
      for (let page = 1; page <= 10; page++) {
        let { data } = await axios.get(
          `${API_BASE}/discover/movie?api_key=${API_KEY}&include_adult=false&include_video=false&language=en-US&page=${page}&sort_by=${sortBy}&with_genres=${genre}`
        );
        allResults = allResults.concat(data.results);
      }
      set({ allMovies: allResults, loader: false });
    } catch (error) {
      console.error("getAllMovies error:", error);
      set({ loader: false });
    }
  },
  getTvShowGenres: async () => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/genre/tv/list?api_key=${API_KEY}&language=en-US`
      );
      set({ genres: data.genres, loader: false });
    } catch (error) {
      console.error("getTvShowGenres error:", error);
      set({ loader: false });
    }
  },
  getTvShowMovies: async (genre, sortBy) => {
    set({ loader: true });
    try {
      let allResults = [];
      for (let page = 1; page <= 20; page++) {
        let url = `${API_BASE}/discover/tv?api_key=${API_KEY}&include_adult=false&include_null_first_air_dates=false&language=en-US&page=${page}&sort_by=${sortBy}`;
        if (genre) {
          url += `&with_genres=${genre}`;
        }
        let { data } = await axios.get(url);
        allResults = allResults.concat(data.results);
      }
      set({ allTvShows: allResults, loader: false });
    } catch (error) {
      console.error("getTvShowMovies error:", error);
      set({ loader: false });
    }
  },
  getGenres: async () => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/genre/movie/list?api_key=${API_KEY}&language=en-US`
      );
      set({ genres: data.genres, loader: false });
    } catch (error) {
      console.error("getGenres error:", error);
      set({ loader: false });
    }
  },
  getBySearch: async (value) => {
    set({ loader: true });
    try {
      let resultSearch = [];
      for (let page = 1; page <= 5; page++) {
        let url = `${API_BASE}/search/movie?api_key=${API_KEY}&query=${value}`;
        url += `&page=${page}`;
        let { data } = await axios.get(url);
        resultSearch = resultSearch.concat(data.results);
      }

      set({ searchMovie: resultSearch, loader: false });
    } catch (error) {
      console.error("getBySearch error:", error);
      set({ loader: false });
    }
  },
  getMoviesTreiler: async (id, type) => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/${type}/${id}/videos?api_key=${API_KEY}&language=en-US`
      );
      set({ moviesTreiler: data.results, loader: false });
      console.log(data);
    } catch (error) {
      console.error("getMoviesTreiler error:", error);
      set({ loader: false });
    }
  },
  getActorInfo: async (id) => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/person/${id}?api_key=${API_KEY}&language=en-US`
      );
      set({ cardActorInfo: data, loader: false });
    } catch (error) {
      console.error("getActorInfo error:", error.message);
      set({ loader: false });
    }
  },
  getActorMovies: async (id) => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/person/${id}/movie_credits?api_key=${API_KEY}&language=en-US`
      );
      console.log(data);
      set({ cardActorMovies: data.cast, loader: false });
    } catch (error) {
      console.error("getActorMovies error:", error);
      set({ loader: false });
    }
  },
  getActors: async (id, type) => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/${type}/${id}/credits?api_key=${API_KEY}&language=en-US`
      );
      set({ cardActors: data.cast, loader: false });
    } catch (error) {
      console.error("getActors error:", error);
      set({ loader: false });
    }
  },
  getDetails: async (id, type) => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/${type}/${id}?api_key=${API_KEY}&language=en-US`
      );
      set({ cardDetail: data, loader: false });
    } catch (error) {
      console.error("getDetails error:", error);
      set({ loader: false });
    }
  },
  getBanner: async () => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=15`
      );
      set({ moviesBanner: data.results, loader: false });
    } catch (error) {
      console.error("getBanner error:", error);
      set({ loader: false });
    }
  },
  getTrending: async (toggle) => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/trending/movie/${
          toggle ? "day" : "week"
        }?api_key=${API_KEY}`
      );
      set({ moviesTrending: data.results, loader: false });
    } catch (error) {
      console.error("getTrending error:", error);
      set({ loader: false });
    }
  },
  getPopular: async (toggle) => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/${
          toggle ? "movie" : "tv"
        }/popular?api_key=${API_KEY}&language=en-US&page=1`
      );
      set({ moviesPopular: data.results, loader: false });
    } catch (error) {
      console.error("getPopular error:", error);
      set({ loader: false });
    }
  },
  getTopRated: async (toggle) => {
    set({ loader: true });
    try {
      let { data } = await axios.get(
        `${API_BASE}/${
          toggle ? "movie" : "tv"
        }/top_rated?api_key=${API_KEY}&language=en-US&page=1`
      );
      set({ moviesTopRated: data.results, loader: false });
    } catch (error) {
      console.error("getTopRated error:", error);
      set({ loader: false });
    }
  },

  addFavorite: (newProject) => {
    try {
      let { data } = JSON.parse(localStorage.getItem("key")) || [];
      data.push(newProject);
      localStorage.setItem("key", JSON.stringify(data));
      set({ data: data });
    } catch (error) {
      console.error("getBySearch error:", error);
    }
  },
}));
