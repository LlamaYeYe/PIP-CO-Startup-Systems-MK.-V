// PIP-CO Startup Systems - boot wrapper (Pip-Boy 3000 Mk V). Loaded by the menu from USER/STARTUP_ANIMATIONS/STARTUP_RUNTIME.min.js.
// It leaves a factory on Pip.startupanimationsModule; the menu calls it and puts the wrapper it returns in place of the OS function playBootAnimation.
// The wrapper runs the stock function unchanged, except for two things while it runs:
//  1. Pip.videoStart is shadowed: the stock boot movie (BOOT/BOOT.avi) is swapped for the chosen file. The shadow removes itself on first use and when the stock function returns.
//  2. The stock function adds a listener for the end of that movie; it shows the Vault Boy "Success!" screen (UI/THUMBUP.avi) and then plays the done sound and opens the main menu.
//     With a PIP-CO startup chosen that screen is left out: when the chosen file ends, that listener is run once with the global g swapped for a throwaway 8x8 picture (so whatever it
//     draws goes nowhere) and no movie started, and the listener it adds for the end of the Vault Boy movie is called straight away, so the two second wait and the
//     main menu follow the chosen file. The done sound (BOOT_DONE.wav) that the stock step plays belongs to that Vault Boy screen, so it is left out as well (any other sound passes). If the listener does not do what is expected (an exception, or no new listener), it is run again, for real, so the stock "Success!" screen
//     shows and nothing is lost.
// The default bootup is the stock function itself (the menu puts it back), so it keeps the Vault Boy.
// pipcoCat 2 marks the 29-startup catalog of this version of the menu.
Pip.startupanimationsModule = function (stock, path, x, y, timeoutMs, index) {
  function wrapper(arg) {
    var bootRemove, onStopped, stopped, success;
    function skip() {
      var next,
        real = g;
      Pip.removeListener('videoStopped', skip);
      Pip.videoStart = function () {};
      Pip.on = function (name, fn) {
        if (name == 'videoStopped') next = fn;
      };
      try {
        g = Graphics.createArrayBuffer(8, 8, 1);
        success();
      } catch (error) {
        next = undefined;
      }
      g = real;
      delete Pip.videoStart;
      delete Pip.on;
      if (next) {
        // the step after the Vault Boy movie plays the done sound (BOOT_DONE.wav): left out, it belongs to the Vault Boy screen
        Pip.audioStart = function (file) {
          if (file != 'BOOT/BOOT_DONE.wav') {
            delete Pip.audioStart;
            Pip.audioStart(file);
          }
        };
        try {
          next();
        } finally {
          delete Pip.audioStart;
        }
      } else success();
    }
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
          Pip.on = function (name, fn) {
            delete Pip.on;
            if (name == 'videoStopped' && !success) {
              success = fn;
              fn = skip;
            }
            Pip.on(name, fn);
          };
          return;
        } catch (error) {}
      }
      Pip.videoStart(file, options);
    };
    try {
      return stock(arg);
    } finally {
      delete Pip.videoStart;
      delete Pip.on;
      bootRemove = Pip.remove;
    }
  }
  wrapper.pipcoStock = stock;
  wrapper.pipcoIndex = index;
  wrapper.pipcoCat = 2;
  return wrapper;
};
