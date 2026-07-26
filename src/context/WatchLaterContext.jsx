import {createContext, useContext, useEffect, useState} from "react";

const WatchLaterContext = createContext();

const STORAGE_KEY = "nxtflix_watch_later";

const getInitialMovies = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
      return [];
    }

    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const WatchLaterProvider = ({children}) => {
  const [watchLater, setWatchLater] = useState(getInitialMovies);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(watchLater)
    );
  }, [watchLater]);

  const isInWatchLater = id =>
    watchLater.some(movie => movie.id === id);

  const toggleWatchLater = movie => {
    if (isInWatchLater(movie.id)) {
      setWatchLater(prev =>
        prev.filter(each => each.id !== movie.id)
      );
    } else {
      setWatchLater(prev => [...prev, movie]);
    }
  };

  return (
    <WatchLaterContext.Provider
      value={{
        watchLater,
        isInWatchLater,
        toggleWatchLater,
      }}
    >
      {children}
    </WatchLaterContext.Provider>
  );
};

export const useWatchLater = () =>
  useContext(WatchLaterContext);