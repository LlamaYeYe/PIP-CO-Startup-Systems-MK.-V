// PIP-CO Startup Systems - boot wrapper (Pip-Boy 3000 Mk V). Loaded by the menu from USER/STARTUP_ANIMATIONS/STARTUP_RUNTIME.min.js.
// It leaves a factory on Pip.startupanimationsModule; the menu calls it and puts the wrapper it returns in place of the OS function playBootAnimation.
// The wrapper runs the stock function unchanged, except that while it runs Pip.videoStart is shadowed: the stock boot movie (BOOT/BOOT.avi) is swapped for the chosen file.
// The shadow removes itself on first use and when the stock function returns. pipcoCat 2 marks the 29-startup catalog of this version of the menu.
Pip.startupanimationsModule = function (stock, path, x, y, timeoutMs, index) {
  function wrapper(arg) {
    var bootRemove, onStopped, stopped;
    Pip.videoStart = function (file, options) {
      delete Pip.videoStart;
      if (file == 'BOOT/BOOT.avi') {
        try {
          g.clear();
          Pip.videoStart(path, { x: x, y: y });
          onStopped = function () {
            stopped = 1;
            Pip.removeListener('videoStopped', onStopped);
          };
          Pip.on('videoStopped', onStopped);
          setTimeout(function () {
            Pip.removeListener('videoStopped', onStopped);
            if (!stopped && Pip.remove === bootRemove) Pip.videoStop();
          }, timeoutMs);
          return;
        } catch (error) {}
      }
      Pip.videoStart(file, options);
    };
    try {
      return stock(arg);
    } finally {
      delete Pip.videoStart;
      bootRemove = Pip.remove;
    }
  }
  wrapper.pipcoStock = stock;
  wrapper.pipcoIndex = index;
  wrapper.pipcoCat = 2;
  return wrapper;
};
