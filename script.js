"use strict";

var canvas  = null;
var ctx     = null;

var uploaded_image = null;

var SCREEN_WIDTH  = 600;
var SCREEN_HEIGHT = 600;

var movement_statistics_up      = 0;
var movement_statistics_down    = 0;
var movement_statistics_left    = 0;
var movement_statistics_right   = 0;

var PIXEL_DIRECTION__UP    = 0;
var PIXEL_DIRECTION__DOWN  = 1;
var PIXEL_DIRECTION__LEFT  = 2;
var PIXEL_DIRECTION__RIGHT = 3;

const CTX_PIXEL_DATA_STRUCTURE_SIZE = 4;
var PIXEL_DATA_STRUCTURE = {
    RED     : 0,
    GREEN   : 1,
    BLUE    : 2,
    ALPHA   : 3
};

var image_data = null;

////////////////////////////
//          draw          //
// Function:              //
//     Main draw function //
// Return value:          //
//     None               //
////////////////////////////
function draw()
{
    pixelBattle();

    if ($('#html_moveredup_checkbox').is(":checked"))
    {
        moveRedUp();
    }

    if ($('#html_moveblueteam_checkbox').is(":checked"))
    {
        moveBlueLeft();
    }

    if ($('#html_movegreendown_checkbox').is(":checked"))
    {
        moveGreenDown();
    }
    
    //averageEveryFour();

    ctx.putImageData(image_data, 0, 0);

    // updateStatistics();

    window.requestAnimationFrame(draw);
}

var image_loader = null;

$(document).ready(()=>{
    canvas  = $("#canvas")[0];
    ctx     = $("#canvas")[0].getContext('2d');

    // Initialize file handling objects
    image_loader = document.getElementById('input_file');
    image_loader.addEventListener('change', loadImage, false);

    //image_data = ctx.createImageData(SCREEN_WIDTH, SCREEN_HEIGHT);

    // ctx.putImageData(image_data, 0, 0);

    //randomizeImageData();
    //generateGameImadeData();
});

//////////////////////////////////////////
//              loadImage               //
// Function:                            //
//     Loads an image on to the canvas  //
// Return value:                        //
//     None                             //
//////////////////////////////////////////
function loadImage(e)
{
    var reader = new FileReader();
    
    reader.onload = function(event) {
        var img = new Image();
        img.onload = function() {
            canvas.width = img.width;
            canvas.height = img.height;

            SCREEN_WIDTH = img.width;
            SCREEN_HEIGHT = img.height;
            
            ctx.drawImage(img, 0, 0);
            
            // Start initializing the program
            pixelBattle_Initialize();
        }
        
        img.src = event.target.result;
    }
    
    reader.readAsDataURL(e.target.files[0]);
}

