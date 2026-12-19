// Level map. Each character is one 16x16 tile:
//   #  solid ground          =  one-way platform (jump up through it)
//   P  player start          B  banana (collectible)
//   E  enemy                 G  goal flag
//   C  respawn flag (sets where you come back after falling in a pit)
// Rows don't need to be the same length; short rows are padded with empty space.
// To make bigger levels, consider the Tiled editor (https://www.mapeditor.org/),
// which Phaser can load directly.
export const LEVEL_1: string[] = [
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "                                                                                                                                    ##",
  "                                                                                                                                    ##",
  "                                                                                          BB                                        ##",
  "                                                                                         ====                                       ##",
  "                                                      B B                                                                           ##",
  "                                                     =====                                                                          ##",
  "                           B B                                                      ====                                            ##",
  "                          =====                                                                                                     ##",
  "             B                                =====                                                                                 ##",
  "        B B=====                            #                 BB               ###                      BBBBB                       ##",
  "                      ###                   #                                #####                                                  ##",
  "   P            C     ###   E    C          #     E        C            E  #######    E  C          E         E              G      ##",
  "##################  ###############   #######################    ##########################   ########################################",
  "##################  ###############   #######################    ##########################   ########################################",
  "##################  ###############   #######################    ##########################   ########################################",
  "##################  ###############   #######################    ##########################   ########################################",
];
