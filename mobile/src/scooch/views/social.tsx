import type { CSSProperties } from 'react';
import * as shared from './shared';

const PartQaNavActivity = (<div className="qa-nav">
  <a className="qa-nb" href="/scooch/Main" data-go="Main" aria-label="Back"><i className="ph ph-caret-left " aria-hidden="true" /></a>
  <span className="qa-nav__t">Activity</span>
  <span className="qa-nav__r">
    <a className="qa-nb" href="/scooch/FindFriends" data-go="FindFriends" aria-label="Find friends"><i className="ph ph-user-plus " aria-hidden="true" /></a>
    <a className="qa-nb" href="/scooch/NotifSettings" data-go="NotifSettings" aria-label="Notification settings"><i className="ph ph-gear-six " aria-hidden="true" /></a>
  </span>
</div>);
const PartQaSecQaNeedsYouFriday = (<section className="qa-sec qa-sec--needs">
  <h2 className="qa-h">Needs you</h2>
  <div className="qa-list">
    <div className="qa-row is-new">
      <span className="qa-dot" role="img" aria-label="New" />
      <a className="qa-hit" href="/scooch/MealVote" data-go="MealVote" aria-label="Vote on Friday birria" />
      <span className="qa-lead"><span className="qa-glyph" aria-hidden="true"><i className="ph ph-clock " aria-hidden="true" /></span></span>
      <span className="qa-main">
        <span className="qa-tx"><b>Friday birria</b>{" vote closes Fri 5:30 PM"}</span>
        <span className="qa-sub">
          <span className="qa-mini" aria-hidden="true">
            <span className="qa-face qa-face--mini" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="qa-face qa-face--mini" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
            <span className="qa-face qa-face--mini" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="qa-face qa-face--mini" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
            <span className="qa-face qa-face--mini qa-face--ini" aria-hidden="true">PS</span>
          </span>
          <span>Waiting on you</span>
        </span>
      </span>
      <span className="qa-trail"><span className="qa-chev" aria-hidden="true"><i className="ph-bold ph-caret-right " aria-hidden="true" /></span></span>
    </div>
    <div className="qa-row is-new">
      <span className="qa-dot" role="img" aria-label="New" />
      <a className="qa-hit" href="/scooch/Guests" data-go="Guests" aria-label="Sihan's ask to join Friday birria" />
      <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span></span>
      <span className="qa-main">
        <span className="qa-tx"><b>Sihan</b>{" asked to join "}<b>Friday birria</b><time className="qa-time">2h</time></span>
        <span className="qa-q">“down if there's room!”</span>
        <span className="qa-pair">
          <a className="qa-btn qa-btn--soft" href="/scooch/Guests" data-go="Guests">Not this time</a>
          <a className="qa-btn qa-btn--ink" href="/scooch/GuestsSeated" data-go="GuestsSeated">Seat Sihan</a>
        </span>
      </span>
    </div>
    <div className="qa-row">
      <a className="qa-hit" href="/scooch/MealInvite" data-go="MealInvite" aria-label="Sunday dumplings invite" />
      <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
      <span className="qa-main"><span className="qa-tx"><b>Krittika</b>{" invited you to "}<b>Sunday dumplings</b><time className="qa-time">1d</time></span></span>
      <span className="qa-trail"><span className="qa-chev" aria-hidden="true"><i className="ph-bold ph-caret-right " aria-hidden="true" /></span></span>
    </div>
  </div>
</section>);
const PartQaRowIsRenAnd = (<div className="qa-row is-new">
  <span className="qa-dot" role="img" aria-label="New" />
  <a className="qa-hit" href="/scooch/TonightOwn" data-go="TonightOwn" />
  <span className="qa-lead"><span className="qa-stack" aria-hidden="true">
      <span className="qa-face qa-face--back" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
      <span className="qa-face qa-face--front" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
    </span></span>
  <span className="qa-main"><span className="qa-tx"><b>Ren</b>{" and "}<b>Maya</b>{" said mmm to your Tonight "}<time className="qa-time">20m</time></span></span>
  <span className="qa-trail"><span className="qa-thumb qa-thumb--story" aria-hidden="true"><img src="/scooch/taco-lime.webp" alt="" /></span></span>
</div>);
const PartQaRowIsKrittikaMoved = (<div className="qa-row is-new">
  <span className="qa-dot" role="img" aria-label="New" />
  <a className="qa-hit" href="/scooch/MealMoved" data-go="MealMoved" />
  <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
  <span className="qa-main">
    <span className="qa-tx"><b>Krittika</b>{" moved "}<b>Thursday tacos</b>{" to "}<b>Taqueria Ramírez</b><time className="qa-time">1h</time></span>
    <span className="qa-q">“change of plans, ramírez it is. same time”</span>
  </span>
  <span className="qa-trail"><span className="sz-tag qa-tag">Moved</span></span>
</div>);
const PartQaSecYesterdayKrittikaMatthew = (<section className="qa-sec">
  <h2 className="qa-h">Yesterday</h2>
  <div className="qa-list">
    <div className="qa-row">
      <a className="qa-hit" href="/scooch/Guests" data-go="Guests" />
      <span className="qa-lead"><span className="qa-stack" aria-hidden="true">
          <span className="qa-face qa-face--back" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="qa-face qa-face--front" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        </span></span>
      <span className="qa-main"><span className="qa-tx"><b>Krittika</b>{", "}<b>Matthew</b>{" and 2 others are in for "}<b>Friday birria</b><time className="qa-time">1d</time></span></span>
    </div>
    <div className="qa-row">
      <a className="qa-hit" href="/scooch/Place" data-go="Place" />
      <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span></span>
      <span className="qa-main"><span className="qa-tx"><b>Matthew</b>{" saved "}<b>Birria‑Landia</b>{" to Want to try from your post "}<time className="qa-time">1d</time></span></span>
      <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/r-birria-landia.webp" alt="" /></span></span>
    </div>
  </div>
</section>);
const PartQaSecThisWeekKrittika = (<section className="qa-sec">
  <h2 className="qa-h">This week</h2>
  <div className="qa-list">
    <div className="qa-row">
      <a className="qa-hit" href="/scooch/ActivityReactions" data-go="ActivityReactions" aria-label="See who said mmm" />
      <span className="qa-lead"><span className="qa-stack" aria-hidden="true">
          <span className="qa-face qa-face--back" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
          <span className="qa-face qa-face--front" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        </span></span>
      <span className="qa-main"><span className="qa-tx"><b>Krittika</b>{", "}<b>Maya</b>{" and 3 others said mmm to your "}<b>Birria‑Landia</b>{" rank "}<time className="qa-time">Sat</time></span></span>
      <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/r-birria-landia.webp" alt="" /></span></span>
    </div>
    <div className="qa-row">
      <a className="qa-hit" href="/scooch/PostOwn" data-go="PostOwn" />
      <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
      <span className="qa-main">
        <span className="qa-tx"><b>Krittika</b>{" replied to your "}<b>Birria‑Landia</b>{" post "}<time className="qa-time">Sat</time></span>
        <span className="qa-q">“the mulitas were the move”</span>
      </span>
      <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/r-birria-landia.webp" alt="" /></span></span>
    </div>
    <div className="qa-row">
      <a className="qa-hit" href="/scooch/FeedFollowing" data-go="FeedFollowing" />
      <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span></span>
      <span className="qa-main"><span className="qa-tx"><b>Jonah</b>{" tagged you in the "}<b>Ramen night</b>{" album "}<time className="qa-time">Thu</time></span></span>
      <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/ramen-lift.webp" alt="" /></span></span>
    </div>
  </div>
</section>);
const PartQaSecEarlierRenFollowed = (<section className="qa-sec">
  <h2 className="qa-h">Earlier</h2>
  <div className="qa-list">
    <div className="qa-row">
      <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span></span>
      <span className="qa-main"><span className="qa-tx"><b>Ren</b>{" followed you back "}<time className="qa-time">Dec 2</time></span></span>
      <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
    </div>
    <div className="qa-row">
      <a className="qa-hit" href="/scooch/Meals" data-go="Meals" />
      <span className="qa-lead"><span className="qa-glyph" aria-hidden="true"><i className="ph ph-fork-knife " aria-hidden="true" /></span></span>
      <span className="qa-main"><span className="qa-tx"><b>Ramen night</b>{" is set: "}<b>Ippudo</b>{", Thu Dec 4 "}<time className="qa-time">Dec 1</time></span></span>
      <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/ramen-lift.webp" alt="" /></span></span>
    </div>
  </div>
</section>);
const PartQaEndYouRe = (<div className="qa-end" role="status">
  <svg className="sco-mark" viewBox="150 250 760 560" role="img" aria-label="" style={{height: "15px",width: "auto",display: "block"} as CSSProperties}>
    <path d="M490 548 C490 555 490 562 491 568 C491 575 492 582 493 588 C493 595 494 601 495 608 C496 614 496 620 497 626 C498 632 499 638 500 644 C501 650 502 656 503 661 C504 666 506 672 507 677 C508 682 509 687 510 692 C511 696 515 701 514 706 C512 710 507 714 503 719 C498 723 491 727 485 730 C480 734 473 738 467 741 C461 744 454 747 448 749 C441 752 434 754 427 755 C420 757 413 758 406 759 C398 760 391 760 384 760 C377 760 370 759 362 758 C355 758 348 756 341 754 C334 753 328 750 321 748 C314 746 308 743 301 740 C295 737 288 734 282 731 C276 727 270 724 264 720 C259 716 253 712 247 708 C242 704 237 699 231 695 C226 690 221 685 217 680 C212 675 207 670 203 664 C199 658 195 653 192 647 C188 641 185 635 182 628 C180 622 177 616 175 609 C173 602 172 596 170 589 C169 582 168 575 168 568 C168 562 168 555 168 548 C168 541 169 534 170 528 C171 521 172 514 173 508 C175 501 177 495 179 488 C181 482 183 475 186 469 C188 463 191 457 194 451 C198 445 201 439 205 433 C209 427 213 422 217 416 C222 411 226 406 231 401 C236 397 242 392 247 388 C253 384 259 380 265 376 C271 373 277 370 283 367 C290 364 296 361 302 359 C309 357 316 355 322 353 C329 351 336 350 343 348 C349 347 356 346 363 345 C370 344 377 344 384 343 C391 343 398 342 405 343 C412 343 419 343 426 344 C433 344 440 345 448 347 C454 348 462 350 468 352 C475 354 483 357 489 360 C494 363 502 366 504 370 C506 374 502 378 501 383 C500 387 500 392 499 397 C498 402 497 408 496 414 C495 419 495 425 494 431 C493 437 493 443 492 449 C492 456 491 462 491 468 C490 475 490 481 490 488 C489 494 489 501 489 508 C489 514 489 521 489 528 C489 534 489 541 490 548 Z M441 560 C441 557 441 553 441 550 C441 547 441 544 441 541 C441 538 441 534 441 531 C441 528 441 525 440 522 C440 518 440 515 439 512 C439 509 438 506 437 502 C437 499 436 496 434 493 C433 490 432 487 430 484 C429 481 427 478 425 476 C424 473 422 471 419 469 C417 467 415 464 412 463 C410 461 408 459 405 457 C402 456 400 454 397 453 C394 452 392 451 389 450 C386 449 383 448 380 448 C377 447 374 446 371 446 C368 446 366 446 362 446 C360 446 356 446 354 446 C350 447 348 448 345 448 C342 449 339 450 336 452 C333 453 330 455 328 457 C325 458 323 460 320 462 C318 464 316 467 313 469 C311 471 309 474 307 476 C305 479 303 481 301 484 C299 486 298 489 296 492 C294 494 292 497 291 499 C289 502 287 505 286 508 C284 510 283 513 281 516 C280 519 278 522 277 525 C275 528 274 531 273 534 C272 537 271 540 270 544 C270 547 269 550 269 554 C268 557 268 561 268 564 C268 568 269 571 269 574 C270 578 270 581 271 584 C272 587 273 590 274 593 C275 596 277 599 278 602 C279 605 281 608 282 610 C284 613 286 616 287 618 C289 621 291 623 293 626 C295 628 297 630 299 632 C301 635 303 637 305 639 C307 641 310 643 312 645 C314 646 317 648 320 649 C322 651 325 652 328 653 C330 654 333 654 336 655 C339 656 342 656 345 656 C348 656 351 656 354 656 C356 656 360 655 362 655 C365 654 368 654 371 653 C374 652 377 651 380 650 C382 649 385 648 388 647 C391 646 394 644 396 643 C399 641 402 640 404 638 C407 636 409 634 412 632 C414 630 417 627 419 625 C421 622 423 620 425 617 C427 614 428 611 430 608 C432 605 433 602 434 599 C435 596 436 592 437 589 C438 586 438 583 439 579 C440 576 440 573 440 570 C440 566 441 563 441 560 Z" fill="var(--sc-blue)" fillRule="evenodd" />
    <path d="M860 456 C861 463 862 470 862 477 C863 484 863 491 863 498 C862 505 862 512 861 518 C860 525 859 532 857 539 C856 545 854 552 852 558 C850 565 848 572 845 578 C842 584 840 590 836 596 C833 603 830 609 826 614 C823 620 819 626 814 631 C810 636 806 642 801 646 C796 651 791 656 786 660 C781 664 775 668 769 672 C764 675 758 679 752 681 C745 684 739 686 733 688 C726 690 720 692 713 693 C707 694 700 695 694 695 C687 695 680 695 674 695 C668 695 661 694 654 693 C648 692 642 691 635 690 C629 688 623 687 617 685 C610 683 604 681 598 678 C592 676 586 673 581 670 C575 667 569 664 563 661 C558 657 552 654 547 650 C542 646 537 641 532 637 C527 632 521 627 518 622 C515 617 514 612 513 606 C511 601 511 595 511 589 C510 583 510 577 509 571 C509 565 508 558 508 552 C508 545 507 539 507 532 C507 525 507 518 507 512 C507 505 507 498 507 491 C508 484 508 477 508 470 C509 463 509 456 510 449 C511 442 511 435 512 428 C513 422 514 415 515 408 C516 402 517 395 518 389 C519 383 520 376 522 371 C523 365 524 359 525 354 C526 348 528 343 529 338 C530 333 530 329 532 324 C535 320 540 316 545 312 C550 308 556 305 562 301 C567 298 573 295 579 292 C585 289 591 287 597 284 C603 282 609 280 615 278 C622 277 628 275 634 274 C641 273 647 272 654 272 C660 271 667 271 674 272 C680 272 687 272 693 274 C700 275 706 276 713 278 C719 280 725 282 731 285 C737 288 743 291 749 294 C755 297 760 301 766 305 C771 309 777 313 782 317 C787 322 792 326 796 331 C801 336 805 341 810 346 C814 352 818 357 822 362 C826 368 829 374 833 380 C836 385 839 391 842 398 C845 404 848 410 850 416 C852 423 854 430 856 436 C858 443 859 450 860 456 Z M763 448 C762 445 762 441 761 438 C760 435 759 431 758 428 C756 425 755 422 753 419 C751 416 749 413 747 410 C745 408 743 405 741 403 C738 401 736 398 733 397 C731 395 728 393 726 391 C723 390 720 388 717 387 C715 386 712 385 709 384 C706 383 704 382 701 382 C698 381 695 380 692 380 C690 379 687 379 684 379 C681 378 679 378 676 378 C673 378 670 378 668 378 C665 379 662 379 660 380 C657 381 654 381 652 382 C649 383 647 384 644 386 C642 387 640 389 637 390 C635 392 633 394 631 396 C629 398 627 400 625 402 C623 404 621 406 620 409 C618 411 616 413 615 416 C613 418 612 421 610 424 C609 426 608 429 606 432 C605 434 604 437 603 440 C602 443 601 446 600 449 C600 452 599 456 599 459 C598 462 598 466 598 469 C598 472 598 475 599 479 C599 482 600 485 600 489 C601 492 602 495 603 498 C604 501 605 504 607 507 C608 510 609 513 611 516 C612 519 614 522 615 525 C617 527 618 530 620 533 C622 535 624 538 625 541 C627 543 629 546 631 548 C633 551 635 554 637 556 C639 558 641 561 643 563 C646 565 648 567 650 569 C653 571 656 573 658 575 C661 576 664 578 666 579 C669 580 672 581 675 581 C678 582 681 582 684 583 C687 583 690 583 692 582 C695 582 698 582 701 581 C704 580 706 579 709 578 C712 578 714 576 717 575 C719 574 722 572 724 571 C726 569 729 568 731 566 C733 564 735 562 737 560 C740 559 741 556 743 554 C745 552 747 550 748 547 C750 545 752 542 753 540 C754 537 756 534 757 532 C758 529 759 526 760 523 C760 520 761 517 762 514 C762 511 763 508 763 505 C764 502 764 499 764 496 C765 493 765 490 765 487 C765 484 765 480 765 477 C765 474 765 471 765 468 C765 464 765 461 764 458 C764 455 764 451 763 448 Z" fill="var(--sc-blue)" fillRule="evenodd" />
  </svg>
  <span className="qa-end__t">You're caught up</span>
</div>);
const PartScScrollQaNeedsYouFriday = (<div className="sc__scroll qa-scroll">
  {PartQaSecQaNeedsYouFriday}
  <section className="qa-sec">
    <h2 className="qa-h">Today</h2>
    <div className="qa-list">
      {PartQaRowIsRenAnd}
      {PartQaRowIsKrittikaMoved}
      <div className="qa-row is-new">
        <span className="qa-dot" role="img" aria-label="New" />
        <span className="qa-lead"><span className="qa-face qa-face--ini" aria-hidden="true">SO</span></span>
        <span className="qa-main"><span className="qa-tx"><b>Sam Ortiz</b>{" started following you "}<time className="qa-time">3h</time></span></span>
        <span className="qa-trail"><a className="qa-btn qa-btn--ink" href="/scooch/ActivityFollowedBack" data-go="ActivityFollowedBack" aria-label="Follow Sam back">Follow back</a></span>
      </div>
    </div>
  </section>
  {PartQaSecYesterdayKrittikaMatthew}
  {PartQaSecThisWeekKrittika}
  {PartQaSecEarlierRenFollowed}
  {PartQaEndYouRe}
</div>);
const PartQaRowFridayBirria = (<div className="qa-row">
  <a className="qa-hit" href="/scooch/MealDecided" data-go="MealDecided" />
  <span className="qa-lead"><span className="qa-glyph" aria-hidden="true"><i className="ph ph-fork-knife " aria-hidden="true" /></span></span>
  <span className="qa-main"><span className="qa-tx"><b>Friday birria</b>{" is set: "}<b>Birria‑Landia</b>{", Fri Dec 12, 7:30 PM "}<time className="qa-time">1d</time></span></span>
  <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/r-birria-landia.webp" alt="" /></span></span>
</div>);
const PartScScrollQaTodayMayaReplied = (<div className="sc__scroll qa-scroll">
  <section className="qa-sec">
    <h2 className="qa-h">Today</h2>
    <div className="qa-list">
      <div className="qa-row is-new">
        <span className="qa-dot" role="img" aria-label="New" />
        <a className="qa-hit" href="/scooch/RecapPost" data-go="RecapPost" />
        <a className="qa-lead qa-lead--link" href="/scooch/FriendProfile" data-go="FriendProfile" aria-label="Open profile"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span></a>
        <span className="qa-main">
          <span className="qa-tx"><b>Maya</b>{" replied to your "}<b>Friday birria</b>{" recap "}<time className="qa-time">40m</time></span>
          <span className="qa-q">“the third consomé refill was the move”</span>
        </span>
        <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/taco-lime.webp" alt="" /></span></span>
      </div>
      <div className="qa-row is-new">
        <span className="qa-dot" role="img" aria-label="New" />
        <a className="qa-hit" href="/scooch/RecapPost" data-go="RecapPost" />
        <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span></span>
        <span className="qa-main">
          <span className="qa-tx"><b>Ren</b>{" replied to your "}<b>Friday birria</b>{" recap "}<time className="qa-time">1h</time></span>
          <span className="qa-q">“ok next time i'm coming”</span>
        </span>
        <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/taco-lime.webp" alt="" /></span></span>
      </div>
      <div className="qa-row">
        <a className="qa-hit" href="/scooch/ActivityRecapReactions" data-go="ActivityRecapReactions" aria-label="See who said mmm" />
        <span className="qa-lead"><span className="qa-stack" aria-hidden="true">
            <span className="qa-face qa-face--back" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
            <span className="qa-face qa-face--front" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
          </span></span>
        <span className="qa-main"><span className="qa-tx"><b>Ren</b>{", "}<b>Sihan</b>{" and 4 others said mmm to your "}<b>Friday birria</b>{" recap "}<time className="qa-time">2h</time></span></span>
        <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/taco-lime.webp" alt="" /></span></span>
      </div>
    </div>
  </section>
  <section className="qa-sec">
    <h2 className="qa-h">Yesterday</h2>
    <div className="qa-list">
      {PartQaRowFridayBirria}
      <div className="qa-row">
        <a className="qa-hit" href="/scooch/Guests" data-go="Guests" />
        <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span></span>
        <span className="qa-main">
          <span className="qa-tx"><b>Jonah</b>{" can't make "}<b>Friday birria</b><time className="qa-time">1d</time></span>
          <span className="qa-q">“family thing, next one for sure”</span>
        </span>
      </div>
    </div>
  </section>
  {PartQaEndYouRe}
</div>);
const PartDivKrittikaPM = (<div style={{position: "absolute",top: "54px",left: "16px",right: "16px",display: "flex",alignItems: "center",gap: "10px",color: "#fff",zIndex: "5"} as CSSProperties}>
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDone" data-go="MealDone" aria-label="Close"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
  <span className="cr-col cr-grow" style={{alignItems: "center"} as CSSProperties}><b style={{fontSize: "15px"} as CSSProperties}>Krittika</b><span style={{fontSize: "13px",opacity: ".85"} as CSSProperties}>8:41 PM</span></span>
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/ReportMeal" data-go="ReportMeal" aria-label="Photo options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
</div>);
const PartQpFeedendYouRe = (<div className="qp-feedend" role="status">
  <svg className="sco-mark" viewBox="150 250 760 560" role="img" aria-label="" style={{height: "15px",width: "auto",display: "block"} as CSSProperties}>{shared.PartPath4}{shared.PartPath5}</svg>
  <span>You're caught up</span>
</div>);
const PartScScrollForYouFollowing = (<div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
  {shared.PartScTop}
  <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
    <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
    <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
  </nav>
  {shared.PartTonightOutEating}
  {shared.PartPostMayaRanked}
  {shared.PartPostJonahRanked}
  {PartQpFeedendYouRe}
</div>);
const PartCrRowQpRenOk = (<div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <a className="cr-t-sub" href="/scooch/ReplyLongPress" data-go="ReplyLongPress" style={{color: "var(--label)"} as CSSProperties}><b>Ren</b>{" ok this consomé pic is unfair"}</a>
    <span className="cr-t-cap cp-acts"><span>1 h</span><a href="/scooch/ReplyingTo" data-go="ReplyingTo">Reply</a></span>
  </span>
  <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} /></button>
