import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IPost } from '../../model/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input() getposts !: Array<IPost>
@Output() getremoveid : EventEmitter<string> = new EventEmitter<string>()
@Output() geteditobj : EventEmitter<IPost> = new EventEmitter<IPost>()
  constructor(private matdialog : MatDialog) { }

  ngOnInit(): void {
  }
  onRemove(id : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove This Id ${id}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed().subscribe(getconfirmation => {
      if(getconfirmation){
        this.getremoveid.emit(id)
      }
    })
  }
  onEdit(post : IPost){
    this.geteditobj.emit(post)

  }
  trackByfun(index : number, post : IPost){
    return post.id
  }
}


