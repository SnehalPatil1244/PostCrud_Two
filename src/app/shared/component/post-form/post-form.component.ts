import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IPost } from '../../model/post';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit,OnChanges {
isInEditMode : boolean = false
@ViewChild('PostForm') PostForm !: NgForm
@Output() emitnewpost : EventEmitter<IPost> = new EventEmitter<IPost>()
@ Input() editposts !:  IPost
@Output() emitupdatedobj : EventEmitter<IPost> = new EventEmitter<IPost>()
  constructor(private uuid : UuidService) { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['editposts'].currentValue){
      this.PostForm.form.patchValue(this.editposts)
      this.isInEditMode = true
    }

  }

  ngOnInit(): void {
  }
  onpostadd(){
    if(this.PostForm.valid){
      let postobj : IPost = {
        ...this.PostForm.value,id : this.uuid.uuid()
      }
      this.PostForm.reset()
      this.emitnewpost.emit(postobj)
    }
  }
  onUpdate(){
    if(this.PostForm.valid){
      let updatedobj : IPost = {
        ...this.PostForm.value,id : this.editposts.id
      }
      this.PostForm.reset()
      this.isInEditMode = false
      this.emitupdatedobj.emit(updatedobj)
    }
  }

}