//////////////////////////////////////////////////////////////////
//                    pixelBattle_Initialize                    //
// Function:                                                    //
//     Initializes global variables and calls the draw function //
//  Return value:                                               //
//     None                                                     //
//////////////////////////////////////////////////////////////////
function pixelBattle_Initialize()
{
    window.cancelAnimationFrame(draw);
    
    // Initalize the data handling object
    image_data = ctx.getImageData(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    draw();
}

//////////////////////////////////////////////////////////////////////
//                           pixelBattle                            //
// Function:                                                        //
//     Runs the pixel battle game                                   //
//     R = Health                                                   //
//     G = Attack                                                   //
//     B = Team (0 or 255)                                          //
//                                                                  //
//     Any pixel that reaches 0 HP gets converted to the other team //
//  Return value:                                                   //
//     None                                                         //
//////////////////////////////////////////////////////////////////////
function pixelBattle()
{
    for (var x = 1; x < SCREEN_WIDTH - 1; x++)
    {
        for (var y = 1; y < SCREEN_HEIGHT - 1; y++)
        {
            //var pixel_index_middle  = ((y        * SCREEN_WIDTH) +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            //var pixel_index_up      = (((y - 1)  * SCREEN_WIDTH) +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            //var pixel_index_down    = (((y + 1)  * SCREEN_WIDTH) +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            //var pixel_index_left    = ((y        * SCREEN_WIDTH) + (x - 1)) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            //var pixel_index_right   = ((y        * SCREEN_WIDTH) + (x + 1)) * CTX_PIXEL_DATA_STRUCTURE_SIZE;

            //var pixel_middle    = getPixel(pixel_index_middle   );
            //var pixel_up        = getPixel(pixel_index_up       );
            //var pixel_down      = getPixel(pixel_index_down     );
            //var pixel_left      = getPixel(pixel_index_left     );
            //var pixel_right     = getPixel(pixel_index_right    );

            var pixel_middle    = getPixel2D(x    , y    );
            var pixel_up        = getPixel2D(x    , y - 1);
            var pixel_down      = getPixel2D(x    , y + 1);
            var pixel_left      = getPixel2D(x - 1, y    );
            var pixel_right     = getPixel2D(x + 1, y    );

            //var pixel_data_indexes = [pixel_index_middle,
            //                          pixel_index_up,
            //                          pixel_index_down,
            //                          pixel_index_left,
            //                          pixel_index_right];
            var pixel_list = [pixel_up,
                              pixel_down,
                              pixel_left,
                              pixel_right];
            var random_pixel_index = Math.floor(Math.random() * 4);
            var random_pixel = pixel_list[random_pixel_index];
            
            // If this pixel is not on my team
            //if (isPixelOnMyTeam(pixel_middle, random_pixel))
            if (pixel_middle.b != random_pixel.b)
            {
                // Attack him
                //attackPixel(pixel_middle, random_pixel);

                // Is he dead?
                if (isPixelDead(random_pixel))
                {
                    // He is now on my team
                    random_pixel.b = pixel_middle.b;

                    // Re-randomize his health
                    random_pixel.r = Math.floor(Math.random() * 255);

                    // Re-randomize his attack
                    random_pixel.g = Math.floor(Math.random() * 255);
                }

                //setPixel(pixel_data_indexes[random_pixel_index], random_pixel.r, random_pixel.g, random_pixel.b, random_pixel.a);
                setPixel2D(x, y, random_pixel.r, random_pixel.g, random_pixel.b, random_pixel.a);
            } // End of if (isPixelOnMyTeam(pixel_middle != random_pixel)

            /* If you want statistics about the randomness of the rng
            switch (random_pixel_index)
            {
                case PIXEL_DIRECTION__UP   : { movement_statistics_up++   ; break; }
                case PIXEL_DIRECTION__DOWN : { movement_statistics_down++ ; break; }
                case PIXEL_DIRECTION__LEFT : { movement_statistics_left++ ; break; }
                case PIXEL_DIRECTION__RIGHT: { movement_statistics_right++; break; }
            } // end of switch (random_pixel_direction)
            */
        } // end of for (var y = 1; y < SCREEN_HEIGHT - 1; y++)

    } // end of for (var x = 1; x < SCREEN_WIDTH - 1; x++)

} // end of pixelBattle()

///////////////////////////////////////////////////////////////////////////////
//                            isPixelOnMyTeam                                //
// Function:                                                                 //
//     Determines if the pixels are on the same team based on the blue color //
// Return value:                                                             //
//     Boolean                                                               //
///////////////////////////////////////////////////////////////////////////////
function isPixelOnMyTeam(pixel_a, pixel_b)
{
    return pixel_a.b == pixel_b.b;
}

/////////////////////////////////////////
//            isPixelDead              //
// Function:                           //
//     Determines if the pixel is dead //
// Return value:                       //
//     Boolean                         //
/////////////////////////////////////////
function isPixelDead(pixel_a)
{
    // return pixel_a.r <= 0;
    // return pixel_a <= 0;
    return false;
}

///////////////////////////////
//        attackPixel        //
// Function:                 //
//     Attacks another pixel //
//     'a' attacks 'b'       //
// Return value:             //
//     Boolean               //
///////////////////////////////
function attackPixel(pixel_a, pixel_b)
{
    //pixel_b.r -= pixel_a.r;
    // pixel_b.r -= pixel_a.g;
}

//////////////////////////////////////////////////////
//                 updateStatistics                 //
// Function:                                        //
//     Prints how many of each move each pixel made //
// Return value:                                    //
//     None                                         //
//////////////////////////////////////////////////////
function updateStatistics()
{
    $('#label_pixel_statistics_up'   ).text(movement_statistics_up   );
    $('#label_pixel_statistics_down' ).text(movement_statistics_down );
    $('#label_pixel_statistics_left' ).text(movement_statistics_left );
    $('#label_pixel_statistics_right').text(movement_statistics_right);
    //console.log(movement_statistics_up + ' ' + movement_statistics_down + ' ' + movement_statistics_left + ' ' + movement_statistics_right);
}

//////////////////////////////////////////////////////////
//                      moveRedUp                       //
// Function:                                            //
//     If a pixel has more red than g or b, it moves up //
// Return value:                                        //
//     None                                             //
//////////////////////////////////////////////////////////
function moveRedUp()
{
    for (var x = 1; x < SCREEN_WIDTH - 1; x++)
    {
        for (var y = 1; y < SCREEN_HEIGHT - 1; y++)
        {
            var pixel1 = (y         * SCREEN_WIDTH +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            var pixel2 = ((y + 1)   * SCREEN_WIDTH +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;

            var pixel1_data = getPixel(pixel1);
            var pixel2_data = getPixel(pixel2);

            if (
                (pixel1_data.r < pixel2_data.r)
            //&&  (pixel1_data.r > pixel1_data.g)
            )
            {
                swapPixels(pixel1, pixel2);
            }
        }
    }
}

//////////////////////////////////////////////////////////////
//                      moveGreenDown                       //
// Function:                                                //
//     If a pixel has more green than r or b, it moves down //
// Return value:                                            //
//     None                                                 //
//////////////////////////////////////////////////////////////
function moveGreenDown()
{
    for (var x = 1; x < SCREEN_WIDTH - 1; x++)
    {
        for (var y = 1; y < SCREEN_HEIGHT - 1; y++)
        {
            var pixel1 = (y         * SCREEN_WIDTH +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            var pixel2 = ((y + 1)   * SCREEN_WIDTH +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;

            var pixel1_data = getPixel(pixel1);
            var pixel2_data = getPixel(pixel2);

            if (
                (pixel1_data.g > pixel2_data.g)
            //&&  (pixel1_data.g < pixel1_data.r)
            )
            {
                swapPixels(pixel1, pixel2);
            }
        }
    }
}

//////////////////////////////////////////////////////////
//                      moveRedUp                       //
// Function:                                            //
//     If a pixel has more red than g or b, it moves up //
// Return value:                                        //
//     None                                             //
//////////////////////////////////////////////////////////
function moveBlueLeft()
{
    for (var x = 1; x < SCREEN_WIDTH - 1; x++)
    {
        for (var y = 1; y < SCREEN_HEIGHT - 1; y++)
        {
            var pixel1 = (y * SCREEN_WIDTH +   x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            var pixel2 = (y * SCREEN_WIDTH +  (x + 1)) * CTX_PIXEL_DATA_STRUCTURE_SIZE;

            var pixel1_data = getPixel(pixel1);
            var pixel2_data = getPixel(pixel2);

            if (
                (pixel1_data.b < pixel2_data.b)
            //&&  (pixel1_data.r > pixel1_data.g)
            )
            {
                swapPixels(pixel1, pixel2);
            }
        }
    }
}

/////////////////////////////////////////////
//             averageEveryFour            //
// Function:                               //
//     Averages a block of 4 pixels colors //
// Return value:                           //
//     None                                //
/////////////////////////////////////////////
function averageEveryFour()
{
    for (var x = 0; x < SCREEN_WIDTH; x+=2)
    {
        for (var y = 0; y < SCREEN_HEIGHT; y+=2)
        {
            var pixel1 = (y         * SCREEN_WIDTH +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            var pixel2 = (y         * SCREEN_WIDTH + (x + 1)) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            var pixel3 = ((y + 1)   * SCREEN_WIDTH +  x     ) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            var pixel4 = ((y + 1)   * SCREEN_WIDTH + (x + 1)) * CTX_PIXEL_DATA_STRUCTURE_SIZE;

            var average_r = getAverageOfPixels(PIXEL_DATA_STRUCTURE.RED  , pixel1, pixel2, pixel3, pixel4);
            var average_g = getAverageOfPixels(PIXEL_DATA_STRUCTURE.GREEN, pixel1, pixel2, pixel3, pixel4);
            var average_b = getAverageOfPixels(PIXEL_DATA_STRUCTURE.BLUE , pixel1, pixel2, pixel3, pixel4);

            setPixel(pixel1, average_r, average_g, average_b, 255);
            setPixel(pixel2, average_r, average_g, average_b, 255);
            setPixel(pixel3, average_r, average_g, average_b, 255);
            setPixel(pixel4, average_r, average_g, average_b, 255);
        }
    }

    return;
}

/////////////////////////////////////////////////////
//                    setPixel2D                   //
// Function:                                       //
//     Sets a pixel from the image_data.data array //
// Return value:                                   //
//     None                                        //
/////////////////////////////////////////////////////
function setPixel2D(x, y, r, g, b, a)
{
    var pixel_index = (y * (SCREEN_WIDTH * CTX_PIXEL_DATA_STRUCTURE_SIZE) + (x * CTX_PIXEL_DATA_STRUCTURE_SIZE));
    setPixel(pixel_index, r, g, b, a);

    return;
}

//////////////////////////////////////////////////////
//                      setPixel                    //
// Function:                                        //
//     Sets a pixel to the specified R,G,B, and A   //
//     Where each is Red Green Blue and Alpha       //
// Return value:                                    //
//     None                                         //
//////////////////////////////////////////////////////
function setPixel(pixel_index, r, g, b, a)
{
    image_data.data[pixel_index + PIXEL_DATA_STRUCTURE.RED    ] = r;
    image_data.data[pixel_index + PIXEL_DATA_STRUCTURE.GREEN  ] = g;
    image_data.data[pixel_index + PIXEL_DATA_STRUCTURE.BLUE   ] = b;
    image_data.data[pixel_index + PIXEL_DATA_STRUCTURE.ALPHA  ] = a;

    return;
}

//////////////////////////////////////////////////////
//                     getPixel2D                   //
// Function:                                        //
//     Gets a pixel from the image_data.data array  //
// Return value:                                    //
//     None                                         //
//////////////////////////////////////////////////////
function getPixel2D(x, y)
{
    var pixel_index = (y * (SCREEN_WIDTH * CTX_PIXEL_DATA_STRUCTURE_SIZE) + (x * CTX_PIXEL_DATA_STRUCTURE_SIZE));
    return getPixel(pixel_index);
}

//////////////////////////////////////////////////////
//                      getPixel                    //
// Function:                                        //
//     Gets a pixel from the image_data.data array  //
// Return value:                                    //
//     None                                         //
//////////////////////////////////////////////////////
function getPixel(pixel_index)
{
    return {
        r: image_data.data[pixel_index + PIXEL_DATA_STRUCTURE.RED   ],
        g: image_data.data[pixel_index + PIXEL_DATA_STRUCTURE.GREEN ],
        b: image_data.data[pixel_index + PIXEL_DATA_STRUCTURE.BLUE  ],
        a: image_data.data[pixel_index + PIXEL_DATA_STRUCTURE.ALPHA ]
    };
}

//////////////////////////////////////////////////////////
//                      swapPixels                      //
// Function:                                            //
//     Swaps two pixels in the image_data.data array    //
// Return value:                                        //
//     None                                             //
//////////////////////////////////////////////////////////
function swapPixels(pixel1_index, pixel2_index)
{
    var pixel1 = getPixel(pixel1_index);
    var pixel2 = getPixel(pixel2_index);

    setPixel(pixel2_index, pixel1.r, pixel1.g, pixel1.b, pixel1.a);
    setPixel(pixel1_index, pixel2.r, pixel2.g, pixel2.b, pixel2.a);
}

//////////////////////////////////////////////////////////////////////////
//                          getAverageOfPixels                          //
// Function:                                                            //
//     Gets the average of four pixels, given the index of the data     //
//     The data_index is the sub-structure index pointing to the color  //
// Return value:                                                        //
//     Number                                                           //
//////////////////////////////////////////////////////////////////////////
function getAverageOfPixels(data_index, pixel1, pixel2, pixel3, pixel4)
{
    var p1 = image_data.data[pixel1 + data_index];
    var p2 = image_data.data[pixel2 + data_index];
    var p3 = image_data.data[pixel3 + data_index];
    var p4 = image_data.data[pixel4 + data_index];

    return Math.floor((p1 + p2 + p3 + p4) / 4);
}

////////////////////////////////////////////////////
//              randomizeImageData                //
// Function:                                      //
//     Randomizes an imageData object from Canvas //
// Return value:                                  //
//     None                                       //
////////////////////////////////////////////////////
function randomizeImageData()
{
    for (var x = 0; x < SCREEN_WIDTH; x++)
    {
        for (var y = 0; y < SCREEN_HEIGHT; y++)
        {
            var index = (y * SCREEN_WIDTH + x) * CTX_PIXEL_DATA_STRUCTURE_SIZE;
            image_data.data[index + PIXEL_DATA_STRUCTURE.RED]   = Math.floor(Math.random() * 255);
            image_data.data[index + PIXEL_DATA_STRUCTURE.GREEN] = Math.floor(Math.random() * 255);
            image_data.data[index + PIXEL_DATA_STRUCTURE.BLUE]  = Math.floor(Math.random() * 255);
            image_data.data[index + PIXEL_DATA_STRUCTURE.ALPHA] = 255;
        }
    }
}

////////////////////////////////////////////////////
//            generateGameImadeData               //
// Function:                                      //
//     Randomizes an imageData object from Canvas //
//     for the pixel battle game                  //
// Return value:                                  //
//     None                                       //
////////////////////////////////////////////////////
function generateGameImadeData()
{
    for (var x = 0; x < SCREEN_WIDTH; x++)
    {
        for (var y = 0; y < SCREEN_HEIGHT; y++)
        {
            var index = (y * SCREEN_WIDTH + x) * CTX_PIXEL_DATA_STRUCTURE_SIZE;

            // Health points
            image_data.data[index + PIXEL_DATA_STRUCTURE.RED]   = Math.floor(Math.random() * 255);

            // Attack points
            image_data.data[index + PIXEL_DATA_STRUCTURE.GREEN] = Math.floor(Math.random() * 255);

            // Randomly picking a team
            if (Math.floor(Math.random() * 2) == 0)
            {
                // team 1
                image_data.data[index + PIXEL_DATA_STRUCTURE.BLUE] = 0;
            }
            else
            {
                // team 2
                image_data.data[index + PIXEL_DATA_STRUCTURE.BLUE] = 255;
            }
            
            // may come up with a use for this later
            image_data.data[index + PIXEL_DATA_STRUCTURE.ALPHA] = 255;
        }
    }
}

/////////////////////////////////////////////
//              getRandomColor             //
// Function:                               //
//     Returns a random color of the form: //
//     #RRGGBB                             //
// Return value:                           //
//     String                              //
/////////////////////////////////////////////
function getRandomColor()
{
    var R = Math.floor(Math.random() * 255);
    var G = Math.floor(Math.random() * 255);
    var B = Math.floor(Math.random() * 255);

    return "#" + R.toString(16) + G.toString(16) + B.toString(16);
}

//////////////////////////////////////////////////////////////
//                         drawLine                         //
// Function:                                                //
//     Draws a line from (startx, starty) to (destx, desty) //
// Return value:                                            //
//     None                                                 //
//////////////////////////////////////////////////////////////
function drawLine(startx, starty, destx, desty)
{
    ctx.beginPath();
    ctx.moveTo(startx, starty);
    ctx.lineTo(destx, desty);
    ctx.stroke();

    return;
}

//////////////////////////////////////////////////////////////
//                         drawPixel                        //
// Function:                                                //
//     Draws a line from (startx, starty) to (destx, desty) //
// Return value:                                            //
//     None                                                 //
//////////////////////////////////////////////////////////////
function drawPixel(x, y, color)
{
    var oldstyle = ctx.fillStyle;

    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);

    ctx.fillStyle = oldstyle;

    return;
}