</div>);
const PartCrRowQpMayaYes = (<div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <a className="cr-t-sub" href="/scooch/ReplyLongPressMaya" data-go="ReplyLongPressMaya" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" yes. next week?"}</a>
    <span className="cr-t-cap cp-acts"><span>48 min</span><span>Reply</span></span>
  </span>
  <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" /></button>
</div>);
const PartCrRowQpKrittikaThe = (<div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Krittika</b>{" the mulitas are the move. trust"}</span>
    <span className="cr-t-cap cp-acts"><span>40 min</span><span>Reply</span></span>
  </span>
  <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} /></button>
</div>);
const PartCrRowQpSihanAdding = (<div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Sihan</b>{" adding it to my list rn"}</span>
    <span className="cr-t-cap cp-acts"><span>22 min</span><span>Reply</span></span>
  </span>
  <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} /></button>
</div>);
const PartCrRowQpJonahGo = (<div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Jonah</b>{" go before 9 or the line wraps the block"}</span>
    <span className="cr-t-cap cp-acts"><span>5 min</span><span>Reply</span></span>
  </span>
  <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} /></button>
</div>);
const PartPost = (<article className="post" aria-hidden="true">
  <div className="post__head">
    <div className="cr-skel" style={{width: "40px",height: "40px",borderRadius: "50%",flex: "none"} as CSSProperties} />
    <span className="cr-col cr-grow" style={{gap: "6px"} as CSSProperties}>
      <div className="cr-skel" style={{height: "14px",width: "62%"} as CSSProperties} />
      <div className="cr-skel" style={{height: "12px",width: "24%"} as CSSProperties} />
    </span>
  </div>
  <div className="cr-skel" style={{aspectRatio: "4 / 3",borderRadius: "var(--radius-lg)"} as CSSProperties} />
  <div className="cr-row" style={{gap: "18px"} as CSSProperties}>
    <div className="cr-skel" style={{width: "24px",height: "24px",borderRadius: "50%"} as CSSProperties} />
    <div className="cr-skel" style={{width: "24px",height: "24px",borderRadius: "50%"} as CSSProperties} />
    <div className="cr-skel" style={{width: "24px",height: "24px",borderRadius: "50%"} as CSSProperties} />
  </div>
  <div className="cr-skel" style={{height: "14px",width: "78%"} as CSSProperties} />
</article>);
const PartS2GCLuiseatsWith = (<span className="s2-g__c">
  <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Luis</span>
  <span className="s2-mut" style={{margin: "0"} as CSSProperties}>
    <span className="cr-pile s2-pile" style={{"--s":"20px"} as CSSProperties}>
      <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "20px",height: "20px",fontSize: "7px",flex: "none"} as CSSProperties}><img src="/scooch/a-jonah.webp" alt="" /></span>
      <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "20px",height: "20px",fontSize: "7px",flex: "none"} as CSSProperties}><img src="/scooch/a-ren.webp" alt="" /></span>
    </span>
    <span>eats with Jonah and Ren</span>
  </span>
</span>);
const PartPostMayaRanked2 = (<article className="post">
  {shared.PartPostHeadMayaRanked}
  {shared.PartPostMediaPost}
  <div className="post__actions">
    <button aria-label="Mmm, react" data-place="Birria-Landia"><i className="ph-fill ph-fork-knife cr-ico" aria-hidden="true" /></button>
    <a href="/scooch/Comments" data-go="Comments" aria-label="Comments"><i className="ph ph-chat-circle cr-ico" aria-hidden="true" /></a>
    <a href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
    <span className="cr-grow" />
    <span className="rk rk--feed" role="img" aria-label="Ranked 2 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 38 on Maya's list</span></span>
    <a href="/scooch/MainSaved" data-go="MainSaved" aria-label="Save to Want to try" data-place="Birria-Landia"><i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></a>
  </div>
  {shared.PartCrTFootRenKrittika}
  <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Maya</b>{" the consomé alone. get the mulitas"}</span>
</article>);
const PartMiniGridRkBirriaLandia = (<div className="mini-grid rk-grid" style={{margin: "0 -16px",borderRadius: "0"} as CSSProperties}>
  <a href="/scooch/PostOwn" data-go="PostOwn" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 2"><span className="rk__n" aria-hidden="true">2</span></span>
      <span className="rk-cap__name">Birria-Landia</span>
    </span>
  </a>
  <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 4"><span className="rk__n" aria-hidden="true">4</span></span>
      <span className="rk-cap__name">Ippudo</span>
    </span>
  </a>
  <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-vanessas.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 3"><span className="rk__n" aria-hidden="true">3</span></span>
      <span className="rk-cap__name">Vanessa's</span>
    </span>
  </a>
  <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-joes.webp" alt="A cheese slice at Joe's Pizza" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 8"><span className="rk__n" aria-hidden="true">8</span></span>
      <span className="rk-cap__name">Joe's Pizza</span>
    </span>
  </a>
  <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-tacombi.webp" alt="Tacombi dining room lit up at night" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 1"><span className="rk__n" aria-hidden="true">1</span></span>
      <span className="rk-cap__name">Tacombi</span>
    </span>
  </a>
  <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-prince.webp" alt="Prince Street Pizza square slice" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 7"><span className="rk__n" aria-hidden="true">7</span></span>
      <span className="rk-cap__name">Prince Street Pizza</span>
    </span>
  </a>
  <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-jongro.webp" alt="Pork belly on a Korean barbecue grill" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 5"><span className="rk__n" aria-hidden="true">5</span></span>
      <span className="rk-cap__name">Jongro BBQ</span>
    </span>
  </a>
  <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-tompkins.webp" alt="Tompkins Square Bagels counter" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 14"><span className="rk__n" aria-hidden="true">14</span></span>
      <span className="rk-cap__name">Tompkins Square Bagels</span>
    </span>
  </a>
  <a href="/scooch/Post" data-go="Post" style={{position: "relative",display: "block"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/r-halal.webp" alt="Halal Guys cooks at the grill" /></div>
    <span className="rk-cap">
      <span className="rk rk--tile" role="img" aria-label="Ranked 6"><span className="rk__n" aria-hidden="true">6</span></span>
      <span className="rk-cap__name">The Halal Guys</span>
    </span>
  </a>
</div>);
const PartScScrollDaniDani = (<div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
  {shared.PartScTopDani}
  <div className="cr-row" style={{gap: "16px",marginTop: "-6px"} as CSSProperties}>
    <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "84px",height: "84px"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
    <span className="cr-col cr-grow" style={{gap: "3px"} as CSSProperties}>
      <span className="sco-title f2-pname">Dani Reyes</span>
      <span className="cr-t-sub-em">42 ranked</span>
      <span className="f2-follow"><span>84 following</span><span>91 followers</span></span>
    </span>
  </div>
  <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-4px"} as CSSProperties}>birria evangelist. will travel for consomé</span>
  <div className="cr-row">
    <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/EditProfile" data-go="EditProfile">Edit profile</a>
    <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Taste" data-go="Taste">Your taste</a>
    <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Recap" data-go="Recap">Your table</a>
  </div>
  <div className="tt-palate"><a className="tt-palate__in" href="/scooch/PalateSheet" data-go="PalateSheet" aria-label="Palate type The regular, consomé truther, fall 2026">
      <span className="cr-col cr-grow" style={{minWidth: "0",gap: "1px"} as CSSProperties}><span className="tt-palate__type">The regular</span><span className="tt-palate__sub cr-ellipsis">Consomé truther</span></span>
      <span className="tt-season">fall '26</span>
    </a></div>
  {shared.PartCrCardF2FriendProfile}
  <nav className="feed-tabs" aria-label="Profile">
    <a aria-current="page" href="/scooch/Profile" data-go="Profile">Posts</a>
    <a href="/scooch/Lists" data-go="Lists">Ranked</a>
    <a href="/scooch/Lists" data-go="Lists">Want to try</a>
  </nav>
  {PartMiniGridRkBirriaLandia}
</div>);
const PartTtTcardFallThe = (<div className="tt-tcard"><div className="tt-tcard__in">
    <span className="tt-season" style={{alignSelf: "flex-end"} as CSSProperties}>fall '26</span>
    <div className="bn bn--compact f2-pal-plates" role="img" aria-label="Tacombi, Birria-Landia and Vanessa's, your top 3" data-t3="card"><svg viewBox="0 0 171 68" width="171" height="68" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
        <g>
          <path className="bn-rim" d="M51.4 34.0 C51.4 35.1 51.4 36.2 51.5 37.3 C51.5 38.4 51.6 39.6 51.7 40.7 C51.8 41.8 52.0 42.9 52.1 43.9 C52.3 45.0 52.5 46.1 52.6 47.1 C52.8 48.1 53.1 49.1 53.3 50.1 C53.5 51.0 53.7 52.0 54.0 52.8 C54.2 53.7 54.9 54.5 54.7 55.3 C54.5 56.1 53.6 56.8 52.8 57.5 C52.0 58.2 50.9 58.9 50.0 59.4 C49.0 60.0 48.0 60.6 47.0 61.1 C46.0 61.6 45.0 62.0 43.9 62.4 C42.9 62.8 41.8 63.1 40.7 63.4 C39.6 63.6 38.5 63.8 37.4 64.0 C36.3 64.1 35.1 64.2 34.0 64.2 C32.9 64.2 31.7 64.2 30.6 64.0 C29.5 63.9 28.4 63.7 27.3 63.4 C26.2 63.1 25.1 62.8 24.1 62.4 C23.0 62.0 22.0 61.6 21.0 61.0 C20.0 60.5 19.0 60.0 18.1 59.4 C17.1 58.8 16.2 58.1 15.3 57.4 C14.5 56.7 13.6 56.0 12.8 55.2 C12.0 54.4 11.3 53.6 10.5 52.7 C9.8 51.8 9.1 50.9 8.5 50.0 C7.9 49.1 7.3 48.1 6.8 47.1 C6.3 46.1 5.9 45.0 5.5 44.0 C5.1 42.9 4.8 41.8 4.6 40.7 C4.4 39.6 4.2 38.5 4.2 37.4 C4.1 36.2 4.1 35.1 4.1 34.0 C4.2 32.9 4.3 31.8 4.5 30.7 C4.7 29.6 4.9 28.5 5.2 27.4 C5.5 26.4 5.8 25.3 6.2 24.3 C6.6 23.2 7.0 22.2 7.5 21.2 C8.0 20.2 8.5 19.3 9.0 18.3 C9.6 17.4 10.2 16.4 10.8 15.5 C11.5 14.6 12.2 13.8 12.9 12.9 C13.7 12.1 14.5 11.3 15.3 10.5 C16.1 9.8 17.0 9.1 17.9 8.5 C18.9 7.8 19.9 7.2 20.9 6.7 C21.9 6.2 22.9 5.7 24.0 5.3 C25.0 4.9 26.1 4.6 27.2 4.4 C28.3 4.1 29.5 3.9 30.6 3.8 C31.7 3.7 32.9 3.6 34.0 3.6 C35.1 3.6 36.3 3.7 37.4 3.8 C38.5 4.0 39.7 4.1 40.8 4.4 C41.9 4.7 43.0 5.0 44.0 5.3 C45.1 5.7 46.2 6.1 47.2 6.6 C48.2 7.1 49.2 7.7 50.1 8.3 C51.1 8.9 52.1 9.6 52.8 10.4 C53.6 11.1 54.5 11.9 54.7 12.7 C54.9 13.6 54.2 14.4 53.9 15.4 C53.7 16.3 53.4 17.2 53.2 18.2 C53.0 19.2 52.8 20.2 52.6 21.2 C52.4 22.2 52.2 23.2 52.1 24.3 C51.9 25.3 51.8 26.4 51.7 27.5 C51.6 28.5 51.5 29.6 51.5 30.7 C51.4 31.8 51.4 32.9 51.4 34.0 Z" strokeWidth="1.35" />
          <clipPath id="bnc1"><path d="M46.6 34.0 C46.6 34.9 46.6 35.9 46.7 36.8 C46.7 37.8 46.8 38.7 46.8 39.6 C46.9 40.5 47.0 41.4 47.1 42.3 C47.2 43.2 47.3 44.1 47.5 44.9 C47.6 45.7 47.7 46.5 47.9 47.3 C48.0 48.0 48.2 48.8 48.3 49.5 C48.5 50.2 48.7 50.9 48.8 51.5 C49.0 52.2 49.6 52.8 49.3 53.3 C49.0 53.9 47.9 54.5 47.2 55.0 C46.4 55.5 45.6 56.0 44.8 56.4 C44.0 56.8 43.1 57.2 42.3 57.6 C41.4 57.9 40.5 58.2 39.6 58.5 C38.7 58.8 37.8 59.0 36.8 59.1 C35.9 59.2 34.9 59.3 34.0 59.4 C33.1 59.4 32.1 59.4 31.2 59.3 C30.2 59.2 29.3 59.0 28.3 58.8 C27.4 58.6 26.5 58.3 25.6 58.0 C24.7 57.7 23.8 57.3 23.0 56.9 C22.1 56.5 21.3 56.0 20.5 55.5 C19.7 55.0 18.9 54.4 18.2 53.8 C17.4 53.2 16.7 52.6 16.1 51.9 C15.4 51.3 14.7 50.6 14.2 49.8 C13.6 49.1 13.0 48.3 12.5 47.5 C12.0 46.7 11.6 45.9 11.2 45.0 C10.7 44.1 10.4 43.3 10.1 42.4 C9.8 41.5 9.6 40.5 9.4 39.6 C9.2 38.7 9.1 37.8 9.0 36.8 C8.9 35.9 8.9 34.9 8.9 34.0 C8.9 33.1 9.0 32.1 9.1 31.2 C9.3 30.3 9.4 29.3 9.6 28.4 C9.9 27.5 10.1 26.6 10.4 25.7 C10.7 24.9 11.1 24.0 11.5 23.1 C11.9 22.3 12.3 21.5 12.8 20.7 C13.2 19.9 13.8 19.1 14.3 18.3 C14.9 17.6 15.5 16.9 16.2 16.2 C16.8 15.5 17.5 14.9 18.3 14.3 C19.0 13.7 19.8 13.1 20.6 12.6 C21.4 12.1 22.2 11.7 23.1 11.3 C23.9 10.9 24.8 10.6 25.7 10.3 C26.6 10.0 27.5 9.8 28.4 9.6 C29.3 9.4 30.3 9.2 31.2 9.1 C32.1 9.0 33.1 9.0 34.0 9.0 C34.9 9.0 35.9 9.0 36.8 9.1 C37.7 9.2 38.7 9.3 39.6 9.5 C40.5 9.7 41.4 9.9 42.3 10.2 C43.2 10.5 44.1 10.8 45.0 11.2 C45.8 11.6 46.7 12.0 47.5 12.5 C48.2 13.0 49.2 13.5 49.5 14.1 C49.7 14.7 49.1 15.3 48.9 16.0 C48.8 16.7 48.6 17.4 48.4 18.1 C48.3 18.9 48.1 19.7 47.9 20.5 C47.8 21.3 47.6 22.1 47.5 23.0 C47.3 23.8 47.2 24.7 47.1 25.6 C47.0 26.5 46.9 27.4 46.8 28.4 C46.8 29.3 46.7 30.2 46.7 31.2 C46.6 32.1 46.6 33.1 46.6 34.0 Z" /></clipPath>
          <image href="/scooch/taco-lime.webp" x="4.0" y="4.0" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc1)" />
        </g>
        <g>
          <path className="bn-rim" d="M103.0 34.0 C103.0 35.1 103.0 36.2 103.1 37.4 C103.1 38.5 103.2 39.6 103.3 40.7 C103.4 41.7 103.6 42.8 103.7 43.9 C103.9 44.9 104.0 45.9 104.2 46.9 C104.4 47.9 104.6 48.9 104.8 49.9 C105.0 50.8 105.3 51.7 105.5 52.6 C105.7 53.5 106.4 54.3 106.2 55.1 C106.0 55.9 105.0 56.6 104.2 57.3 C103.4 58.1 102.4 58.7 101.5 59.3 C100.6 59.9 99.6 60.5 98.6 61.0 C97.6 61.4 96.5 61.9 95.5 62.3 C94.4 62.6 93.4 62.9 92.3 63.2 C91.2 63.4 90.1 63.6 89.0 63.8 C87.8 63.9 86.7 64.0 85.6 64.0 C84.5 64.0 83.4 64.0 82.2 63.9 C81.1 63.8 80.0 63.6 78.9 63.4 C77.8 63.2 76.7 62.9 75.6 62.6 C74.5 62.2 73.5 61.8 72.4 61.4 C71.4 60.9 70.4 60.4 69.4 59.8 C68.4 59.2 67.5 58.6 66.6 57.8 C65.7 57.1 64.8 56.4 64.0 55.6 C63.3 54.7 62.5 53.9 61.8 52.9 C61.2 52.0 60.5 51.1 60.0 50.1 C59.4 49.1 58.9 48.1 58.5 47.0 C58.1 46.0 57.7 44.9 57.4 43.9 C57.1 42.8 56.8 41.7 56.6 40.6 C56.4 39.5 56.3 38.4 56.2 37.3 C56.1 36.2 56.1 35.1 56.1 34.0 C56.1 32.9 56.2 31.8 56.3 30.7 C56.4 29.6 56.6 28.5 56.8 27.4 C57.0 26.3 57.3 25.3 57.7 24.2 C58.0 23.2 58.4 22.1 58.9 21.1 C59.3 20.1 59.8 19.1 60.4 18.2 C61.0 17.2 61.6 16.3 62.3 15.4 C63.0 14.5 63.7 13.7 64.5 12.9 C65.2 12.1 66.1 11.3 66.9 10.6 C67.8 9.9 68.7 9.2 69.6 8.6 C70.6 7.9 71.5 7.4 72.5 6.9 C73.5 6.3 74.6 5.9 75.6 5.5 C76.7 5.1 77.8 4.7 78.9 4.4 C79.9 4.2 81.1 3.9 82.2 3.8 C83.3 3.6 84.5 3.6 85.6 3.6 C86.7 3.6 87.9 3.6 89.0 3.8 C90.1 3.9 91.3 4.1 92.4 4.4 C93.5 4.7 94.5 5.0 95.6 5.4 C96.6 5.9 97.7 6.3 98.7 6.9 C99.7 7.4 100.6 8.0 101.6 8.6 C102.5 9.2 103.4 9.9 104.2 10.6 C105.0 11.4 106.0 12.1 106.2 12.9 C106.4 13.7 105.7 14.6 105.5 15.4 C105.3 16.3 105.0 17.2 104.8 18.1 C104.6 19.1 104.4 20.0 104.2 21.0 C104.0 22.0 103.9 23.1 103.7 24.1 C103.6 25.2 103.4 26.2 103.3 27.3 C103.2 28.4 103.1 29.5 103.1 30.6 C103.0 31.7 103.0 32.9 103.0 34.0 Z" strokeWidth="1.35" />
          <clipPath id="bnc2"><path d="M98.2 34.0 C98.2 34.9 98.2 35.9 98.3 36.8 C98.3 37.8 98.4 38.7 98.4 39.6 C98.5 40.5 98.6 41.4 98.7 42.3 C98.8 43.2 98.9 44.0 99.1 44.9 C99.2 45.7 99.3 46.6 99.5 47.4 C99.7 48.2 99.8 49.0 100.0 49.7 C100.2 50.5 100.4 51.2 100.5 51.9 C100.7 52.6 101.3 53.3 101.1 53.9 C100.9 54.5 99.9 55.1 99.2 55.6 C98.5 56.2 97.6 56.6 96.7 57.0 C95.8 57.5 94.9 57.8 94.0 58.1 C93.1 58.4 92.2 58.6 91.3 58.8 C90.3 59.0 89.4 59.1 88.4 59.1 C87.5 59.2 86.5 59.2 85.6 59.2 C84.7 59.1 83.7 59.0 82.8 58.9 C81.9 58.8 80.9 58.6 80.0 58.4 C79.1 58.1 78.2 57.9 77.4 57.6 C76.5 57.3 75.6 56.9 74.8 56.5 C73.9 56.1 73.1 55.7 72.3 55.2 C71.5 54.7 70.8 54.1 70.0 53.5 C69.3 52.9 68.6 52.3 68.0 51.6 C67.3 51.0 66.7 50.2 66.2 49.5 C65.6 48.8 65.1 48.0 64.6 47.2 C64.1 46.4 63.7 45.6 63.3 44.7 C62.9 43.9 62.6 43.0 62.2 42.2 C61.9 41.3 61.6 40.4 61.4 39.5 C61.2 38.6 60.9 37.7 60.8 36.8 C60.6 35.9 60.5 34.9 60.4 34.0 C60.3 33.1 60.3 32.1 60.3 31.2 C60.4 30.2 60.4 29.2 60.6 28.3 C60.7 27.3 60.9 26.4 61.2 25.5 C61.5 24.5 61.8 23.6 62.3 22.8 C62.7 21.9 63.1 21.0 63.7 20.2 C64.2 19.4 64.8 18.6 65.4 17.9 C66.1 17.2 66.7 16.5 67.5 15.9 C68.2 15.2 68.9 14.6 69.7 14.1 C70.5 13.5 71.3 13.0 72.1 12.6 C73.0 12.1 73.8 11.7 74.7 11.3 C75.5 10.9 76.4 10.6 77.3 10.3 C78.2 10.0 79.1 9.8 80.0 9.6 C80.9 9.4 81.9 9.2 82.8 9.1 C83.7 9.0 84.7 9.0 85.6 9.0 C86.5 9.0 87.5 9.0 88.4 9.2 C89.3 9.3 90.2 9.5 91.1 9.7 C92.1 9.9 92.9 10.2 93.8 10.5 C94.7 10.9 95.5 11.2 96.4 11.7 C97.2 12.1 98.0 12.5 98.8 13.0 C99.5 13.5 100.6 14.1 100.9 14.6 C101.2 15.2 100.6 15.8 100.4 16.4 C100.3 17.1 100.1 17.7 100.0 18.4 C99.8 19.1 99.6 19.9 99.5 20.6 C99.4 21.4 99.2 22.2 99.1 23.0 C98.9 23.8 98.8 24.7 98.7 25.6 C98.6 26.5 98.5 27.4 98.4 28.3 C98.4 29.2 98.3 30.2 98.3 31.1 C98.2 32.1 98.2 33.1 98.2 34.0 Z" /></clipPath>
          <image href="/scooch/tacos-dark.webp" x="55.6" y="4.0" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc2)" />
        </g>
        <g>
          <path className="bn-rim" d="M166.9 34.0 C166.9 35.1 166.8 36.2 166.7 37.3 C166.6 38.4 166.4 39.5 166.2 40.6 C166.0 41.7 165.7 42.8 165.3 43.8 C164.9 44.9 164.5 45.9 164.0 46.9 C163.5 47.9 163.0 48.9 162.4 49.8 C161.8 50.8 161.2 51.7 160.5 52.6 C159.8 53.4 159.1 54.3 158.3 55.1 C157.5 55.9 156.7 56.7 155.8 57.4 C155.0 58.1 154.1 58.8 153.2 59.4 C152.3 60.1 151.3 60.7 150.3 61.2 C149.3 61.8 148.3 62.2 147.2 62.7 C146.2 63.1 145.1 63.5 144.0 63.8 C142.9 64.1 141.8 64.3 140.6 64.4 C139.5 64.6 138.3 64.7 137.2 64.6 C136.1 64.6 134.9 64.6 133.8 64.4 C132.6 64.2 131.5 64.0 130.4 63.7 C129.3 63.4 128.2 63.0 127.2 62.6 C126.2 62.1 125.1 61.6 124.2 61.1 C123.2 60.6 122.2 60.0 121.3 59.3 C120.4 58.7 119.5 58.0 118.6 57.3 C117.8 56.5 117.0 55.8 116.2 55.0 C115.4 54.2 114.7 53.3 114.0 52.5 C113.3 51.6 112.7 50.7 112.1 49.8 C111.5 48.8 111.0 47.9 110.5 46.9 C110.0 45.9 109.5 44.9 109.2 43.8 C108.8 42.8 108.5 41.7 108.2 40.6 C108.0 39.5 107.8 38.4 107.7 37.3 C107.5 36.2 107.5 35.1 107.5 34.0 C107.5 32.9 107.5 31.8 107.6 30.7 C107.8 29.6 107.9 28.5 108.2 27.4 C108.4 26.3 108.7 25.2 109.0 24.1 C109.4 23.1 109.8 22.0 110.2 21.0 C110.7 20.0 111.2 19.0 111.7 18.0 C112.3 17.0 112.9 16.1 113.6 15.2 C114.3 14.3 115.0 13.4 115.8 12.6 C116.6 11.8 117.4 11.0 118.3 10.3 C119.2 9.6 120.1 8.9 121.1 8.3 C122.0 7.7 123.0 7.2 124.1 6.7 C125.1 6.3 126.2 5.9 127.2 5.5 C128.3 5.2 129.4 4.9 130.5 4.7 C131.6 4.5 132.7 4.3 133.8 4.2 C135.0 4.1 136.1 4.1 137.2 4.1 C138.3 4.1 139.4 4.1 140.6 4.2 C141.7 4.3 142.8 4.5 143.9 4.7 C145.0 5.0 146.1 5.2 147.1 5.6 C148.2 5.9 149.3 6.3 150.3 6.8 C151.3 7.3 152.3 7.8 153.3 8.4 C154.2 9.0 155.2 9.6 156.1 10.4 C156.9 11.1 157.8 11.8 158.6 12.6 C159.3 13.5 160.1 14.3 160.7 15.2 C161.4 16.1 162.0 17.1 162.6 18.0 C163.1 19.0 163.7 20.0 164.1 21.0 C164.6 22.1 164.9 23.1 165.3 24.2 C165.6 25.2 165.9 26.3 166.2 27.4 C166.4 28.5 166.6 29.6 166.7 30.7 C166.8 31.8 166.9 32.9 166.9 34.0 Z" strokeWidth="1.35" />
          <clipPath id="bnc3"><path d="M162.2 34.0 C162.2 34.9 162.2 35.9 162.2 36.8 C162.1 37.7 162.0 38.7 161.8 39.6 C161.7 40.6 161.5 41.5 161.2 42.4 C161.0 43.3 160.7 44.2 160.3 45.1 C159.9 46.0 159.5 46.9 159.0 47.7 C158.5 48.5 157.9 49.3 157.3 50.1 C156.7 50.8 156.1 51.5 155.4 52.2 C154.7 52.8 153.9 53.4 153.1 54.0 C152.4 54.5 151.5 55.0 150.7 55.5 C149.9 55.9 149.0 56.3 148.1 56.7 C147.3 57.1 146.4 57.4 145.5 57.6 C144.6 57.9 143.7 58.1 142.8 58.3 C141.8 58.5 140.9 58.7 140.0 58.8 C139.1 58.9 138.1 59.0 137.2 59.0 C136.3 59.0 135.3 59.0 134.4 58.9 C133.5 58.8 132.5 58.7 131.6 58.5 C130.7 58.3 129.8 58.1 128.9 57.8 C128.0 57.5 127.1 57.2 126.2 56.7 C125.4 56.3 124.6 55.9 123.8 55.4 C123.0 54.9 122.2 54.3 121.5 53.7 C120.8 53.1 120.1 52.4 119.4 51.8 C118.8 51.1 118.2 50.4 117.6 49.6 C117.0 48.9 116.5 48.1 116.0 47.3 C115.5 46.5 115.0 45.7 114.6 44.9 C114.2 44.1 113.8 43.2 113.5 42.3 C113.1 41.4 112.8 40.5 112.6 39.6 C112.4 38.7 112.2 37.8 112.1 36.8 C112.0 35.9 111.9 34.9 111.9 34.0 C112.0 33.1 112.0 32.1 112.1 31.2 C112.3 30.2 112.5 29.3 112.7 28.4 C112.9 27.5 113.2 26.6 113.6 25.7 C113.9 24.9 114.3 24.0 114.7 23.2 C115.1 22.3 115.6 21.5 116.1 20.7 C116.6 19.9 117.1 19.2 117.7 18.4 C118.2 17.7 118.8 17.0 119.5 16.3 C120.1 15.6 120.8 14.9 121.5 14.3 C122.2 13.6 122.9 13.0 123.7 12.5 C124.4 11.9 125.3 11.4 126.1 10.9 C126.9 10.5 127.8 10.1 128.7 9.7 C129.6 9.4 130.5 9.1 131.5 8.9 C132.4 8.7 133.4 8.5 134.3 8.5 C135.3 8.4 136.2 8.4 137.2 8.4 C138.2 8.5 139.1 8.6 140.0 8.8 C141.0 8.9 141.9 9.1 142.8 9.4 C143.7 9.7 144.6 10.0 145.5 10.3 C146.4 10.7 147.2 11.1 148.0 11.5 C148.9 11.9 149.7 12.4 150.5 12.9 C151.2 13.4 152.0 14.0 152.7 14.5 C153.4 15.1 154.2 15.7 154.8 16.4 C155.5 17.0 156.1 17.7 156.7 18.5 C157.3 19.2 157.8 20.0 158.3 20.7 C158.8 21.5 159.2 22.4 159.6 23.2 C160.0 24.0 160.4 24.9 160.7 25.8 C161.0 26.7 161.2 27.6 161.5 28.5 C161.7 29.4 161.8 30.3 161.9 31.2 C162.1 32.1 162.1 33.1 162.2 34.0 Z" /></clipPath>
          <image href="/scooch/dumplings.webp" x="107.2" y="4.0" width="60.0" height="60.0" preserveAspectRatio="xMidYMid slice" clipPath="url(#bnc3)" />
        </g>
      </svg></div>
    <span className="tt-tcard__type">The regular</span>
    <span className="tt-tcard__sub">Consomé truther</span>
    <span className="tt-tcard__ev">you went back to your top 3 places 11 times</span>
  </div></div>);
