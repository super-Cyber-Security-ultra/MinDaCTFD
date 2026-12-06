import{$ as e,u as c,C as i,A as d}from"./main-sfYu5m5B.js";function u(o){let l=e("input[data-challenge-id]:checked").map(function(){return e(this).data("challenge-id")}),a=l.length===1?"challenge":"challenges";c({title:"Delete Challenges",body:`Are you sure you want to delete ${l.length} ${a}?`,success:function(){const t=[];for(var n of l)t.push(i.fetch(`/api/v1/challenges/${n}`,{method:"DELETE"}));Promise.all(t).then(s=>{window.location.reload()})}})}function r(o){let l=e("input[data-challenge-id]:checked").map(function(){return e(this).data("challenge-id")});d({title:"编辑题目",body:e(`
    <form id="challenges-bulk-edit">
      <div class="form-group">
        <label>类别</label>
        <input type="text" name="category" data-initial="" value="">
      </div>
      <div class="form-group">
        <label>分值</label>
        <input type="number" name="value" data-initial="" value="">
      </div>
      <div class="form-group">
        <label>状态</label>
        <select name="state" data-initial="">
          <option value="">--</option>
          <option value="visible">可见</option>
          <option value="hidden">隐藏</option>
        </select>
      </div>
    </form>
    `),button:"提交",success:function(){let a=e("#challenges-bulk-edit").serializeJSON(!0);const t=[];for(var n of l)t.push(i.fetch(`/api/v1/challenges/${n}`,{method:"PATCH",body:JSON.stringify(a)}));Promise.all(t).then(s=>{window.location.reload()})}})}e(()=>{e("#challenges-delete-button").click(u),e("#challenges-edit-button").click(r)});