const PartScSheetFallThe = (<div className="sc__sheet"><div className="cr-sheet">
    <span className="cr-sheet__grabber" />
    <div style={{padding: "0 34px"} as CSSProperties}>{PartTtTcardFallThe}</div>
    <div className="cr-row">
      <a className="cr-btn cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet"><i className="ph ph-export cr-ico--sm" aria-hidden="true" />Share</a>
      <a className="cr-icon-btn" href="/scooch/PalateSheetMenu" data-go="PalateSheetMenu" aria-label="Card options" style={{background: "var(--fill-2)"} as CSSProperties}><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
    </div>
  </div></div>);
const PartCrNav3 = (<div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Profile" data-go="Profile" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
  <span className="cr-nav__title cr-ellipsis" />
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/PostMenuOwn" data-go="PostMenuOwn" aria-label="Post options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
</div>);
const PartCrRowKrittikaThe = (<div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Krittika</b>{" the mulitas were the move"}</span>
    <span className="cr-t-cap cp-acts"><span>Sat</span><span>Reply</span></span>
  </span>
  <i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} />
</div>);
const PartScScrollDaniRanked = (<div className="sc__scroll" style={{paddingTop: "104px",gap: "12px"} as CSSProperties}>
  <div className="post__head">
    <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
    <span className="cr-col cr-grow">
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" ranked "}<a className="qp-placelink" href="/scooch/Place" data-go="Place">Birria-Landia</a></span>
      <span className="cr-t-foot">Sat</span>
    </span>
  </div>
  <div className="post__media" style={{aspectRatio: "9 / 8"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
    <div className="cr-scrim cr-scrim--top" />
    <div className="hero-over"><span className="cp-pills">
        <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
        <span className="cr-verdict cr-verdict--over cp-with">with Krittika, Matthew, Maya and 1 guest</span>
      </span></div>
  </div>
  <span className="rk rk--feed rk--line" role="img" aria-label="Ranked 2 of 42 on Dani's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 42 on Dani's list</span></span>
  <span className="cr-t-sub ga-cap" style={{color: "var(--label)"} as CSSProperties}>get the mulitas</span>
  <div className="cr-row" style={{flexWrap: "wrap"} as CSSProperties}><span className="react"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Krittika, Maya and 3 others"}</span></div>
  <hr className="cr-hr" />
  {PartCrRowKrittikaThe}
</div>);
const PartScScrollForYouFollowing2 = (<div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
  {shared.PartScTop2}
  <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
    <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
    <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
  </nav>
  {shared.PartTonightOutEating}
  {shared.PartPostMayaRanked}
</div>);
const PartPostHeadMayaRanked2 = (<div className="post__head">
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
  <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" ranked "}<b>Tacombi</b></span></span>
  <span className="cr-t-foot" style={{flex: "none"} as CSSProperties}>1 h</span>
  <a className="cr-icon-btn" href="/scooch/PostMenu" data-go="PostMenu" aria-label="Post options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
</div>);
const PartPostActionsOfOn2 = (<div className="post__actions">
  <button aria-label="Mmm, react"><i className="ph ph-fork-knife cr-ico" aria-hidden="true" /></button>
  <a href="/scooch/Comments" data-go="Comments" aria-label="Comments"><i className="ph ph-chat-circle cr-ico" aria-hidden="true" /></a>
  <a href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
  <span className="cr-grow" />
  <span className="rk rk--feed" role="img" aria-label="Ranked 1 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">1</span><span className="rk__of">of 38 on Maya's list</span></span>
  <button aria-label="Want to try"><i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></button>
</div>);
const PartPostMediaPost2 = (<a className="post__media" href="/scooch/Post" data-go="Post" style={{aspectRatio: "4 / 3"} as CSSProperties}>
  <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
  <div className="cr-scrim cr-scrim--top" />
  <div className="hero-over"><span className="cp-pills">
      <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
      <span className="cr-verdict cr-verdict--over cp-with">with Krittika, Matthew, Maya and 1 guest</span>
    </span></div>
</a>);
const PartPostActionsOfOn3 = (<div className="post__actions">
  <button aria-label="Mmm, react" data-place="Birria-Landia"><i className="ph ph-fork-knife cr-ico" aria-hidden="true" /></button>
  <a href="/scooch/Comments" data-go="Comments" aria-label="Comments"><i className="ph ph-chat-circle cr-ico" aria-hidden="true" /></a>
  <a href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
  <span className="cr-grow" />
  <span className="rk rk--feed" role="img" aria-label="Ranked 2 of 42 on Dani's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 42 on Dani's list</span></span>
  <button aria-label="Want to try" data-place="Birria-Landia"><i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></button>
</div>);
const PartScBottomFeedMealsListsYouSearch2 = (<div className="sc__bottom">{shared.PartCrTabbarWrapFeedMealsListsYouSearch2}</div>);
const PartScScrollDaniDani2 = (<div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
  {shared.PartScTopDani}
  <div className="cr-row" style={{gap: "16px",marginTop: "-6px"} as CSSProperties}>
    <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "84px",height: "84px"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
    <span className="cr-col cr-grow" style={{gap: "3px"} as CSSProperties}>
      <span className="sco-title f2-pname">Dani Reyes</span>
      <span className="cr-t-sub-em">42 ranked</span>
      <span className="f2-follow"><span>84 following</span><span>91 followers</span></span>
    </span>
  </div>
  <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-4px"} as CSSProperties}>birria evangelist. will travel for consomé</span>
  <div className="cr-row">
    <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/EditProfile" data-go="EditProfile">Edit profile</a>
    <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Taste" data-go="Taste">Your taste</a>
    <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Recap" data-go="Recap">Your table</a>
  </div>
  {shared.PartCrCardF2FriendProfile}
  <nav className="feed-tabs" aria-label="Profile">
    <a aria-current="page" href="/scooch/Profile" data-go="Profile">Posts</a>
    <a href="/scooch/Lists" data-go="Lists">Ranked</a>
    <a href="/scooch/Lists" data-go="Lists">Want to try</a>
    <a href="/scooch/ProfileLists" data-go="ProfileLists">Lists</a>
  </nav>
  {PartMiniGridRkBirriaLandia}
</div>);
const PartScScrollMayaRanked2 = (<div className="sc__scroll" style={{paddingTop: "104px",gap: "12px"} as CSSProperties}>
  <div className="post__head">
    <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
    <span className="cr-col cr-grow">
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" ranked "}<a className="qp-placelink" href="/scooch/Place" data-go="Place">Birria-Landia</a></span>
      <span className="cr-t-foot">2 h</span>
    </span>
  </div>
  <div className="post__media" style={{aspectRatio: "9 / 8"} as CSSProperties}>
    <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé, from Birria-Landia" /></div>
    <div className="cr-scrim cr-scrim--top" />
    <div className="hero-over"><span className="cp-pills">
        <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
        <span className="cr-verdict cr-verdict--over cp-with">with Jonah and Sihan</span>
      </span></div>
  </div>
  <span className="rk rk--feed rk--line" role="img" aria-label="Ranked 2 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 38 on Maya's list</span></span>
  <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>the consomé alone. get the mulitas and a large consomé</span>
  <div className="qp-acts">
    <button className="cr-btn cr-btn--sm"><i className="ph ph-bookmark-simple cr-ico--sm" aria-hidden="true" />Want to try</button>
    <a className="cr-btn cr-btn--sm" href="/scooch/Plan" data-go="Plan"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Plan it</a>
  </div>
  <a className="react qp-react" href="/scooch/ReactionsList" data-go="ReactionsList"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Ren, Krittika and 6 others said mmm"}</a>
  <hr className="cr-hr" />
  {shared.PartCrRowRenOk}
  <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
    <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
    <span className="cr-col cr-grow">
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" yes. next week?"}</span>
      <span className="cr-t-cap cp-acts"><span>48 min</span><span>Reply</span></span>
    </span>
    <i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />
  </div>
</div>);
const PartDivCardOf = (<div style={{position: "absolute",top: "54px",left: "12px",right: "12px",zIndex: "6",display: "flex",gap: "3px"} as CSSProperties} aria-label="Card 11 of 12">
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "linear-gradient(90deg,#fff 50%,rgba(255,255,255,.35) 50%)"} as CSSProperties} />
  <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "rgba(255,255,255,.35)"} as CSSProperties} />
</div>);
const PartANextCard = (<a href="/scooch/Recap" data-go="Recap" style={{position: "absolute",top: "214px",left: "50px",right: "50px",zIndex: "6",display: "block"} as CSSProperties} aria-label="Next card">{PartTtTcardFallThe}</a>);
const PartCrNav4 = (<div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/RecapPosted" data-go="RecapPosted" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
  <span className="cr-nav__title cr-ellipsis" />
  <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/PostMenu" data-go="PostMenu" aria-label="Post options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
</div>);
const PartPostHeadFridayBirriaBirria = (<div className="post__head">
  <span className="cr-pile">
    <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
    <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
    <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
    <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
  </span>
  <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub-em cr-ellipsis">Friday birria</span><a className="cr-t-foot" href="/scooch/Place" data-go="Place">Birria-Landia</a></span>
</div>);
const PartCrRowRenOk2 = (<div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Ren</b>{" ok next time i'm coming"}</span>
    <span className="cr-t-cap cp-acts"><span>1 h</span><a href="/scooch/ReplyingTo" data-go="ReplyingTo">Reply</a></span>
  </span>
  <i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} />
</div>);
const PartCrRowMayaThe = (<div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" the third consomé refill was the move"}</span>
    <span className="cr-t-cap cp-acts"><span>40 min</span><span>Reply</span></span>
  </span>
  <i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />
</div>);
const PartCrRowQpKrittikaSame = (<div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Krittika</b>{" same time next month?"}</span>
    <span className="cr-t-cap cp-acts"><span>32 min</span><span>Reply</span></span>
  </span>
  <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" /></button>
</div>);
const PartCrRowQpSihanSave = (<div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Sihan</b>{" save me a seat next time"}</span>
    <span className="cr-t-cap cp-acts"><span>12 min</span><span>Reply</span></span>
  </span>
  <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} /></button>
</div>);
const PartCrRowGaDaniIt = (<div className="cr-row ga-thread" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "28px",height: "28px"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
  <span className="cr-col cr-grow">
    <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" it's worse in person"}</span>
    <span className="cr-t-cap cp-acts"><span>Now</span><span>Reply</span></span>
  </span>
  <i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} />
</div>);
const PartCrColReportSent = (<div className="cr-col" style={{alignItems: "center",gap: "10px",textAlign: "center",padding: "8px 8px 4px"} as CSSProperties}>
  <span style={{width: "56px",height: "56px",borderRadius: "50%",background: "var(--fill-2)",display: "grid",placeItems: "center"} as CSSProperties}><i className="ph-bold ph-check cr-ico" aria-hidden="true" style={{fontSize: "26px",color: "var(--label)"} as CSSProperties} /></span>
  <span className="cr-t-title3">Report sent</span>
  <span className="cr-t-foot" style={{maxWidth: "290px"} as CSSProperties}>You'll hear back in Activity.<br />Maya won't know it was you.</span>
</div>);
const PartDivReplyTo = (<div style={{position: "absolute",left: "12px",right: "12px",bottom: "28px",zIndex: "6",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}><div style={{display: "flex",gap: "8px",alignItems: "center"} as CSSProperties}>
    <div className="cr-glass cr-glass--clear" style={{flex: "1",height: "48px",borderRadius: "24px",display: "flex",alignItems: "center",padding: "0 16px",color: "rgba(255,255,255,.9)",fontSize: "15px"} as CSSProperties}>Reply to Maya</div>
    <a className="cr-btn cr-glass cr-glass--clear" href="/scooch/PlanTonight" data-go="PlanTonight" style={{height: "48px",padding: "0 14px",color: "#fff",flex: "none",fontSize: "15px"} as CSSProperties}><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" />Plan a meal</a>
    <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Want to try" style={{width: "48px",height: "48px",color: "#fff"} as CSSProperties}><i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></button>
  </div></div>);
const PartDivYourTable = (<div style={{position: "absolute",top: "54px",left: "12px",right: "12px",zIndex: "6",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
  <div style={{display: "flex",gap: "4px"} as CSSProperties}><i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} /></div>
  <div className="cr-row" style={{color: "#fff"} as CSSProperties}>
    <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
    <span className="cr-col cr-grow">
      <b style={{fontSize: "15px"} as CSSProperties}>Your table</b>
      <span className="ga-left"><i className="ph ph-clock cr-ico--sm" aria-hidden="true" />23 h left</span>
    </span>
    <span className="cr-nav__group cr-glass cr-glass--clear" style={{color: "#fff"} as CSSProperties}>
      <button className="cr-icon-btn" aria-label="Pause" style={{color: "#fff"} as CSSProperties}><i className="ph-fill ph-pause cr-ico" aria-hidden="true" /></button>
      <a className="cr-icon-btn" href="/scooch/TonightOwnMenu" data-go="TonightOwnMenu" aria-label="Your post options" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
    </span>
    <a className="cr-icon-btn cr-glass cr-glass--clear" href="/scooch/MainTonightPosted" data-go="MainTonightPosted" aria-label="Close" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
  </div>
</div>);
const PartDivFirstBite = (<div style={{position: "absolute",left: "16px",right: "16px",bottom: "118px",zIndex: "6",display: "flex",flexDirection: "column",alignItems: "flex-start",gap: "10px"} as CSSProperties}>
  <span style={{fontSize: "20px",fontWeight: "600",color: "#fff",textShadow: "0 1px 8px rgba(0,0,0,.4)"} as CSSProperties}>first bite, no regrets</span>
  {shared.PartCrGlassPlace}
</div>);
const PartDivRenAnd = (<div style={{position: "absolute",left: "12px",right: "12px",bottom: "34px",zIndex: "6",display: "flex",gap: "8px",alignItems: "center"} as CSSProperties}>
  <span className="cr-glass cr-glass--clear ga-mmm">
    <span className="cr-pile">
      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
      <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
    </span>
    <i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />
    Ren and Maya
  </span>
  <span className="cr-grow" />
  <a className="cr-btn cr-glass cr-glass--clear" href="/scooch/TonightDeleteConfirm" data-go="TonightDeleteConfirm" style={{height: "48px",padding: "0 16px",color: "#fff",flex: "none",fontSize: "15px"} as CSSProperties}><i className="ph ph-trash cr-ico--sm" aria-hidden="true" />Delete</a>
</div>);

export default {

  Activity: (<div className="sc qa-sc" data-theme="light">{PartQaNavActivity}{PartScScrollQaNeedsYouFriday}</div>),

  ActivityEmpty: (<div className="sc qa-sc" data-theme="light">
    <div className="qa-nav">
      <a className="qa-nb" href="/scooch/FeedEmpty" data-go="FeedEmpty" aria-label="Back"><i className="ph ph-caret-left " aria-hidden="true" /></a>
      <span className="qa-nav__t">Activity</span>
      <span className="qa-nav__r"><a className="qa-nb" href="/scooch/NotifSettings" data-go="NotifSettings" aria-label="Notification settings"><i className="ph ph-gear-six " aria-hidden="true" /></a></span>
    </div>
    <div className="sc__scroll qa-scroll qa-scroll--empty"><div className="qa-empty">
        <span className="qa-empty__disc" aria-hidden="true"><i className="ph ph-heart " aria-hidden="true" /></span>
        <h2 className="qa-empty__t">Nothing here yet</h2>
        <p className="qa-empty__b">Mmm’s, tags and meal invites from friends land here.</p>
        <a className="qa-btn qa-btn--line qa-btn--lg" href="/scooch/FindFriends" data-go="FindFriends">Find friends</a>
      </div></div>
  </div>),

  ActivityFollowedBack: (<div className="sc qa-sc" data-theme="light">
    {PartQaNavActivity}
    <div className="sc__scroll qa-scroll">
      {PartQaSecQaNeedsYouFriday}
      <section className="qa-sec">
        <h2 className="qa-h">Today</h2>
        <div className="qa-list">
          {PartQaRowIsRenAnd}
          {PartQaRowIsKrittikaMoved}
          <div className="qa-row">
            <span className="qa-lead"><span className="qa-face qa-face--ini" aria-hidden="true">SO</span></span>
            <span className="qa-main"><span className="qa-tx"><b>Sam Ortiz</b>{" started following you "}<time className="qa-time">3h</time></span></span>
            <span className="qa-trail"><a className="qa-btn qa-btn--line" href="/scooch/Activity" data-go="Activity" aria-label="Following Sam, tap to unfollow">Following</a></span>
          </div>
        </div>
      </section>
      {PartQaSecYesterdayKrittikaMatthew}
      {PartQaSecThisWeekKrittika}
      {PartQaSecEarlierRenFollowed}
      {PartQaEndYouRe}
    </div>
  </div>),

  ActivityReactions: (<div className="sc qa-sc" data-theme="light">
    {PartQaNavActivity}
    {PartScScrollQaNeedsYouFriday}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet qa-sheet">
        <span className="cr-sheet__grabber" />
        <div className="qa-sh__head">
          <span style={{width: "44px"} as CSSProperties} />
          <span className="qa-sh__t">Said mmm</span>
          <a className="qa-nb" href="/scooch/Activity" data-go="Activity" aria-label="Close"><i className="ph ph-x " aria-hidden="true" /></a>
        </div>
        <div className="qa-sh__ctx">
          <span className="qa-thumb" aria-hidden="true"><img src="/scooch/r-birria-landia.webp" alt="" /></span>
          <span className="qa-sh__ctxt">{"Your "}<b>Birria-Landia</b>{" rank"}</span>
          <span className="qa-sh__n">5</span>
        </div>
        <div className="qa-plist">
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Krittika</span><span className="qa-pr__s">7 meals with you</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <a className="qa-hit" href="/scooch/FriendProfile" data-go="FriendProfile" aria-label="Maya" />
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Maya</span><span className="qa-pr__s">9 meals with you</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Matthew</span><span className="qa-pr__s">Friday birria with you</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Jonah</span><span className="qa-pr__s">Hosted Ramen night</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Ren</span><span className="qa-pr__s">Ramen night with you</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
        </div>
      </div></div>
  </div>),

  ActivityRecap: (<div className="sc qa-sc" data-theme="light">{PartQaNavActivity}{PartScScrollQaTodayMayaReplied}</div>),

  ActivityRecapReactions: (<div className="sc qa-sc" data-theme="light">
    {PartQaNavActivity}
    {PartScScrollQaTodayMayaReplied}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet qa-sheet">
        <span className="cr-sheet__grabber" />
        <div className="qa-sh__head">
          <span style={{width: "44px"} as CSSProperties} />
          <span className="qa-sh__t">Said mmm</span>
          <a className="qa-nb" href="/scooch/ActivityRecap" data-go="ActivityRecap" aria-label="Close"><i className="ph ph-x " aria-hidden="true" /></a>
        </div>
        <div className="qa-sh__ctx">
          <span className="qa-thumb" aria-hidden="true"><img src="/scooch/taco-lime.webp" alt="" /></span>
          <span className="qa-sh__ctxt">{"Your "}<b>Friday birria</b>{" recap"}</span>
          <span className="qa-sh__n">6</span>
        </div>
        <div className="qa-plist">
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Ren</span><span className="qa-pr__s">Ramen night with you</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Sihan</span><span className="qa-pr__s">Asked to join Friday birria</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <a className="qa-hit" href="/scooch/FriendProfile" data-go="FriendProfile" aria-label="Maya" />
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Maya</span><span className="qa-pr__s">At Friday birria</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Krittika</span><span className="qa-pr__s">At Friday birria</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Matthew</span><span className="qa-pr__s">At Friday birria</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
          <div className="qa-pr">
            <span className="qa-face" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
            <span className="qa-pr__c"><span className="qa-pr__n">Jonah</span><span className="qa-pr__s">Hosted Ramen night</span></span>
            <span className="qa-trail"><button className="qa-btn qa-btn--line">Following</button></span>
          </div>
        </div>
      </div></div>
  </div>),

  ActivityTaggedMatthew: (<div className="sc qa-sc" data-theme="light">
    {PartQaNavActivity}
    <div className="sc__scroll qa-scroll">
      <section className="qa-sec qa-sec--needs">
        <h2 className="qa-h">Needs you</h2>
        <div className="qa-list"><div className="qa-row is-new">
            <span className="qa-dot" role="img" aria-label="New" />
            <a className="qa-hit" href="/scooch/LogVisit" data-go="LogVisit" aria-label="Rank Birria-Landia" />
            <a className="qa-lead qa-lead--link" href="/scooch/Profile" data-go="Profile" aria-label="Open profile"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></a>
            <span className="qa-main"><span className="qa-tx"><b>Dani</b>{" tagged you at "}<b>Birria‑Landia</b>{". Rank it "}<time className="qa-time">32m</time></span></span>
            <span className="qa-trail"><span className="qa-chev" aria-hidden="true"><i className="ph-bold ph-caret-right " aria-hidden="true" /></span></span>
          </div></div>
      </section>
      <section className="qa-sec">
        <h2 className="qa-h">Today</h2>
        <div className="qa-list"><div className="qa-row is-new">
            <span className="qa-dot" role="img" aria-label="New" />
            <a className="qa-hit" href="/scooch/Post" data-go="Post" />
            <span className="qa-lead"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span></span>
            <span className="qa-main"><span className="qa-tx"><b>Krittika</b>{" said mmm to your "}<b>Dolar Shop</b>{" rank "}<time className="qa-time">1h</time></span></span>
            <span className="qa-trail"><span className="qa-thumb" aria-hidden="true"><img src="/scooch/r-dolar.webp" alt="" /></span></span>
          </div></div>
      </section>
      <section className="qa-sec">
        <h2 className="qa-h">Yesterday</h2>
        <div className="qa-list">
          {PartQaRowFridayBirria}
          <div className="qa-row">
            <a className="qa-hit" href="/scooch/MealDecided" data-go="MealDecided" />
            <a className="qa-lead qa-lead--link" href="/scooch/Profile" data-go="Profile" aria-label="Open profile"><span className="qa-face" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span></a>
            <span className="qa-main">
              <span className="qa-tx"><b>Dani</b>{" posted in "}<b>Friday birria</b><time className="qa-time">1d</time></span>
              <span className="qa-q">“street parking is rough, take the F to 2nd Ave”</span>
            </span>
          </div>
        </div>
      </section>
      <section className="qa-sec">
        <h2 className="qa-h">This week</h2>
        <div className="qa-list"><div className="qa-row">
            <a className="qa-hit" href="/scooch/MealDecided" data-go="MealDecided" />
            <span className="qa-lead"><span className="qa-glyph" aria-hidden="true"><i className="ph ph-check-circle " aria-hidden="true" /></span></span>
            <span className="qa-main"><span className="qa-tx">{"You voted on "}<b>Friday birria</b><time className="qa-time">Wed</time></span></span>
          </div></div>
      </section>
      {PartQaEndYouRe}
    </div>
  </div>),

  BlockConfirmKrit: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--BlockConfirmKrit" hidden />
    <div style={{position: "absolute",inset: "0",background: "#000"} as CSSProperties} />
    <div className="cr-photo " style={{position: "absolute",left: "0",right: "0",top: "150px",height: "520px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
    {PartDivKrittikaPM}
    <div className="sc__dim" />
    <div role="dialog" aria-label="Block Krittika" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Krittika also leaves meals you host.</div>
        <a href="/scooch/MealDone" data-go="MealDone" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Block Krittika</a>
      </div>
      <a className="cr-glass" href="/scooch/MealDone" data-go="MealDone" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  BlockConfirmPost: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--BlockConfirmPost" hidden />
    {shared.PartCrNav2}
    {shared.PartScScrollMayaRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div role="dialog" aria-label="Block Maya" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Maya also leaves meals you host.</div>
        <a href="/scooch/Main" data-go="Main" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Block Maya</a>
      </div>
      <a className="cr-glass" href="/scooch/Post" data-go="Post" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  Comments: (<div className="sc qp-comments" data-theme="light">
    <i className="pcz pcz--social pcz-b--Main" hidden />
    {PartScScrollForYouFollowing}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
    <div className="sc__dim qp-dim" />
    <div className="sc__sheet qp-csheet" role="dialog" aria-label="Comments"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="qp-csheet__title">Comments</div>
        <div className="qp-csheet__list">
          {PartCrRowQpRenOk}
          {PartCrRowQpMayaYes}
          {PartCrRowQpKrittikaThe}
          {PartCrRowQpSihanAdding}
          {PartCrRowQpJonahGo}
          <p className="qp-end">That's every comment</p>
        </div>
        <div className="qp-csheet__composer">
          <div className="qp-csheet__quick" aria-label="Quick replies"><button>mmm</button><button>need this</button><button>when are we going</button><button>saving it</button></div>
          <div className="cr-composer__field qp-field">
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
            <span className="cr-grow">Add a comment for Maya</span>
            <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
          </div>
        </div>
      </div></div>
  </div>),

  FeedEmpty: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--FeedEmpty" hidden />
    <div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
      <div className="sc__top" style={{gap: "8px"} as CSSProperties}>
        {shared.PartSpan2}
        <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-heart cr-ico" aria-hidden="true" /></a>
        <a className="ct-plan qp-plus" href="/scooch/Who" data-go="Who" aria-label="Plan a meal"><i className="ph-bold ph-plus" aria-hidden="true" /></a>
      </div>
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="false">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="true" aria-current="page">Following</a>
      </nav>
      <div className="empty f2-empty f5-empty">
        <span className="pc-seat" role="img" aria-label="scooch"><svg className="sco-mark" viewBox="150 250 760 560" role="img" aria-label="scooch" style={{height: "34px",width: "auto",display: "block"} as CSSProperties}>{shared.PartPath4}{shared.PartPath5}</svg></span>
        <span className="cr-t-title3 pc-serif">Your table is still filling up</span>
        <span className="cr-t-sub" style={{color: "var(--label-2)",maxWidth: "280px"} as CSSProperties}>Follow friends and their ranks land here.</span>
        <a className="cr-btn cr-press cr-btn--primary" href="/scooch/FindFriends" data-go="FindFriends"><i className="ph-bold ph-user-plus cr-ico--sm" aria-hidden="true" />Find friends</a>
      </div>
      <div className="sec-h"><b>People at NYU you may know</b></div>
      <div className="cr-list">
        <div className="cr-row-item">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-col cr-grow"><span>Maya</span><span className="cr-t-foot">In your contacts</span></span>
          <button className="cr-btn cr-press" style={{height: "32px",fontSize: "15px",padding: "0 14px",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Follow</button>
        </div>
        <div className="cr-row-item">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-jonah.webp" alt="" /></span>
          <span className="cr-col cr-grow"><span>Jonah</span><span className="cr-t-foot">2 mutual friends</span></span>
          <button className="cr-btn cr-press" style={{height: "32px",fontSize: "15px",padding: "0 14px",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Follow</button>
        </div>
        <div className="cr-row-item">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
          <span className="cr-col cr-grow"><span>Ren</span><span className="cr-t-foot">eats with Maya and Krittika</span></span>
          <button className="cr-btn cr-press" style={{height: "32px",fontSize: "15px",padding: "0 14px",background: "var(--label)",color: "var(--bg)"} as CSSProperties}>Follow</button>
        </div>
      </div>
      <a className="cr-card" href="/scooch/Main" data-go="Main" style={{padding: "14px",display: "flex",gap: "12px",alignItems: "center"} as CSSProperties}>
        <span className="cr-row-item__icon"><i className="ph ph-compass " aria-hidden="true" /></span>
        <span className="cr-col cr-grow"><span className="cr-t-headline">Browse For you</span><span className="cr-t-foot">Popular ranks near Washington Sq</span></span>
        <i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" />
      </a>
    </div>
    <div className="sc__fade" />
    <div className="sc__bottom"><div className="cr-tabbar-wrap"><nav className="cr-tabbar cr-glass pl-tabbar" style={{"--n":"5","--sel":"0"} as CSSProperties} aria-label="Tabs">
          <span className="cr-tabbar__lens" />
          <a className="cr-tab" href="/scooch/Main" data-go="Main" aria-selected="true" aria-current="page"><i className="ph-fill ph-house cr-ico" aria-hidden="true" /><span>Feed</span></a>
          <a className="cr-tab" href="/scooch/Meals" data-go="Meals" aria-selected="false"><i className="ph ph-fork-knife cr-ico" aria-hidden="true" /><span>Meals</span></a>
          <a className="cr-tab" href="/scooch/ListsEmpty" data-go="ListsEmpty" aria-selected="false"><i className="ph ph-list-numbers cr-ico" aria-hidden="true" /><span>Lists</span></a>
          <a className="cr-tab" href="/scooch/Profile" data-go="Profile" aria-selected="false"><i className="ph ph-user-circle cr-ico" aria-hidden="true" /><span>You</span></a>
          <a className="cr-tab cr-tab--search" href="/scooch/Search" data-go="Search" aria-selected="false"><i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" /><span>Search</span></a>
        </nav></div></div>
  </div>),

  FeedError: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--FeedError" hidden />
    <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
      </nav>
      <div className="ga-err" role="status">
        <i className="ph ph-cloud-slash cr-ico" aria-hidden="true" />
        <span className="cr-t-sub-em cr-grow">Couldn't load new posts</span>
        <a className="cr-btn cr-btn--sm" href="/scooch/Main" data-go="Main" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}><i className="ph-bold ph-arrows-clockwise cr-ico--sm" aria-hidden="true" />Try again</a>
      </div>
      {shared.PartTonightOutEating}
      {shared.PartPostMayaRanked}
      {PartQpFeedendYouRe}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  FeedFollowing: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--FeedFollowing" hidden />
    <div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="false">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="true" aria-current="page">Following</a>
      </nav>
      {shared.PartPostRamenNight}
      {shared.PartCrCardMatthewIs}
      {shared.PartPostSihanMade}
      {PartQpFeedendYouRe}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  FeedGestures: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--FeedGestures" hidden />
    <div className="sc__scroll" style={{gap: "12px",paddingTop: "58px"} as CSSProperties}>
      <article className="post">
        {shared.PartPostHeadMayaRanked}
        <a className="post__media" href="/scooch/Post" data-go="Post" style={{aspectRatio: "4 / 3"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé, from Birria-Landia" /></div>
          <div className="cr-scrim cr-scrim--top" />
          <span className="react-burst" aria-hidden="true"><i className="ph-fill ph-fork-knife " aria-hidden="true" /></span>
          <div className="hero-over"><span className="cp-pills">
              <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
              <span className="cr-verdict cr-verdict--over cp-with">with Jonah and Sihan</span>
            </span></div>
        </a>
        {shared.PartPostActionsOfOn}
        <span className="cr-t-foot pc-mmm-line" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}>
          <span className="pc-mmm-faces" aria-hidden="true">
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "18px",height: "18px"} as CSSProperties}><img src="/scooch/a-ren.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "18px",height: "18px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
          </span>
          <span><b>You</b>{", "}<b>Ren</b>{", "}<b>Krittika</b>{" and 6 others said mmm"}</span>
        </span>
        <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Maya</b>{" the consomé alone. get the mulitas"}</span>
      </article>
      {shared.PartPostJonahRanked}
    </div>
    <a className="cr-glass feed-newpill" href="/scooch/Main" data-go="Main" aria-label="New posts, scroll to top">
      <i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" />
      <span className="cr-pile">
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
      </span>
      New posts
    </a>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  FeedSkeleton: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--FeedSkeleton" hidden />
    <div className="sc__scroll" style={{gap: "12px"} as CSSProperties} aria-busy="true" aria-label="Loading posts">
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
      </nav>
      <div className="tonight" aria-hidden="true">
        <span className="tonight__i">
          <span className="cr-skel" style={{width: "66px",height: "66px",borderRadius: "50%"} as CSSProperties} />
          <span className="cr-skel" style={{height: "10px",width: "44px"} as CSSProperties} />
        </span>
        <span className="tonight__i">
          <span className="cr-skel" style={{width: "66px",height: "66px",borderRadius: "50%"} as CSSProperties} />
          <span className="cr-skel" style={{height: "10px",width: "44px"} as CSSProperties} />
        </span>
        <span className="tonight__i">
          <span className="cr-skel" style={{width: "66px",height: "66px",borderRadius: "50%"} as CSSProperties} />
          <span className="cr-skel" style={{height: "10px",width: "44px"} as CSSProperties} />
        </span>
        <span className="tonight__i">
          <span className="cr-skel" style={{width: "66px",height: "66px",borderRadius: "50%"} as CSSProperties} />
          <span className="cr-skel" style={{height: "10px",width: "44px"} as CSSProperties} />
        </span>
        <span className="tonight__i">
          <span className="cr-skel" style={{width: "66px",height: "66px",borderRadius: "50%"} as CSSProperties} />
          <span className="cr-skel" style={{height: "10px",width: "44px"} as CSSProperties} />
        </span>
      </div>
      {PartPost}
      {PartPost}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  FindFriends: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--FindFriends" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Main" data-go="Main" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Find friends</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "16px"} as CSSProperties}>
      <div className="cr-search"><i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" /><span>Name or @username</span></div>
      <a className="ct-card s2-icard" href="/scooch/ShareProfile" data-go="ShareProfile" aria-label="Save someone a seat. Share your invite link">
        <div className="bn bn--xs" role="img" aria-label="1 going: you. You are hosting. 1 spot open. No place yet." data-t3="mini"><svg xmlns="http://www.w3.org/2000/svg" className="gx" viewBox="0 0 96.0 56.9" width="96.0" height="56.9" aria-hidden="true" style={{display: "block",overflow: "visible"} as CSSProperties}>
            <defs>
              <filter id="g3d633b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7" /></filter>
              <filter id="g3d633b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" /></filter>
              <filter id="g3d633b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.1" /></filter>
              <filter id="g3d633b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.8" /></filter>
              <filter id="g3d633b5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" /></filter>
              <filter id="g3d633b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.2" /></filter>
              <filter id="g3d633b7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.9" /></filter>
              <filter id="g3d633b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5.6" /></filter>
              <filter id="g3d633mute"><feColorMatrix type="saturate" values=".1" /></filter>
              <filter id="g3d633tone"><feColorMatrix type="saturate" values=".92" /></filter>
              <filter id="g3d633eaten"><feColorMatrix type="saturate" values=".88" /></filter>
              <clipPath id="g3c634"><circle cx="38.9" cy="33.5" r="14.6" /></clipPath>
            </defs>
            <g data-person="open1" data-status="open" aria-label="Open spot">
              <circle cx="31.7" cy="20.2" r="12.4" fill="var(--g-ghostbg,#fbf8f4)" />
              <circle cx="31.7" cy="20.2" r="12.4" fill="none" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.00" strokeDasharray="3.0 2.5" strokeLinecap="round" />
              <path d="M28.2 20.2H35.2M31.7 16.7V23.7" stroke="var(--g-dash,#b4a99b)" strokeWidth="1.30" strokeLinecap="round" />
            </g>
            <g data-person="dani" data-status="going" aria-label="You, host, going.">
              <circle cx="38.9" cy="35.0" r="15.2" fill="var(--g-fsh,rgba(40,28,18,.20))" filter="url(#g3d633b2)" />
              <circle cx="38.9" cy="33.5" r="15.7" fill="var(--g-ring,#f5eee2)" />
              <g clipPath="url(#g3c634)"><image href="/scooch/a-dani.webp" x="23.7" y="19.2" width="30.4" height="30.4" preserveAspectRatio="xMidYMid slice" filter="url(#g3d633tone)" transform="rotate(3.4 38.9 33.5)" /></g>
            </g>
          </svg></div>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="ct-card__title s2-icard__t">Save someone a seat</span><span className="s2-icard__u">scooch.club/@dani</span></span>
        <i className="ph ph-export cr-ico" aria-hidden="true" />
      </a>
      <div className="s2-sec">
        <div className="s2-h">People who eat with your friends</div>
        <div className="s2-list">
          <div className="s2-g s2-p">
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties} aria-hidden="true">AN</span>
            <span className="s2-g__c">
              <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}><a href="/scooch/FriendProfileLocked" data-go="FriendProfileLocked" style={{color: "inherit",textDecoration: "none"} as CSSProperties}>Ana</a></span>
              {shared.PartS2MutEatsWith}
            </span>
            <button className="cr-btn cr-press s2-follow">Follow</button>
            <a className="cr-icon-btn cr-glass cr-lens s2-planw" href="/scooch/Who" data-go="Who" aria-label="Plan with Ana"><i className="ph ph-fork-knife " aria-hidden="true" /></a>
          </div>
          <div className="s2-g s2-p">
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties} aria-hidden="true">LU</span>
            {PartS2GCLuiseatsWith}
            <button className="cr-btn cr-press s2-follow">Follow</button>
            <a className="cr-icon-btn cr-glass cr-lens s2-planw" href="/scooch/Who" data-go="Who" aria-label="Plan with Luis"><i className="ph ph-fork-knife " aria-hidden="true" /></a>
          </div>
          <div className="s2-g s2-p">
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties} aria-hidden="true">JA</span>
            <span className="s2-g__c">
              <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Jae</span>
              <span className="s2-mut" style={{margin: "0"} as CSSProperties}>
                <span className="cr-pile s2-pile" style={{"--s":"20px"} as CSSProperties}><span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "20px",height: "20px",fontSize: "7px",flex: "none"} as CSSProperties}><img src="/scooch/a-sihan.webp" alt="" /></span></span>
                <span>eats with Sihan</span>
              </span>
            </span>
            <button className="cr-btn cr-press s2-follow">Follow</button>
            <a className="cr-icon-btn cr-glass cr-lens s2-planw" href="/scooch/Who" data-go="Who" aria-label="Plan with Jae"><i className="ph ph-fork-knife " aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="s2-sec">
        <div className="s2-h s2-hrow"><span>From contacts you shared</span><a href="/scooch/ContactsPrimer" data-go="ContactsPrimer">Manage</a></div>
        <div className="s2-list"><div className="s2-g s2-p">
            <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "44px",height: "44px",fontSize: "15px",flex: "none"} as CSSProperties} aria-hidden="true">TH</span>
            <span className="s2-g__c">
              <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Theo</span>
              <span className="s2-mut" style={{margin: "0"} as CSSProperties}><span>Follows you</span></span>
            </span>
            <button className="cr-btn cr-press s2-follow">Follow back</button>
          </div></div>
      </div>
      {shared.PartS2SecNotOn}
    </div>
  </div>),

  FriendMenu: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--FriendMenu" hidden />
    {shared.PartCrNavMaya}
    {shared.PartScScrollMayaAlvarez}
    <div className="cr-menu cr-glass" role="menu" style={{position: "absolute",top: "98px",right: "16px",zIndex: "31",boxShadow: "var(--shadow-float)",minWidth: "240px"} as CSSProperties}>
      <a role="menuitem" href="/scooch/ShareSheet" data-go="ShareSheet">Share profile<i className="ph ph-export cr-ico" aria-hidden="true" /></a>
      <hr />
      <a role="menuitem" href="/scooch/FriendProfile" data-go="FriendProfile">Mute Maya<i className="ph ph-speaker-slash cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/FriendProfile" data-go="FriendProfile">Unfollow<i className="ph ph-user-minus cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" className="is-danger" href="/scooch/ReportProfile" data-go="ReportProfile">Report Maya<i className="ph ph-flag cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" className="is-danger" href="/scooch/BlockConfirm" data-go="BlockConfirm">Block Maya<i className="ph ph-prohibit cr-ico" aria-hidden="true" /></a>
    </div>
  </div>),

  FriendProfile: (<div className="sc sc--plain" data-theme="light"><i className="pcz pcz--social pcz-b--FriendProfile" hidden />{shared.PartCrNavMaya}{shared.PartScScrollMayaAlvarez}</div>),

  FriendProfileLocked: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--FriendProfileLocked" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/FindFriends" data-go="FindFriends" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">@ana</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Profile options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></button>
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      <div className="cr-row" style={{gap: "16px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--lg" style={{width: "84px",height: "84px",fontSize: "28px",background: "var(--fill-2)",color: "var(--label)"} as CSSProperties} aria-hidden="true">AN</span>
        <span className="cr-col cr-grow" style={{gap: "3px"} as CSSProperties}>
          <span className="sco-title f2-pname">Ana Ruiz</span>
          <span className="cr-t-sub-em">31 ranked</span>
          <span className="f2-follow"><span>150 following</span><span>162 followers</span></span>
          <span className="cr-t-foot">NYU</span>
        </span>
      </div>
      <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-4px"} as CSSProperties}>dumpling census, block by block</span>
      <div className="cr-row" style={{gap: "10px"} as CSSProperties}>
        <span className="cr-pile">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        </span>
        <span className="cr-t-foot cr-grow">Followed by Maya and Krittika</span>
      </div>
      <a className="cr-btn cr-press" href="/scooch/FriendProfileLocked" data-go="FriendProfileLocked" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}><i className="ph-bold ph-user-plus cr-ico--sm" aria-hidden="true" />Follow</a>
      <nav className="feed-tabs" role="tablist" aria-label="Profile">
        <a role="tab" aria-selected="false" href="/scooch/FriendProfileLocked" data-go="FriendProfileLocked">Posts</a>
        <a role="tab" aria-selected="true" aria-current="page" href="/scooch/FriendProfileLocked" data-go="FriendProfileLocked"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />Ranked</a>
        <a role="tab" aria-selected="false" href="/scooch/FriendProfileLocked" data-go="FriendProfileLocked"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />Want to try</a>
      </nav>
      <div className="ga-locked"><i className="ph ph-lock-simple cr-ico" aria-hidden="true" /><span className="cr-t-headline">Follow to see Ana's ranks</span></div>
    </div>
  </div>),

  FriendProfilePalate: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--FriendProfilePalate" hidden />
    {shared.PartCrNavMaya}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "14px"} as CSSProperties}>
      {shared.PartCrRowMayaAlvarez}
      {shared.PartCrCardF2MealsTogetherYou}
      <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-4px"} as CSSProperties}>{"tacos > everything. ask me about horchata"}</span>
      <div className="cr-row">
        <button className="cr-btn cr-grow" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}>Following<i className="ph-bold ph-caret-down cr-ico--sm" aria-hidden="true" /></button>
        <a className="cr-btn cr-btn--primary cr-grow" href="/scooch/Plan" data-go="Plan"><i className="ph-bold ph-fork-knife cr-ico--sm" aria-hidden="true" />Invite to a meal</a>
      </div>
      <div className="tt-palate"><div className="tt-palate__in" aria-label="Palate type The scout, finds it first, fall 2026">
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "1px"} as CSSProperties}><span className="tt-palate__type">The scout</span><span className="tt-palate__sub cr-ellipsis">Finds it first</span></span>
          <span className="tt-season">fall '26</span>
        </div></div>
      <nav className="feed-tabs" role="tablist" aria-label="Profile">
        <a role="tab" aria-selected="true" aria-current="page" href="/scooch/FriendProfile" data-go="FriendProfile">Posts</a>
        <a role="tab" aria-selected="false" href="/scooch/Lists" data-go="Lists">Ranked</a>
        <a role="tab" aria-selected="false" href="/scooch/Lists" data-go="Lists">Want to try</a>
      </nav>
      {shared.PartMiniGridRkTacombiBirria}
    </div>
  </div>),

  Main: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--Main" hidden />
    <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
      {shared.PartScTop}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
      </nav>
      {shared.PartTonightOutEating}
      {PartPostMayaRanked2}
      {shared.PartPostJonahRanked}
      {PartQpFeedendYouRe}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  MainSaved: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--Main" hidden />
    <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
      {shared.PartScTop}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
      </nav>
      {shared.PartTonightOutEating}
      <article className="post">
        {shared.PartPostHeadMayaRanked}
        <a className="post__media qp-has-savebar" href="/scooch/Post" data-go="Post" style={{aspectRatio: "4 / 3"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé, from Birria-Landia" /></div>
          <div className="cr-scrim cr-scrim--top" />
          <div className="hero-over"><span className="cp-pills">
              <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
              <span className="cr-verdict cr-verdict--over cp-with">with Jonah and Sihan</span>
            </span></div>
        </a>
        <div className="qp-savebar" role="status">
          <i className="ph-fill ph-bookmark-simple qp-savebar__ic" aria-hidden="true" />
          <span>{"Saved to "}<a href="/scooch/ListsWant" data-go="ListsWant">Want to try</a></span>
        </div>
        <div className="post__actions">
          <button aria-label="Mmm, react" data-place="Birria-Landia"><i className="ph-fill ph-fork-knife cr-ico" aria-hidden="true" /></button>
          <a href="/scooch/Comments" data-go="Comments" aria-label="Comments"><i className="ph ph-chat-circle cr-ico" aria-hidden="true" /></a>
          <a href="/scooch/ShareSheet" data-go="ShareSheet" aria-label="Share"><i className="ph ph-export cr-ico" aria-hidden="true" /></a>
          <span className="cr-grow" />
          <span className="rk rk--feed" role="img" aria-label="Ranked 2 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 38 on Maya's list</span></span>
          <a className="qp-saved-btn" href="/scooch/Main" data-go="Main" aria-label="Saved to Want to try" aria-pressed="true" data-place="Birria-Landia"><i className="ph-fill ph-bookmark-simple cr-ico" aria-hidden="true" /></a>
        </div>
        {shared.PartCrTFootRenKrittika}
        <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Maya</b>{" the consomé alone. get the mulitas"}</span>
      </article>
      {shared.PartPostJonahRanked}
      {PartQpFeedendYouRe}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  MainTonightPosted: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--MainTonightPosted" hidden />
    <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
      </nav>
      <div className="tonight" aria-label="Out eating tonight">
        <a className="tonight__i" href="/scooch/TonightOwn" data-go="TonightOwn" aria-label="Your Tonight post">
          <span className="ring" style={{position: "relative"} as CSSProperties}>
            <div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
            <span style={{position: "absolute",right: "-3px",bottom: "-3px",display: "flex"} as CSSProperties}><span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "26px",height: "26px",boxShadow: "0 0 0 2px var(--bg-grouped)"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span></span>
          </span>
          <span>Your table</span>
        </a>
        {shared.PartTonightIStory}
        {shared.PartTonightIStory2}
        {shared.PartTonightIStory3}
        {shared.PartTonightIStory4}
      </div>
      {shared.PartPostMayaRanked}
      {shared.PartPostJonahRanked}
      {PartQpFeedendYouRe}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "170px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}><i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">Posted to your table</span></div>
  </div>),

  Main__dark: (<div className="sc" data-theme="dark">
    <i className="pcz pcz--social pcz-b--Main__dark" hidden />
    {PartScScrollForYouFollowing}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  PalateSheet: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--PalateSheet" hidden />
    {PartScScrollDaniDani}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote2}
    <div className="sc__dim" />
    {PartScSheetFallThe}
  </div>),

  PalateSheetMenu: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--PalateSheetMenu" hidden />
    {PartScScrollDaniDani}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote2}
    <div className="sc__dim" />
    {PartScSheetFallThe}
    <div style={{position: "absolute",bottom: "92px",right: "24px",zIndex: "45"} as CSSProperties}><div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",width: "250px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/PalateSheet" data-go="PalateSheet">Save image<i className="ph ph-download-simple cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" href="/scooch/ProfileUnpinned" data-go="ProfileUnpinned">Unpin from profile<i className="ph ph-push-pin-slash cr-ico" aria-hidden="true" /></a>
      </div></div>
  </div>),

  Post: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--Post" hidden />
    {shared.PartCrNav2}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "12px"} as CSSProperties}>
      <div className="post__head">
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" ranked "}<a className="qp-placelink" href="/scooch/Place" data-go="Place">Birria-Landia</a></span>
          <span className="cr-t-foot">2 h</span>
        </span>
      </div>
      <div className="post__media" style={{aspectRatio: "9 / 8"} as CSSProperties}>
        <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé, from Birria-Landia" /></div>
        <div className="cr-scrim cr-scrim--top" />
        <div className="hero-over"><span className="cp-pills">
            <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
            <span className="cr-verdict cr-verdict--over cp-with">with Jonah and Sihan</span>
          </span></div>
      </div>
      <span className="rk rk--feed rk--line" role="img" aria-label="Ranked 2 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 38 on Maya's list</span></span>
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>the consomé alone. get the mulitas and a large consomé</span>
      <div className="qp-acts">
        <button className="cr-btn cr-btn--sm"><i className="ph ph-bookmark-simple cr-ico--sm" aria-hidden="true" />Want to try</button>
        <a className="cr-btn cr-btn--sm" href="/scooch/Plan" data-go="Plan"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Plan it</a>
      </div>
      <a className="react qp-react" href="/scooch/ReactionsList" data-go="ReactionsList"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Ren, Krittika and 6 others said mmm"}</a>
      <hr className="cr-hr" />
      <div className="qp-thread">
        {PartCrRowQpRenOk}
        {PartCrRowQpMayaYes}
        {PartCrRowQpKrittikaThe}
        {PartCrRowQpSihanAdding}
        {PartCrRowQpJonahGo}
        <p className="qp-end">That's every comment</p>
      </div>
    </div>
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
  </div>),

  PostAudience: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostAudience" hidden />
    {PartCrNav3}
    {PartScScrollDaniRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Add a reply</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/PostMenuOwn" data-go="PostMenuOwn" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Who can see it</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <a className="cr-row-item" href="/scooch/PostOwn" data-go="PostOwn" style={{gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph ph-users " aria-hidden="true" /></span>
            <span className="cr-grow">Followers</span>
            <span className="ga-radio is-on"><i className="ph-bold ph-check " aria-hidden="true" /></span>
          </a>
          <a className="cr-row-item" href="/scooch/PostOwn" data-go="PostOwn" style={{gap: "12px"} as CSSProperties}>
            <span className="cr-row-item__icon"><i className="ph ph-lock-simple " aria-hidden="true" /></span>
            <span className="cr-grow">Only me</span>
            <span className="ga-radio" />
          </a>
        </div>
      </div></div>
  </div>),

  PostDeleteConfirm: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostDeleteConfirm" hidden />
    {PartCrNav3}
    {PartScScrollDaniRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Add a reply</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div role="dialog" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Your #2 rank stays on your list.</div>
        <a href="/scooch/Profile" data-go="Profile" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Delete post</a>
      </div>
      <a className="cr-glass" href="/scooch/PostOwn" data-go="PostOwn" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  PostEditCaption: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostEditCaption" hidden />
    {PartCrNav3}
    {PartScScrollDaniRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Add a reply</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/PostOwn" data-go="PostOwn" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Edit caption</span>
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/PostOwn" data-go="PostOwn" aria-label="Done" style={{background: "var(--ink)",color: "var(--on-ink)"} as CSSProperties}><i className="ph-bold ph-check " aria-hidden="true" /></a>
        </div>
        <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
          <div className="cr-photo " style={{width: "64px",height: "64px",aspectRatio: "1",borderRadius: "12px",flex: "none"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
          <div className="ga-field cr-grow">get the mulitas and a large consomé<i className="ga-caret" /></div>
        </div>
      </div></div>
  </div>),

  PostMenu: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostMenu" hidden />
    {PartScScrollForYouFollowing2}
    <div className="cr-menu cr-glass" role="menu" style={{position: "absolute",top: "278px",right: "16px",zIndex: "31",boxShadow: "var(--shadow-float)"} as CSSProperties}>
      <a role="menuitem" href="/scooch/Place" data-go="Place">Want to try<i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/Plan" data-go="Plan">Plan a meal here<i className="ph ph-calendar-plus cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/ShareSheet" data-go="ShareSheet">Share<i className="ph ph-export cr-ico" aria-hidden="true" /></a>
      <hr />
      <a role="menuitem" href="/scooch/PostWhy" data-go="PostWhy">Why you're seeing this<i className="ph ph-question cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/Main" data-go="Main">Show fewer like this<i className="ph ph-eye-slash cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/Main" data-go="Main">Mute Maya<i className="ph ph-speaker-slash cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" className="is-danger" href="/scooch/Report" data-go="Report">Report post<i className="ph ph-flag cr-ico" aria-hidden="true" /></a>
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  PostMenuOwn: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostMenuOwn" hidden />
    {PartCrNav3}
    {PartScScrollDaniRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Add a reply</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" style={{background: "transparent"} as CSSProperties} />
    <div style={{position: "absolute",top: "98px",right: "16px",zIndex: "31"} as CSSProperties}><div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",minWidth: "250px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/PostEditCaption" data-go="PostEditCaption">Edit caption<i className="ph ph-pencil-simple cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/PostAudience" data-go="PostAudience">Who can see it<i className="ph ph-users cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/PostOwn" data-go="PostOwn">Turn off replies<i className="ph ph-chat-circle-slash cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/PostOwn" data-go="PostOwn">Mute replies<i className="ph ph-bell-slash cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/PostOwn" data-go="PostOwn">Copy link<i className="ph ph-link cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" className="is-danger" href="/scooch/PostDeleteConfirm" data-go="PostDeleteConfirm">Delete post<i className="ph ph-trash cr-ico" aria-hidden="true" /></a>
      </div></div>
  </div>),

  PostMenuTagged: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostMenuTagged" hidden />
    <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
      </nav>
      {shared.PartTonightOutEating}
      <article className="post">
        {PartPostHeadMayaRanked2}
        <a className="post__media" href="/scooch/Post" data-go="Post" style={{aspectRatio: "4 / 3"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-tacombi.webp" alt="Tacombi dining room lit up at night" /></div>
          <div className="cr-scrim cr-scrim--top" />
          <div className="hero-over"><span className="cp-pills">
              <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
              <span className="cr-verdict cr-verdict--over cp-with">with you and Ren</span>
            </span></div>
        </a>
        {PartPostActionsOfOn2}
        <span className="cr-t-foot pc-mmm-line" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}>
          <span className="pc-mmm-faces" aria-hidden="true"><span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "18px",height: "18px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span></span>
          <span><b>Krittika</b>{" said mmm"}</span>
        </span>
        <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Maya</b>{" still the one. al pastor, always"}</span>
      </article>
      {PartQpFeedendYouRe}
    </div>
    <div className="cr-menu cr-glass" role="menu" style={{position: "absolute",top: "278px",right: "16px",zIndex: "31",boxShadow: "var(--shadow-float)",minWidth: "268px"} as CSSProperties}>
      <a role="menuitem" href="/scooch/PostTagRemoved" data-go="PostTagRemoved">Remove me from this post<i className="ph ph-user-minus cr-ico" aria-hidden="true" /></a>
      <hr />
      <a role="menuitem" href="/scooch/Place" data-go="Place">View place<i className="ph ph-map-pin cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/ShareSheet" data-go="ShareSheet">Share<i className="ph ph-export cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/PostWhy" data-go="PostWhy">Why you're seeing this<i className="ph ph-question cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" href="/scooch/Main" data-go="Main">Mute Maya<i className="ph ph-speaker-slash cr-ico" aria-hidden="true" /></a>
      <a role="menuitem" className="is-danger" href="/scooch/Report" data-go="Report">Report post<i className="ph ph-flag cr-ico" aria-hidden="true" /></a>
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
  </div>),

  PostOwn: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostOwn" hidden />
    {PartCrNav3}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "12px"} as CSSProperties}>
      <div className="post__head">
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" ranked "}<a className="qp-placelink" href="/scooch/Place" data-go="Place">Birria-Landia</a></span>
          <span className="cr-t-foot">Sat</span>
        </span>
      </div>
      <div className="post__media" style={{aspectRatio: "9 / 8"} as CSSProperties}>
        <div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
        <div className="cr-scrim cr-scrim--top" />
        <div className="hero-over"><span className="cp-pills">
            <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
            <span className="cr-verdict cr-verdict--over cp-with">with Krittika, Matthew, Maya and 1 guest</span>
          </span></div>
      </div>
      <span className="rk rk--feed rk--line" role="img" aria-label="Ranked 2 of 42 on Dani's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 42 on Dani's list</span></span>
      <span className="cr-t-sub ga-cap" style={{color: "var(--label)"} as CSSProperties}>get the mulitas</span>
      <div className="cr-row" style={{flexWrap: "wrap"} as CSSProperties}><span className="react"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Krittika, Maya and 3 others"}</span></div>
      <hr className="cr-hr" />
      {PartCrRowKrittikaThe}
      <div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" the consomé refill policy there is unreal"}</span>
          <span className="cr-t-cap cp-acts"><span>Sat</span><span>Reply</span></span>
        </span>
        <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" /></button>
      </div>
      <div className="cr-row qp-reply" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Matthew</b>{" next time i'm getting the mulitas too"}</span>
          <span className="cr-t-cap cp-acts"><span>Sun</span><span>Reply</span></span>
        </span>
        <button className="qp-reply__mmm" aria-label="Mmm, react"><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} /></button>
      </div>
      <p className="qp-end">That's every comment</p>
    </div>
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Add a reply</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
  </div>),

  PostPosted: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostPosted" hidden />
    <div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="false">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="true" aria-current="page">Following</a>
      </nav>
      <article className="post">
        <div className="post__head">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
          <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" ranked "}<b>Birria-Landia</b></span></span>
          <span className="cr-t-foot" style={{flex: "none"} as CSSProperties}>Just now</span>
          <a className="cr-icon-btn" href="/scooch/PostMenu" data-go="PostMenu" aria-label="Post options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
        </div>
        {PartPostMediaPost2}
        <div className="fl-dots" aria-label="Photo 1 of 3"><i className="is-on" /><i /><i /></div>
        {PartPostActionsOfOn3}
        <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Dani</b>{" get the mulitas"}</span>
      </article>
      {PartPostMayaRanked2}
      {shared.PartPostJonahRanked}
      {PartQpFeedendYouRe}
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "120px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px",height: "auto"} as CSSProperties}>
      <i className="ph-fill ph-check-circle cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Posted</span>
      <a href="/scooch/ShareStory" data-go="ShareStory" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Share to story</a>
    </div>
    <div className="sc__fade" />
    {PartScBottomFeedMealsListsYouSearch2}
  </div>),

  PostTagRemoved: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostTagRemoved" hidden />
    <div className="sc__scroll" style={{gap: "12px"} as CSSProperties}>
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="true" aria-current="page">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="false">Following</a>
      </nav>
      {shared.PartTonightOutEating}
      <article className="post">
        {PartPostHeadMayaRanked2}
        <a className="post__media" href="/scooch/Post" data-go="Post" style={{aspectRatio: "4 / 3"} as CSSProperties}>
          <div className="cr-photo "><img src="/scooch/r-tacombi.webp" alt="Tacombi dining room lit up at night" /></div>
          <div className="cr-scrim cr-scrim--top" />
          <div className="hero-over"><span className="cp-pills">
              <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
              <span className="cr-verdict cr-verdict--over cp-with">with Ren</span>
            </span></div>
        </a>
        {PartPostActionsOfOn2}
        <span className="cr-t-foot pc-mmm-line" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}>
          <span className="pc-mmm-faces" aria-hidden="true"><span className="cr-avatar cr-avatar--photo" aria-hidden="true" style={{width: "18px",height: "18px"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span></span>
          <span><b>Krittika</b>{" said mmm"}</span>
        </span>
        <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Maya</b>{" still the one. al pastor, always"}</span>
      </article>
      {PartQpFeedendYouRe}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote3}
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "170px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-user-minus cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">You're off Maya's post</span>
      <a href="#" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Undo</a>
    </div>
  </div>),

  PostWhy: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--PostWhy" hidden />
    {PartScScrollForYouFollowing2}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/PostMenu" data-go="PostMenu" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Why you're seeing this</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-t-headline cr-grow">Maya ranked Birria-Landia</span>
        </div>
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <div className="cr-row-item cr-row-item--icon"><span className="cr-row-item__icon "><i className="ph ph-users " aria-hidden="true" /></span><span className="cr-grow">You follow each other</span></div>
          <div className="cr-row-item cr-row-item--icon">
            <span className="cr-row-item__icon "><i className="ph ph-list-numbers " aria-hidden="true" /></span>
            <span className="cr-grow">You rank Mexican places highest</span>
          </div>
          <div className="cr-row-item cr-row-item--icon">
            <span className="cr-row-item__icon "><i className="ph ph-fork-knife " aria-hidden="true" /></span>
            <span className="cr-grow">Ren and Krittika said mmm</span>
          </div>
        </div>
        <div className="cr-row">
          <a className="cr-btn cr-grow" href="/scooch/Main" data-go="Main">Show fewer</a>
          <a className="cr-btn cr-grow" href="/scooch/Taste" data-go="Taste"><i className="ph ph-sliders-horizontal cr-ico--sm" aria-hidden="true" />Your taste</a>
        </div>
      </div></div>
  </div>),

  Profile: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--Profile" hidden />
    {PartScScrollDaniDani2}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote2}
  </div>),

  ProfilePalate: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--ProfilePalate" hidden />
    <div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
      {shared.PartScTopDani}
      <div className="cr-row" style={{gap: "16px",marginTop: "-6px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "84px",height: "84px"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-col cr-grow" style={{gap: "3px"} as CSSProperties}>
          <span className="sco-title f2-pname">Dani Reyes</span>
          <span className="cr-t-sub-em">42 ranked</span>
          <span className="f2-follow"><span>84 following</span><span>91 followers</span></span>
        </span>
      </div>
      <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-4px"} as CSSProperties}>birria evangelist. will travel for consomé</span>
      <div className="cr-row">
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/EditProfile" data-go="EditProfile">Edit profile</a>
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/TastePalate" data-go="TastePalate">Your taste</a>
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Recap" data-go="Recap">Your table</a>
      </div>
      <div className="tt-palate"><a className="tt-palate__in" href="/scooch/PalateSheet" data-go="PalateSheet" aria-label="Palate type The regular, consomé truther, fall 2026">
          <span className="cr-col cr-grow" style={{minWidth: "0",gap: "1px"} as CSSProperties}><span className="tt-palate__type">The regular</span><span className="tt-palate__sub cr-ellipsis">Consomé truther</span></span>
          <span className="tt-season">fall '26</span>
        </a></div>
      {shared.PartCrCardF2FriendProfile}
      <nav className="feed-tabs" aria-label="Profile">
        <a aria-current="page" href="/scooch/Profile" data-go="Profile">Posts</a>
        <a href="/scooch/Lists" data-go="Lists">Ranked</a>
        <a href="/scooch/Lists" data-go="Lists">Want to try</a>
      </nav>
      {PartMiniGridRkBirriaLandia}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote2}
  </div>),

  ProfileUnpinned: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--ProfileUnpinned" hidden />
    <div className="sc__scroll" style={{gap: "14px"} as CSSProperties}>
      {shared.PartScTopDani}
      <div className="cr-row" style={{gap: "16px",marginTop: "-6px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--lg cr-avatar--photo" aria-hidden="true" style={{width: "84px",height: "84px"} as CSSProperties}><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-col cr-grow" style={{gap: "3px"} as CSSProperties}>
          <span className="sco-title f2-pname">Dani Reyes</span>
          <span className="cr-t-sub-em">42 ranked</span>
          <span className="f2-follow"><span>84 following</span><span>91 followers</span></span>
        </span>
      </div>
      <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-4px"} as CSSProperties}>birria evangelist. will travel for consomé</span>
      <div className="cr-row">
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/EditProfile" data-go="EditProfile">Edit profile</a>
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Taste" data-go="Taste">Your taste</a>
        <a className="cr-btn cr-btn--sm cr-grow" href="/scooch/Recap" data-go="Recap">Your table</a>
      </div>
      {shared.PartCrCardF2FriendProfile}
      <nav className="feed-tabs" aria-label="Profile">
        <a aria-current="page" href="/scooch/Profile" data-go="Profile">Posts</a>
        <a href="/scooch/Lists" data-go="Lists">Ranked</a>
        <a href="/scooch/Lists" data-go="Lists">Want to try</a>
      </nav>
      {PartMiniGridRkBirriaLandia}
    </div>
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote2}
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "170px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-push-pin-slash cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Unpinned from your profile</span>
      <a href="#" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Undo</a>
    </div>
  </div>),

  Profile__dark: (<div className="sc" data-theme="dark">
    <i className="pcz pcz--social pcz-b--Profile__dark" hidden />
    {PartScScrollDaniDani2}
    <div className="sc__fade" />
    {shared.PartScBottomFridayBirriaVote2}
  </div>),

  ReactionsList: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReactionsList" hidden />
    {shared.PartCrNav2}
    {PartScScrollMayaRanked2}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Post" data-go="Post" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Said mmm</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <div className="s2-scroll" style={{gap: "12px",paddingBottom: "0"} as CSSProperties}>
          <div className="s2-sec">
            <div className="s2-h">At your tables</div>
            <div className="s2-list">
              <div className="s2-g s2-p">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-krit.webp" alt="" /></span>
                <span className="s2-g__c">
                  <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Krittika</span>
                  <span className="s2-mut" style={{margin: "0"} as CSSProperties}><span>7 meals with you</span></span>
                </span>
                <button className="cr-btn cr-press s2-follow">Following</button>
              </div>
              <div className="s2-g s2-p">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-jonah.webp" alt="" /></span>
                <span className="s2-g__c">
                  <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Jonah</span>
                  <span className="s2-mut" style={{margin: "0"} as CSSProperties}><span>hosted Ramen night</span></span>
                </span>
                <button className="cr-btn cr-press s2-follow">Following</button>
              </div>
              <div className="s2-g s2-p">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-ren.webp" alt="" /></span>
                <span className="s2-g__c">
                  <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Ren</span>
                  <span className="s2-mut" style={{margin: "0"} as CSSProperties}><span>Ramen night with you</span></span>
                </span>
                <button className="cr-btn cr-press s2-follow">Following</button>
              </div>
              <div className="s2-g s2-p">
                <span className="cr-avatar s2-face  cr-avatar--photo" aria-hidden="true" style={{width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties}><img src="/scooch/a-sihan.webp" alt="" /></span>
                <span className="s2-g__c">
                  <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Sihan</span>
                  <span className="s2-mut" style={{margin: "0"} as CSSProperties}><span>Ramen night with you</span></span>
                </span>
                <button className="cr-btn cr-press s2-follow">Following</button>
              </div>
            </div>
          </div>
          <div className="s2-sec">
            <div className="s2-h">Others</div>
            <div className="s2-list">
              <div className="s2-g s2-p">
                <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">AN</span>
                <span className="s2-g__c"><span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Ana</span>{shared.PartS2MutEatsWith}</span>
                <button className="cr-btn cr-press s2-follow">Follow</button>
              </div>
              <div className="s2-g s2-p">
                <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">LU</span>
                {PartS2GCLuiseatsWith}
                <button className="cr-btn cr-press s2-follow">Follow</button>
              </div>
              <div className="s2-g s2-p">
                <span className="cr-avatar s2-face " style={{background: "var(--fill-2)",color: "var(--label)",width: "40px",height: "40px",fontSize: "14px",flex: "none"} as CSSProperties} aria-hidden="true">TH</span>
                <span className="s2-g__c">
                  <span className="s2-g__n" style={{fontSize: "16px"} as CSSProperties}>Theo</span>
                  <span className="s2-mut" style={{margin: "0"} as CSSProperties}><span>Follows you</span></span>
                </span>
                <button className="cr-btn cr-press s2-follow">Follow back</button>
              </div>
            </div>
          </div>
        </div>
      </div></div>
  </div>),

  Recap: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--Recap" hidden />
    <div style={{position: "absolute",inset: "0",background: "var(--ember)"} as CSSProperties} />
    <div style={{position: "absolute",top: "54px",left: "12px",right: "12px",zIndex: "6",display: "flex",gap: "3px"} as CSSProperties} aria-label="Card 12 of 12">
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
      <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "rgba(255,255,255,.35)"} as CSSProperties} />
    </div>
    <span className="cr-nav__group cr-glass cr-glass--clear" style={{position: "absolute",top: "64px",right: "12px",zIndex: "7",color: "#fff"} as CSSProperties}>
      <button className="cr-icon-btn" aria-label="Pause" style={{color: "#fff"} as CSSProperties}><i className="ph-fill ph-pause cr-ico" aria-hidden="true" /></button>
      <a className="cr-icon-btn" href="/scooch/Profile" data-go="Profile" aria-label="Close" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
    </span>
    <div style={{position: "absolute",top: "112px",left: "24px",right: "24px",zIndex: "6",color: "var(--crema)"} as CSSProperties}>
      <span className="cr-wordmark" style={{fontSize: "15px",textShadow: "none",textTransform: "none",letterSpacing: ".02em"} as CSSProperties}>your table<span style={{opacity: ".7",marginLeft: "8px"} as CSSProperties}>fall '26</span></span>
      <div className="cr-wordmark" style={{fontSize: "40px",lineHeight: "1.05",textShadow: "none",marginTop: "10px",textTransform: "none",letterSpacing: "0"} as CSSProperties}>23 places<br />this semester,<br />1 taco spot<br />you can't quit.</div>
    </div>
    <div style={{position: "absolute",left: "24px",right: "24px",top: "346px",display: "grid",gridTemplateColumns: "repeat(3,minmax(0,1fr))",gap: "8px",zIndex: "6"} as CSSProperties}>
      <div className="cr-photo " style={{aspectRatio: "4/5"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      <div className="cr-photo " style={{aspectRatio: "4/5"} as CSSProperties}><img src="/scooch/ramen-lift.webp" alt="Ramen noodles lifted from a bowl" /></div>
      <div className="cr-photo " style={{aspectRatio: "4/5"} as CSSProperties}><img src="/scooch/r-vanessas.webp" alt="Cooks at the Vanessa's Dumpling House stoves" /></div>
    </div>
    <div style={{position: "absolute",left: "24px",right: "24px",top: "518px",zIndex: "6",display: "flex",flexDirection: "column",gap: "14px",color: "var(--crema)"} as CSSProperties}>
      <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
        <span className="cr-pile">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--md" style={{background: "rgba(255,248,235,.16)",color: "var(--crema)",boxShadow: "0 0 0 2px var(--ember)"} as CSSProperties}>+3</span>
        </span>
        <span className="cr-col">
          <b style={{fontSize: "15px"} as CSSProperties}>your table: maya + 3 friends</b>
          <span style={{fontSize: "13px",opacity: ".8"} as CSSProperties}>9 meals with maya. you hosted 4 of them</span>
        </span>
      </div>
      <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
        <div className="cr-photo " style={{width: "40px",height: "40px",aspectRatio: "1",borderRadius: "50%"} as CSSProperties}><img src="/scooch/r-tacombi.webp" alt="Tacombi dining room lit up at night" /></div>
        <span className="cr-col">
          <b style={{fontSize: "15px"} as CSSProperties}>#1 all semester: tacombi</b>
          <span style={{fontSize: "13px",opacity: ".8"} as CSSProperties}>never knocked off the top</span>
        </span>
      </div>
    </div>
    <a href="/scooch/RecapPin" data-go="RecapPin" aria-label="Next card" style={{position: "absolute",right: "0",top: "120px",bottom: "110px",width: "38%",zIndex: "7"} as CSSProperties} />
    <div style={{position: "absolute",left: "24px",right: "24px",bottom: "40px",zIndex: "6",display: "flex",gap: "10px"} as CSSProperties}>
      <a className="cr-btn cr-glass cr-glass--clear cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet" style={{color: "#fff"} as CSSProperties}><i className="ph ph-instagram-logo cr-ico--sm" aria-hidden="true" />Share to story</a>
      <button className="cr-btn cr-glass cr-glass--clear" style={{color: "#fff"} as CSSProperties} aria-label="Save image"><i className="ph ph-download-simple cr-ico" aria-hidden="true" /></button>
    </div>
  </div>),

  RecapPin: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--RecapPin" hidden />
    <div style={{position: "absolute",inset: "0",background: "var(--ember)"} as CSSProperties} />
    {PartDivCardOf}
    <span className="cr-nav__group cr-glass cr-glass--clear" style={{position: "absolute",top: "64px",right: "12px",zIndex: "7",color: "#fff"} as CSSProperties}>
      <button className="cr-icon-btn" aria-label="Pause" style={{color: "#fff"} as CSSProperties}><i className="ph-fill ph-pause cr-ico" aria-hidden="true" /></button>
      <a className="cr-icon-btn" href="/scooch/Profile" data-go="Profile" aria-label="Close" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
    </span>
    <div style={{position: "absolute",top: "112px",left: "24px",right: "24px",zIndex: "6",color: "var(--crema)"} as CSSProperties}>
      <span className="cr-wordmark" style={{fontSize: "15px",textShadow: "none",textTransform: "none",letterSpacing: ".02em"} as CSSProperties}>your table<span style={{opacity: ".7",marginLeft: "8px"} as CSSProperties}>fall '26</span></span>
      <div style={{fontSize: "24px",lineHeight: "1.15",fontWeight: "700",marginTop: "8px"} as CSSProperties}>your palate type</div>
    </div>
    {PartANextCard}
    <div style={{position: "absolute",left: "24px",right: "24px",bottom: "40px",zIndex: "6",display: "flex",gap: "10px"} as CSSProperties}>
      <a className="cr-btn cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet" style={{background: "rgba(255,255,255,.16)",color: "#fff",WebkitBackdropFilter: "blur(20px)",backdropFilter: "blur(20px)"} as CSSProperties}><i className="ph ph-export cr-ico--sm" aria-hidden="true" />Share</a>
      <a className="cr-btn cr-grow" href="/scooch/RecapPinned" data-go="RecapPinned" style={{background: "var(--fill-2)",color: "#fff"} as CSSProperties}><i className="ph ph-push-pin cr-ico--sm" aria-hidden="true" />Pin to profile</a>
    </div>
  </div>),

  RecapPinned: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--RecapPinned" hidden />
    <div style={{position: "absolute",inset: "0",background: "var(--ember)"} as CSSProperties} />
    {PartDivCardOf}
    <span className="cr-nav__group cr-glass cr-glass--clear" style={{position: "absolute",top: "64px",right: "12px",zIndex: "7",color: "#fff"} as CSSProperties}>
      <button className="cr-icon-btn" aria-label="Pause" style={{color: "#fff"} as CSSProperties}><i className="ph-fill ph-pause cr-ico" aria-hidden="true" /></button>
      <a className="cr-icon-btn" href="/scooch/Profile" data-go="Profile" aria-label="Close" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
    </span>
    <div style={{position: "absolute",top: "112px",left: "24px",right: "24px",zIndex: "6",color: "var(--crema)"} as CSSProperties}>
      <span className="cr-wordmark" style={{fontSize: "15px",textShadow: "none",textTransform: "none",letterSpacing: ".02em"} as CSSProperties}>your table<span style={{opacity: ".7",marginLeft: "8px"} as CSSProperties}>fall '26</span></span>
      <div style={{fontSize: "24px",lineHeight: "1.15",fontWeight: "700",marginTop: "8px"} as CSSProperties}>your palate type</div>
    </div>
    {PartANextCard}
    <div style={{position: "absolute",left: "24px",right: "24px",bottom: "40px",zIndex: "6",display: "flex",gap: "10px"} as CSSProperties}>
      <a className="cr-btn cr-grow" href="/scooch/ShareSheet" data-go="ShareSheet" style={{background: "rgba(255,255,255,.16)",color: "#fff",WebkitBackdropFilter: "blur(20px)",backdropFilter: "blur(20px)"} as CSSProperties}><i className="ph ph-export cr-ico--sm" aria-hidden="true" />Share</a>
      <a className="cr-btn cr-grow" href="/scooch/ProfilePalate" data-go="ProfilePalate" style={{background: "var(--fill-2)",color: "#fff"} as CSSProperties}><i className="ph-fill ph-push-pin cr-ico--sm" aria-hidden="true" />Pinned</a>
    </div>
    <div className="cr-toast cr-glass" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "120px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}>
      <i className="ph-fill ph-push-pin cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em">Pinned to your profile</span>
      <a href="#" style={{color: "var(--label)",fontWeight: "600",textDecoration: "underline",marginLeft: "auto"} as CSSProperties}>Undo</a>
    </div>
  </div>),

  RecapPost: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--RecapPost" hidden />
    {PartCrNav4}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "12px"} as CSSProperties}>
      {PartPostHeadFridayBirriaBirria}
      <a className="fl-collage" href="/scooch/MealAlbum" data-go="MealAlbum">
        <span><div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div></span>
        <span><div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div></span>
        <span><div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div></span>
        <span><div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div></span>
      </a>
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" one truck, five of us, too much consomé"}</span>
      <div className="cr-row" style={{flexWrap: "wrap"} as CSSProperties}>
        <span className="react"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Ren, Sihan and 4 others said mmm"}</span>
        <a className="cr-btn cr-btn--sm" href="/scooch/RunItBack" data-go="RunItBack"><i className="ph ph-arrow-counter-clockwise cr-ico--sm" aria-hidden="true" />Run it back</a>
      </div>
      <hr className="cr-hr" />
      {PartCrRowRenOk2}
      {PartCrRowMayaThe}
      {PartCrRowQpKrittikaSame}
      {PartCrRowQpSihanSave}
      <p className="qp-end">That's every comment</p>
    </div>
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
  </div>),

  RecapPostFriend: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--RecapPostFriend" hidden />
    {PartCrNav4}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "12px"} as CSSProperties}>
      {PartPostHeadFridayBirriaBirria}
      <a className="fl-collage" href="/scooch/Place" data-go="Place">
        <span><div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div></span>
        <span><div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div></span>
        <span><div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div></span>
        <span><div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div></span>
      </a>
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" one truck, five of us, too much consomé"}</span>
      <div className="qp-acts">
        <button className="cr-btn cr-btn--sm"><i className="ph ph-bookmark-simple cr-ico--sm" aria-hidden="true" />Want to try</button>
        <a className="cr-btn cr-btn--sm" href="/scooch/Plan" data-go="Plan"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Plan it</a>
      </div>
      <span className="react qp-react"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Ren, Sihan and 4 others said mmm"}</span>
      <hr className="cr-hr" />
      {PartCrRowRenOk2}
      {PartCrRowMayaThe}
      {PartCrRowQpKrittikaSame}
      {PartCrRowQpSihanSave}
      <p className="qp-end">That's every comment</p>
    </div>
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-sihan.webp" alt="" /></span>
        <span className="cr-grow">Reply to Dani</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
  </div>),

  RecapPosted: (<div className="sc" data-theme="light">
    <i className="pcz pcz--social pcz-b--RecapPosted" hidden />
    <div className="sc__scroll" style={{gap: "16px"} as CSSProperties}>
      {shared.PartScTop2}
      <nav className="feed-tabs" role="tablist" aria-label="Feed" style={{marginTop: "-6px"} as CSSProperties}>
        <a href="/scooch/Main" data-go="Main" role="tab" aria-selected="false">For you</a>
        <a href="/scooch/FeedFollowing" data-go="FeedFollowing" role="tab" aria-selected="true" aria-current="page">Following</a>
      </nav>
      <article className="post">
        <div className="post__head">
          <span className="cr-pile">
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-matt.webp" alt="" /></span>
            <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          </span>
          <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
            <span className="cr-t-sub cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}><b>Friday birria</b>{" at Birria-Landia"}</span>
            <span className="cr-t-foot">Just now</span>
          </span>
          <a className="cr-icon-btn" href="/scooch/PostMenu" data-go="PostMenu" aria-label="Post options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
        </div>
        <a className="fl-collage" href="/scooch/RecapPost" data-go="RecapPost">
          <span><div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé" /></div></span>
          <span><div className="cr-photo "><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div></span>
          <span><div className="cr-photo "><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div></span>
          <span><div className="cr-photo "><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div></span>
        </a>
        <div className="cr-row">
          <span className="react"><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" />{" 0"}</span>
          <span className="react"><i className="ph ph-chat-circle cr-ico--sm" aria-hidden="true" />{" 0"}</span>
          <span className="cr-t-foot cr-grow" style={{textAlign: "right"} as CSSProperties}>Dani hosted</span>
        </div>
      </article>
      <article className="post">
        <div className="post__head">
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
          <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}><span className="cr-t-sub cr-ellipsis" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" ranked "}<b>Birria-Landia</b></span></span>
          <span className="cr-t-foot" style={{flex: "none"} as CSSProperties}>2 h</span>
          <a className="cr-icon-btn" href="/scooch/PostMenu" data-go="PostMenu" aria-label="Post options"><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
        </div>
        {PartPostMediaPost2}
        {PartPostActionsOfOn3}
        <span className="cr-t-sub" style={{color: "var(--label)",marginTop: "-6px"} as CSSProperties}><b>Dani</b>{" get the mulitas"}</span>
      </article>
      {PartQpFeedendYouRe}
    </div>
    <div className="sc__fade" />
    {PartScBottomFeedMealsListsYouSearch2}
  </div>),

  ReplyLongPress: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReplyLongPress" hidden />
    {shared.PartCrNav2}
    {PartScScrollMayaRanked2}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim ctx-dim" />
    <div className="ctx" role="dialog" aria-label="Ren's reply" style={{top: "424px"} as CSSProperties}>
      <div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",width: "250px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/ReplyingTo" data-go="ReplyingTo">Reply<i className="ph ph-arrow-bend-up-left cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/Post" data-go="Post">Copy<i className="ph ph-copy cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" className="is-danger" href="/scooch/ReportReply" data-go="ReportReply">Report<i className="ph ph-flag cr-ico" aria-hidden="true" /></a>
      </div>
      <div className="cr-card ga-lift"><div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
          <span className="cr-col cr-grow">
            <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Ren</b>{" ok this consomé pic is unfair"}</span>
            <span className="cr-t-cap">1 h</span>
          </span>
        </div></div>
    </div>
  </div>),

  ReplyLongPressMaya: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReplyLongPressMaya" hidden />
    {shared.PartCrNav2}
    {PartScScrollMayaRanked2}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim ctx-dim" />
    <div className="ctx" role="dialog" aria-label="Maya's reply" style={{top: "470px"} as CSSProperties}>
      <div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",width: "250px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/ReplyingTo" data-go="ReplyingTo">Reply<i className="ph ph-arrow-bend-up-left cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/Post" data-go="Post">Copy<i className="ph ph-copy cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" className="is-danger" href="/scooch/ReportReplyMaya" data-go="ReportReplyMaya">Report<i className="ph ph-flag cr-ico" aria-hidden="true" /></a>
      </div>
      <div className="cr-card ga-lift"><div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
          <span className="cr-col cr-grow">
            <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" yes. next week?"}</span>
            <span className="cr-t-cap">48 min</span>
          </span>
        </div></div>
    </div>
  </div>),

  ReplyLongPressOwn: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReplyLongPressOwn" hidden />
    {shared.PartCrNav2}
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "12px"} as CSSProperties}>
      <div className="post__head">
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" ranked "}<a className="qp-placelink" href="/scooch/Place" data-go="Place">Birria-Landia</a></span>
          <span className="cr-t-foot">2 h</span>
        </span>
      </div>
      <div className="post__media" style={{aspectRatio: "9 / 8"} as CSSProperties}>
        <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé, from Birria-Landia" /></div>
        <div className="cr-scrim cr-scrim--top" />
        <div className="hero-over"><span className="cp-pills">
            <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
            <span className="cr-verdict cr-verdict--over cp-with">with Jonah and Sihan</span>
          </span></div>
      </div>
      <span className="rk rk--feed rk--line" role="img" aria-label="Ranked 2 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 38 on Maya's list</span></span>
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>the consomé alone. get the mulitas and a large consomé</span>
      <div className="qp-acts">
        <button className="cr-btn cr-btn--sm"><i className="ph ph-bookmark-simple cr-ico--sm" aria-hidden="true" />Want to try</button>
        <a className="cr-btn cr-btn--sm" href="/scooch/Plan" data-go="Plan"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Plan it</a>
      </div>
      <a className="react qp-react" href="/scooch/ReactionsList" data-go="ReactionsList"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Ren, Krittika and 6 others said mmm"}</a>
      <hr className="cr-hr" />
      {shared.PartCrRowRenOk}
      {PartCrRowGaDaniIt}
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" yes. next week?"}</span>
          <span className="cr-t-cap cp-acts"><span>48 min</span><span>Reply</span></span>
        </span>
        <i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />
      </div>
    </div>
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim ctx-dim" />
    <div className="ctx" role="dialog" aria-label="Your reply" style={{top: "504px"} as CSSProperties}>
      <div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",width: "250px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/ReplyThreaded" data-go="ReplyThreaded">Copy<i className="ph ph-copy cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" className="is-danger" href="/scooch/Post" data-go="Post">Delete<i className="ph ph-trash cr-ico" aria-hidden="true" /></a>
      </div>
      <div className="cr-card ga-lift"><div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
          <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
          <span className="cr-col cr-grow">
            <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" it's worse in person"}</span>
            <span className="cr-t-cap">Now</span>
          </span>
        </div></div>
    </div>
  </div>),

  ReplyThreaded: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReplyThreaded" hidden />
    {shared.PartCrNav2}
    <div className="mxc-topedge f2-topedge" />
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "12px",top: "-150px",paddingBottom: "200px"} as CSSProperties}>
      <div className="post__head">
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" ranked "}<a className="qp-placelink" href="/scooch/Place" data-go="Place">Birria-Landia</a></span>
          <span className="cr-t-foot">2 h</span>
        </span>
      </div>
      <div className="post__media" style={{aspectRatio: "9 / 8"} as CSSProperties}>
        <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé, from Birria-Landia" /></div>
        <div className="cr-scrim cr-scrim--top" />
        <div className="hero-over"><span className="cp-pills">
            <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
            <span className="cr-verdict cr-verdict--over cp-with">with Jonah and Sihan</span>
          </span></div>
      </div>
      <span className="rk rk--feed rk--line" role="img" aria-label="Ranked 2 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 38 on Maya's list</span></span>
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>the consomé alone. get the mulitas and a large consomé</span>
      <div className="qp-acts">
        <button className="cr-btn cr-btn--sm"><i className="ph ph-bookmark-simple cr-ico--sm" aria-hidden="true" />Want to try</button>
        <a className="cr-btn cr-btn--sm" href="/scooch/Plan" data-go="Plan"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Plan it</a>
      </div>
      <a className="react qp-react" href="/scooch/ReactionsList" data-go="ReactionsList"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Ren, Krittika and 6 others said mmm"}</a>
      <hr className="cr-hr" />
      {shared.PartCrRowRenOk}
      <a href="/scooch/ReplyLongPressOwn" data-go="ReplyLongPressOwn" style={{display: "block",color: "inherit"} as CSSProperties}>{PartCrRowGaDaniIt}</a>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" yes. next week?"}</span>
          <span className="cr-t-cap cp-acts"><span>48 min</span><span>Reply</span></span>
        </span>
        <i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />
      </div>
      {PartCrRowQpKrittikaThe}
      {PartCrRowQpSihanAdding}
      {PartCrRowQpJonahGo}
    </div>
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
  </div>),

  ReplyingTo: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReplyingTo" hidden />
    {shared.PartCrNav2}
    <div className="mxc-topedge f2-topedge" />
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "12px",top: "-150px",paddingBottom: "200px"} as CSSProperties}>
      <div className="post__head">
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" ranked "}<a className="qp-placelink" href="/scooch/Place" data-go="Place">Birria-Landia</a></span>
          <span className="cr-t-foot">2 h</span>
        </span>
      </div>
      <div className="post__media" style={{aspectRatio: "9 / 8"} as CSSProperties}>
        <div className="cr-photo "><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consomé, from Birria-Landia" /></div>
        <div className="cr-scrim cr-scrim--top" />
        <div className="hero-over"><span className="cp-pills">
            <span className="cr-verdict cr-verdict--back cr-verdict--over">Would go back</span>
            <span className="cr-verdict cr-verdict--over cp-with">with Jonah and Sihan</span>
          </span></div>
      </div>
      <span className="rk rk--feed rk--line" role="img" aria-label="Ranked 2 of 38 on Maya's list"><span className="rk__n" aria-hidden="true">2</span><span className="rk__of">of 38 on Maya's list</span></span>
      <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}>the consomé alone. get the mulitas and a large consomé</span>
      <div className="qp-acts">
        <button className="cr-btn cr-btn--sm"><i className="ph ph-bookmark-simple cr-ico--sm" aria-hidden="true" />Want to try</button>
        <a className="cr-btn cr-btn--sm" href="/scooch/Plan" data-go="Plan"><i className="ph ph-calendar-plus cr-ico--sm" aria-hidden="true" />Plan it</a>
      </div>
      <a className="react qp-react" href="/scooch/ReactionsList" data-go="ReactionsList"><i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />{" Ren, Krittika and 6 others said mmm"}</a>
      <hr className="cr-hr" />
      <div className="cr-row ga-target" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Ren</b>{" ok this consomé pic is unfair"}</span>
          <span className="cr-t-cap cp-acts"><span>1 h</span><a href="/scooch/ReplyingTo" data-go="ReplyingTo">Reply</a></span>
        </span>
        <i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" style={{color: "var(--label-3)"} as CSSProperties} />
      </div>
      <div className="cr-row" style={{alignItems: "flex-start",gap: "10px"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow">
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Maya</b>{" yes. next week?"}</span>
          <span className="cr-t-cap cp-acts"><span>48 min</span><span>Reply</span></span>
        </span>
        <i className="ph-fill ph-fork-knife cr-ico--sm" aria-hidden="true" />
      </div>
    </div>
    <div className="sc__bottom" style={{gap: "8px"} as CSSProperties}>
      <div className="ga-replying">
        <span className="cr-grow">{"Replying to "}<b>Ren</b></span>
        <a href="/scooch/Post" data-go="Post" aria-label="Cancel reply to Ren"><i className="ph-bold ph-x cr-ico--sm" aria-hidden="true" /></a>
      </div>
      <div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow" style={{color: "var(--label)"} as CSSProperties}>it's worse in person<i className="ga-caret" /></span>
        <a className="cr-composer__send" href="/scooch/ReplyThreaded" data-go="ReplyThreaded" aria-label="Send reply" style={{background: "var(--label)",color: "var(--bg)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></a>
      </div>
    </div>
  </div>),

  ReportMeal: (<div className="sc f5-report" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReportMeal" hidden />
    <div style={{position: "absolute",inset: "0",background: "#000"} as CSSProperties} />
    <div className="cr-photo " style={{position: "absolute",left: "0",right: "0",top: "150px",height: "520px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
    {PartDivKrittikaPM}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/MealDone" data-go="MealDone" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Report</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <span className="cr-t-headline" style={{textAlign: "center"} as CSSProperties}>What's wrong with this photo?</span>
        <span className="cr-t-foot qp-told">Krittika won't know it was you.</span>
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <a className="cr-row-item" href="/scooch/ReportSentPhoto" data-go="ReportSentPhoto"><span className="cr-grow">I'm in this photo</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPhoto" data-go="ReportSentPhoto"><span className="cr-grow">Nudity or sexual content</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPhoto" data-go="ReportSentPhoto"><span className="cr-grow">Violence or gore</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPhoto" data-go="ReportSentPhoto"><span className="cr-grow">Harassment or bullying</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPhoto" data-go="ReportSentPhoto"><span className="cr-grow">Spam or a scam</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
      </div></div>
  </div>),

  ReportProfile: (<div className="sc sc--plain f5-report" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReportProfile" hidden />
    {shared.PartCrNavMaya}
    {shared.PartScScrollMayaAlvarez}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/FriendMenu" data-go="FriendMenu" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Report</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <span className="cr-t-headline" style={{textAlign: "center"} as CSSProperties}>Why are you reporting Maya?</span>
        <span className="cr-t-foot qp-told">Maya won't know it was you.</span>
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <a className="cr-row-item" href="/scooch/ReportSent" data-go="ReportSent"><span className="cr-grow">Pretending to be someone</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSent" data-go="ReportSent"><span className="cr-grow">Harassment or bullying</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSent" data-go="ReportSent"><span className="cr-grow">May be under 18</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSent" data-go="ReportSent"><span className="cr-grow">Spam or a scam</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSent" data-go="ReportSent"><span className="cr-grow">Something else</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
        <div className="cr-row">
          <a className="cr-btn cr-grow" href="/scooch/ReportSent" data-go="ReportSent"><i className="ph ph-speaker-slash cr-ico--sm" aria-hidden="true" />Mute Maya</a>
          <a className="cr-btn cr-grow" href="/scooch/BlockConfirm" data-go="BlockConfirm" style={{background: "var(--fill-2)",color: "var(--label)"} as CSSProperties}><i className="ph ph-prohibit cr-ico--sm" aria-hidden="true" />Block Maya</a>
        </div>
      </div></div>
  </div>),

  ReportReply: (<div className="sc sc--plain f5-report" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReportReply" hidden />
    {shared.PartCrNav2}
    {shared.PartScScrollMayaRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Post" data-go="Post" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Report</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <span className="cr-t-headline" style={{textAlign: "center"} as CSSProperties}>Why are you reporting Ren's reply?</span>
        <span className="cr-t-foot qp-told">Ren won't know it was you.</span>
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <a className="cr-row-item" href="/scooch/ReportSentReply" data-go="ReportSentReply"><span className="cr-grow">Harassment or bullying</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentReply" data-go="ReportSentReply"><span className="cr-grow">Spam or a scam</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentReply" data-go="ReportSentReply"><span className="cr-grow">Shares someone's private info</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentReply" data-go="ReportSentReply"><span className="cr-grow">Something else</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
        <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
          <span className="cr-t-sub cr-grow" style={{color: "var(--label)"} as CSSProperties}>Also hide Ren's replies on my posts</span>
          <button className="cr-switch" role="switch" aria-checked="false" aria-label="Hide replies from Ren" />
        </div>
      </div></div>
  </div>),

  ReportReplyMaya: (<div className="sc sc--plain f5-report" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReportReplyMaya" hidden />
    {shared.PartCrNav2}
    {shared.PartScScrollMayaRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-sheet__head">
          <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Post" data-go="Post" aria-label="Close"><i className="ph-bold ph-x " aria-hidden="true" /></a>
          <span className="cr-t-headline cr-ellipsis" style={{flex: "1",textAlign: "center"} as CSSProperties}>Report</span>
          <span style={{width: "44px"} as CSSProperties} />
        </div>
        <span className="cr-t-headline" style={{textAlign: "center"} as CSSProperties}>Why are you reporting Maya's reply?</span>
        <span className="cr-t-foot qp-told">Maya won't know it was you.</span>
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Harassment or bullying</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Spam or a scam</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Shares someone's private info</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
          <a className="cr-row-item" href="/scooch/ReportSentPost" data-go="ReportSentPost"><span className="cr-grow">Something else</span><i className="ph-bold ph-caret-right cr-row-item__chev" aria-hidden="true" /></a>
        </div>
        <div className="cr-row" style={{gap: "12px"} as CSSProperties}>
          <span className="cr-t-sub cr-grow" style={{color: "var(--label)"} as CSSProperties}>Also hide Maya's replies on my posts</span>
          <button className="cr-switch" role="switch" aria-checked="false" aria-label="Hide replies from Maya" />
        </div>
      </div></div>
  </div>),

  ReportSent: (<div className="sc sc--plain f5-report" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReportSent" hidden />
    {shared.PartCrNavMaya}
    {shared.PartScScrollMayaAlvarez}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        {PartCrColReportSent}
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <div className="cr-row-item"><span className="cr-grow">Mute Maya</span><button className="cr-switch" role="switch" aria-checked="false" aria-label="Mute Maya" /></div>
          <a className="cr-row-item cr-row-item--danger" href="/scooch/BlockConfirm" data-go="BlockConfirm"><span className="cr-grow">Block Maya</span></a>
        </div>
        <a className="cr-btn cr-press cr-btn--lg" href="/scooch/FriendProfile" data-go="FriendProfile" style={{background: "var(--fill-2)"} as CSSProperties}>Done</a>
      </div></div>
  </div>),

  ReportSentPhoto: (<div className="sc sc--plain f5-report" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReportSentPhoto" hidden />
    <div style={{position: "absolute",inset: "0",background: "#000"} as CSSProperties} />
    <div className="cr-photo " style={{position: "absolute",left: "0",right: "0",top: "150px",height: "520px",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/tacos-dark.webp" alt="Crispy tacos with onion and cilantro" /></div>
    {PartDivKrittikaPM}
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        {shared.PartCrColReportSent2}
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <div className="cr-row-item"><span className="cr-grow">Mute Krittika</span><button className="cr-switch" role="switch" aria-checked="false" aria-label="Mute Krittika" /></div>
          <a className="cr-row-item cr-row-item--danger" href="/scooch/BlockConfirmKrit" data-go="BlockConfirmKrit"><span className="cr-grow">Block Krittika</span></a>
        </div>
        <a className="cr-btn cr-press cr-btn--lg" href="/scooch/MealDone" data-go="MealDone" style={{background: "var(--fill-2)"} as CSSProperties}>Done</a>
      </div></div>
  </div>),

  ReportSentPost: (<div className="sc sc--plain f5-report" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReportSentPost" hidden />
    {shared.PartCrNav2}
    {shared.PartScScrollMayaRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        {PartCrColReportSent}
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <div className="cr-row-item"><span className="cr-grow">Mute Maya</span><button className="cr-switch" role="switch" aria-checked="false" aria-label="Mute Maya" /></div>
          <a className="cr-row-item cr-row-item--danger" href="/scooch/BlockConfirmPost" data-go="BlockConfirmPost"><span className="cr-grow">Block Maya</span></a>
        </div>
        <a className="cr-btn cr-press cr-btn--lg" href="/scooch/Post" data-go="Post" style={{background: "var(--fill-2)"} as CSSProperties}>Done</a>
      </div></div>
  </div>),

  ReportSentReply: (<div className="sc sc--plain f5-report" data-theme="light">
    <i className="pcz pcz--social pcz-b--ReportSentReply" hidden />
    {shared.PartCrNav2}
    {shared.PartScScrollMayaRanked}
    <div className="sc__bottom"><div className="cr-composer__field cr-glass" style={{background: "var(--glass-bg)"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-grow">Reply to Maya</span>
        <span className="cr-composer__send" aria-hidden="true" style={{background: "var(--fill)",color: "var(--label-3)"} as CSSProperties}><i className="ph-bold ph-arrow-up cr-ico--sm" aria-hidden="true" /></span>
      </div></div>
    <div className="sc__dim" />
    <div className="sc__sheet"><div className="cr-sheet">
        <span className="cr-sheet__grabber" />
        <div className="cr-col" style={{alignItems: "center",gap: "10px",textAlign: "center",padding: "8px 8px 4px"} as CSSProperties}>
          <span style={{width: "56px",height: "56px",borderRadius: "50%",background: "var(--fill-2)",display: "grid",placeItems: "center"} as CSSProperties}><i className="ph-bold ph-check cr-ico" aria-hidden="true" style={{fontSize: "26px",color: "var(--label)"} as CSSProperties} /></span>
          <span className="cr-t-title3">Report sent</span>
          <span className="cr-t-foot" style={{maxWidth: "290px"} as CSSProperties}>You'll hear back in Activity.<br />Ren won't know it was you.</span>
        </div>
        <div className="cr-list" style={{background: "var(--surface-2)"} as CSSProperties}>
          <div className="cr-row-item"><span className="cr-grow">Mute Ren</span><button className="cr-switch" role="switch" aria-checked="false" aria-label="Mute Ren" /></div>
          <a className="cr-row-item cr-row-item--danger" href="/scooch/BlockConfirmRen" data-go="BlockConfirmRen"><span className="cr-grow">Block Ren</span></a>
        </div>
        <a className="cr-btn cr-press cr-btn--lg" href="/scooch/Post" data-go="Post" style={{background: "var(--fill-2)"} as CSSProperties}>Done</a>
      </div></div>
  </div>),

  Story: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--Story" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consommé" /></div>
    <div className="cr-scrim cr-scrim--top" style={{zIndex: "5"} as CSSProperties} />
    <div style={{position: "absolute",top: "54px",left: "12px",right: "12px",zIndex: "6",display: "flex",flexDirection: "column",gap: "10px"} as CSSProperties}>
      <div style={{display: "flex",gap: "4px"} as CSSProperties}>
        <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "#fff"} as CSSProperties} />
        <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "rgba(255,255,255,.4)"} as CSSProperties} />
        <i style={{flex: "1",height: "2.5px",borderRadius: "2px",background: "rgba(255,255,255,.4)"} as CSSProperties} />
      </div>
      <div className="cr-row" style={{color: "#fff"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-maya.webp" alt="" /></span>
        <span className="cr-col cr-grow"><b style={{fontSize: "15px"} as CSSProperties}>Maya</b><span style={{fontSize: "13px",opacity: ".9"} as CSSProperties}>posted 9:40 PM</span></span>
        <span className="cr-nav__group cr-glass cr-glass--clear" style={{color: "#fff"} as CSSProperties}>
          <button className="cr-icon-btn" aria-label="Pause" style={{color: "#fff"} as CSSProperties}><i className="ph-fill ph-pause cr-ico" aria-hidden="true" /></button>
          <a className="cr-icon-btn" href="/scooch/StoryMenu" data-go="StoryMenu" aria-label="Story options" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-dots-three cr-ico" aria-hidden="true" /></a>
        </span>
        <a className="cr-icon-btn cr-glass cr-glass--clear" href="/scooch/Main" data-go="Main" aria-label="Close" style={{color: "#fff"} as CSSProperties}><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
      </div>
    </div>
    {shared.PartDivRoundTwo}
    <div style={{position: "absolute",left: "0",right: "0",bottom: "0",height: "200px",zIndex: "5",background: "linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0))"} as CSSProperties} />
    <div style={{position: "absolute",left: "12px",right: "12px",bottom: "28px",zIndex: "6",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}><div style={{display: "flex",gap: "8px",alignItems: "center"} as CSSProperties}>
        <a className="cr-glass cr-glass--clear" href="/scooch/StoryReplySent" data-go="StoryReplySent" style={{flex: "1",height: "48px",borderRadius: "24px",display: "flex",alignItems: "center",padding: "0 16px",color: "rgba(255,255,255,.9)",fontSize: "15px"} as CSSProperties}>Reply to Maya</a>
        <a className="cr-btn cr-glass cr-glass--clear" href="/scooch/PlanTonight" data-go="PlanTonight" style={{height: "48px",padding: "0 14px",color: "#fff",flex: "none",fontSize: "15px"} as CSSProperties}><i className="ph ph-fork-knife cr-ico--sm" aria-hidden="true" />Plan a meal</a>
        <button className="cr-icon-btn cr-glass cr-glass--clear" aria-label="Want to try" style={{width: "48px",height: "48px",color: "#fff"} as CSSProperties}><i className="ph ph-bookmark-simple cr-ico" aria-hidden="true" /></button>
      </div></div>
  </div>),

  StoryMenu: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--StoryMenu" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consommé" /></div>
    <div className="cr-scrim cr-scrim--top" style={{zIndex: "5"} as CSSProperties} />
    {shared.PartDivMayapostedPM}
    {shared.PartDivRoundTwo}
    <div style={{position: "absolute",left: "0",right: "0",bottom: "0",height: "200px",zIndex: "5",background: "linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0))"} as CSSProperties} />
    {PartDivReplyTo}
    <div className="sc__dim" style={{background: "rgba(0,0,0,.25)"} as CSSProperties} />
    <div style={{position: "absolute",top: "104px",right: "16px",zIndex: "31"} as CSSProperties}><div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",width: "230px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/Story" data-go="Story">Mute Maya<i className="ph ph-speaker-slash cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" className="is-danger" href="/scooch/Report" data-go="Report">Report<i className="ph ph-flag cr-ico" aria-hidden="true" /></a>
      </div></div>
  </div>),

  StoryReplyMaya: (<div className="sc sc--plain" data-theme="light">
    <i className="pcz pcz--social pcz-b--StoryReplyMaya" hidden />
    <div className="cr-nav" style={{position: "absolute",top: "50px",left: "0",right: "0",zIndex: "20",padding: "0 16px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Main" data-go="Main" aria-label="Back"><i className="ph ph-caret-left cr-ico" aria-hidden="true" /></a>
      <span className="cr-nav__title cr-ellipsis">Activity</span>
      <span style={{width: "44px"} as CSSProperties} />
    </div>
    <div className="sc__scroll" style={{paddingTop: "104px",gap: "2px"} as CSSProperties}>
      <div className="cr-list__head" style={{padding: "4px 0"} as CSSProperties}>Today</div>
      <a className="cr-row" href="/scooch/Story" data-go="Story" style={{gap: "12px",padding: "8px 0"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" replied to your Tonight post: “save me a seat next time”"}</span>
          <span className="cr-t-cap"><span className="ga-priv" aria-label="Visible only to you"><i className="ph-fill ph-lock-simple cr-ico--sm" aria-hidden="true" />9:52 PM</span></span>
        </span>
        <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
      </a>
      <a className="cr-row" href="/scooch/Post" data-go="Post" style={{gap: "12px",padding: "8px 0"} as CSSProperties}>
        <span className="cr-pile">
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
          <span className="cr-avatar cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        </span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Ren, Krittika and 6 others</b>{" said mmm to your Birria-Landia rank"}</span>
          <span className="cr-t-cap" />
        </span>
        <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      </a>
      <a className="cr-row" href="/scooch/Post" data-go="Post" style={{gap: "12px",padding: "8px 0"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-ren.webp" alt="" /></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Ren</b>{" replied: “ok this consomé pic is unfair”"}</span>
          <span className="cr-t-cap">1 h</span>
        </span>
        <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/r-birria-landia.webp" alt="Birria-Landia truck at night" /></div>
      </a>
      <div className="cr-list__head" style={{padding: "10px 0 4px"} as CSSProperties}>This week</div>
      <a className="cr-row" href="/scooch/MealInvite" data-go="MealInvite" style={{gap: "12px",padding: "8px 0"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-dani.webp" alt="" /></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Dani</b>{" invited you to Friday birria"}</span>
          <span className="cr-t-cap">Fri 7:30 PM</span>
        </span>
        <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/birria-overhead.webp" alt="Birria tacos and consomé from above" /></div>
      </a>
      <a className="cr-row" href="/scooch/Post" data-go="Post" style={{gap: "12px",padding: "8px 0"} as CSSProperties}>
        <span className="cr-avatar cr-avatar--md cr-avatar--photo" aria-hidden="true"><img src="/scooch/a-krit.webp" alt="" /></span>
        <span className="cr-col cr-grow" style={{minWidth: "0"} as CSSProperties}>
          <span className="cr-t-sub" style={{color: "var(--label)"} as CSSProperties}><b>Krittika</b>{" said mmm to your Tacombi rank"}</span>
          <span className="cr-t-cap">Mon</span>
        </span>
        <div className="cr-photo " style={{width: "44px",height: "44px",aspectRatio: "1",borderRadius: "10px"} as CSSProperties}><img src="/scooch/r-tacombi.webp" alt="Tacombi dining room lit up at night" /></div>
      </a>
    </div>
  </div>),

  StoryReplySent: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--StoryReplySent" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/birria-dip.webp" alt="Birria taco dipped into consommé" /></div>
    <div className="cr-scrim cr-scrim--top" style={{zIndex: "5"} as CSSProperties} />
    {shared.PartDivMayapostedPM}
    {shared.PartDivRoundTwo}
    <div style={{position: "absolute",left: "0",right: "0",bottom: "0",height: "200px",zIndex: "5",background: "linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0))"} as CSSProperties} />
    {PartDivReplyTo}
    <div className="cr-toast cr-glass f2-toast-hi" role="status" style={{position: "absolute",left: "16px",right: "16px",bottom: "96px",zIndex: "40",display: "flex",alignItems: "center",gap: "10px",padding: "12px 16px",borderRadius: "22px"} as CSSProperties}><i className="ph-fill ph-paper-plane-tilt cr-ico" aria-hidden="true" /><span className="cr-t-sub-em">Sent to Maya</span></div>
  </div>),

  TonightCompose: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--TonightCompose" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
    <div className="cr-scrim cr-scrim--top" />
    <div style={{position: "absolute",top: "54px",left: "16px",right: "16px",zIndex: "6",display: "flex",alignItems: "center",gap: "10px"} as CSSProperties}>
      <a className="cr-icon-btn cr-glass cr-lens" href="/scooch/Main" data-go="Main" aria-label="Discard"><i className="ph-bold ph-x cr-ico" aria-hidden="true" /></a>
      <span className="cr-grow" style={{textAlign: "center",color: "#fff",fontWeight: "600",fontSize: "17px"} as CSSProperties}>Your table</span>
      <button className="cr-icon-btn cr-glass cr-lens" aria-label="Retake"><i className="ph ph-arrows-clockwise cr-ico" aria-hidden="true" /></button>
    </div>
    <div className="cr-glass" style={{position: "absolute",top: "118px",left: "16px",right: "16px",zIndex: "6",borderRadius: "20px",padding: "12px 14px",display: "flex",gap: "12px",alignItems: "center",color: "var(--label)"} as CSSProperties}>
      <i className="ph ph-clock cr-ico" aria-hidden="true" />
      <span className="cr-t-sub-em cr-grow">Gone in 24 h</span>
      <a href="/scooch/Privacy" data-go="Privacy" style={{fontSize: "15px",fontWeight: "600"} as CSSProperties}>Settings</a>
    </div>
    <div style={{position: "absolute",left: "16px",right: "16px",bottom: "34px",zIndex: "6",display: "flex",flexDirection: "column",gap: "12px"} as CSSProperties}>
      <span style={{fontSize: "20px",fontWeight: "600",color: "#fff",textShadow: "0 1px 8px rgba(0,0,0,.5)"} as CSSProperties}>first bite, no regrets</span>
      <div className="cr-row" style={{gap: "8px",flexWrap: "wrap"} as CSSProperties}>
        <span className="cr-chip cr-glass" style={{color: "var(--label)"} as CSSProperties}>
          <i className="ph-fill ph-map-pin cr-ico--sm" aria-hidden="true" />
          Birria-Landia
          <span style={{marginLeft: "4px",opacity: ".6"} as CSSProperties}><i className="ph-bold ph-x cr-ico--sm" aria-hidden="true" /></span>
        </span>
        <span className="cr-chip cr-glass" style={{color: "var(--label)"} as CSSProperties}><i className="ph ph-users cr-ico--sm" aria-hidden="true" />Friends only</span>
      </div>
      <a className="cr-btn cr-btn--lg" href="/scooch/MainTonightPosted" data-go="MainTonightPosted" style={{background: "#fff",color: "#000"} as CSSProperties}>Share to your table</a>
    </div>
  </div>),

  TonightDeleteConfirm: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--TonightDeleteConfirm" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
    <div className="cr-scrim cr-scrim--top" style={{zIndex: "5"} as CSSProperties} />
    {PartDivYourTable}
    {PartDivFirstBite}
    <div style={{position: "absolute",left: "0",right: "0",bottom: "0",height: "200px",zIndex: "5",background: "linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0))"} as CSSProperties} />
    {PartDivRenAnd}
    <div className="sc__dim" />
    <div role="dialog" style={{position: "absolute",left: "8px",right: "8px",bottom: "30px",zIndex: "31",display: "flex",flexDirection: "column",gap: "8px"} as CSSProperties}>
      <div className="cr-glass" style={{background: "var(--glass-fallback)",borderRadius: "24px",overflow: "hidden"} as CSSProperties}>
        <div className="cr-t-foot" style={{textAlign: "center",padding: "14px 18px"} as CSSProperties}>Delete your Tonight post?</div>
        <a href="/scooch/Main" data-go="Main" style={{display: "block",padding: "16px",textAlign: "center",fontSize: "17px",color: "var(--label)",borderTop: ".5px solid var(--separator)"} as CSSProperties}>Delete</a>
      </div>
      <a className="cr-glass" href="/scooch/TonightOwn" data-go="TonightOwn" style={{background: "var(--glass-fallback)",borderRadius: "24px",padding: "16px",textAlign: "center",fontSize: "17px",fontWeight: "600",color: "var(--label)"} as CSSProperties}>Cancel</a>
    </div>
  </div>),

  TonightOwn: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--TonightOwn" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
    <div className="cr-scrim cr-scrim--top" style={{zIndex: "5"} as CSSProperties} />
    {PartDivYourTable}
    {PartDivFirstBite}
    <div style={{position: "absolute",left: "0",right: "0",bottom: "0",height: "200px",zIndex: "5",background: "linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0))"} as CSSProperties} />
    {PartDivRenAnd}
  </div>),

  TonightOwnMenu: (<div className="sc sc--ink" data-theme="dark">
    <i className="pcz pcz--social pcz-b--TonightOwnMenu" hidden />
    <div className="cr-photo " style={{position: "absolute",inset: "0",aspectRatio: "auto",borderRadius: "0"} as CSSProperties}><img src="/scooch/taco-lime.webp" alt="Lime squeezed over tacos" /></div>
    <div className="cr-scrim cr-scrim--top" style={{zIndex: "5"} as CSSProperties} />
    {PartDivYourTable}
    {PartDivFirstBite}
    <div style={{position: "absolute",left: "0",right: "0",bottom: "0",height: "200px",zIndex: "5",background: "linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0))"} as CSSProperties} />
    {PartDivRenAnd}
    <div className="sc__dim" style={{background: "rgba(0,0,0,.25)"} as CSSProperties} />
    <div style={{position: "absolute",top: "104px",right: "16px",zIndex: "31"} as CSSProperties}><div className="cr-menu cr-glass" role="menu" style={{boxShadow: "var(--shadow-float)",width: "240px"} as CSSProperties}>
        <a role="menuitem" href="/scooch/TonightOwn" data-go="TonightOwn">Save photo<i className="ph ph-download-simple cr-ico" aria-hidden="true" /></a>
        <a role="menuitem" href="/scooch/Privacy" data-go="Privacy">Tonight settings<i className="ph ph-gear-six cr-ico" aria-hidden="true" /></a>
        <hr />
        <a role="menuitem" className="is-danger" href="/scooch/TonightDeleteConfirm" data-go="TonightDeleteConfirm">Delete<i className="ph ph-trash cr-ico" aria-hidden="true" /></a>
      </div></div>
  </div>),
};
